import { useSyncExternalStore } from 'react'
import type { Estado, Idea, Publicado } from './types'

/**
 * Lo que Fabian marca desde el celu (progreso, estados, ideas, publicaciones nuevas)
 * se guarda en este dispositivo. El contenido base (semana, guiones, casos) vive en
 * src/data/*.json y se edita desde el chat con Claude.
 */
export interface LocalState {
  version: 1
  checks: Record<string, string[]> // fecha -> claves "secuenciaId:indice"
  subidas: Record<string, string[]> // fecha -> ids de secuencias subidas
  estados: Record<string, Estado> // guionId -> estado
  notas: Record<string, string> // guionId -> notas
  ideas: Idea[]
  publicados: Publicado[]
}

const KEY = 'favo-marca:v1'
const vacio: LocalState = { version: 1, checks: {}, subidas: {}, estados: {}, notas: {}, ideas: [], publicados: [] }

function leer(): LocalState {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...vacio, ...JSON.parse(raw) } : vacio
  } catch {
    return vacio
  }
}

let state = leer()
const subs = new Set<() => void>()

export function setState(fn: (s: LocalState) => LocalState) {
  state = fn(state)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* almacenamiento lleno o bloqueado: seguimos en memoria */
  }
  subs.forEach((f) => f())
}

export function useLocal(): LocalState {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state
  )
}

export function exportar(): string {
  return JSON.stringify(state, null, 2)
}

export function importar(json: string) {
  const data = JSON.parse(json)
  if (data?.version !== 1) throw new Error('Archivo no válido')
  setState(() => ({ ...vacio, ...data }))
}

export function toggleEn(lista: string[] | undefined, valor: string): string[] {
  const l = lista ?? []
  return l.includes(valor) ? l.filter((x) => x !== valor) : [...l, valor]
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
