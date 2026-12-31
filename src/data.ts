// Contenido base de la app. Se edita desde el chat con Claude (ver CLAUDE.md).
import semanaJson from './data/semana.json'
import guionesJson from './data/guiones.json'
import publicadosJson from './data/publicados.json'
import casosJson from './data/casos.json'
import type { Caso, Dia, Guion, Publicado } from './types'

export const semana = semanaJson as Dia[]
export const guiones = guionesJson as Guion[]
export const publicadosBase = publicadosJson as Publicado[]
export const casos = casosJson as Caso[]
