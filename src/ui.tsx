import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import type { Secuencia } from './types'

/* ---------- Aviso corto (toast) ---------- */
let msg = ''
const subs = new Set<() => void>()
export function avisar(texto: string) {
  msg = texto
  subs.forEach((f) => f())
}
export function Aviso() {
  const m = useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => msg)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!m) return
    setVisible(true)
    const t = setTimeout(() => {
      setVisible(false)
      msg = ''
    }, 1800)
    return () => clearTimeout(t)
  }, [m])
  return visible && m ? <div className="aviso" role="status">{m}</div> : null
}

export async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto)
    avisar('Copiado ✓')
  } catch {
    avisar('No se pudo copiar')
  }
}

/* ---------- Encabezado de pestaña ---------- */
export function Top({ titulo, sub, extra }: { titulo: string; sub?: string; extra?: ReactNode }) {
  return (
    <header className="top">
      <div>
        <div className="marca">FAVO · MI MARCA</div>
        <h1>{titulo}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {extra}
    </header>
  )
}

/* ---------- Hoja a pantalla completa ---------- */
export function Hoja({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', esc)
    return () => {
      document.body.style.overflow = prev
      removeEventListener('keydown', esc)
    }
  }, [onClose])
  return (
    <div className="hoja" role="dialog" aria-modal="true">
      <div className="hoja-in">
        <div className="fila" style={{ justifyContent: 'flex-end', marginBottom: 8 }}>
          <button className="cerrar" onClick={onClose}>Cerrar</button>
        </div>
        {children}
      </div>
    </div>
  )
}

/* ---------- Secuencia de historias ---------- */
export function claseTipo(tipo: string) {
  return tipo === 'VENTA' ? 'chip venta' : tipo === 'VALOR' ? 'chip valor' : 'chip'
}

interface SecProps {
  sec: Secuencia
  hechos?: string[]
  subida?: boolean
  onToggle?: (clave: string) => void
  onSubida?: () => void
}

export function SecuenciaCard({ sec, hechos = [], subida, onToggle, onSubida }: SecProps) {
  const total = sec.historias.length
  const listos = sec.historias.filter((_, i) => hechos.includes(`${sec.id}:${i}`)).length
  const textoTodo = sec.historias.map((h, i) => `${i + 1}. ${h.texto}`).join('\n')
  return (
    <article className="card">
      <div className="fila">
        <span className={claseTipo(sec.tipo)}>{sec.tipo}</span>
        <span className="mute" style={{ fontSize: 13, fontWeight: 700 }}>{sec.estructura}</span>
        {subida && <span className="chip on">Subida ✓</span>}
      </div>
      <h3 className="t2">{sec.titulo}</h3>
      {onToggle && (
        <div className="fila" style={{ gap: 10 }}>
          <div className="barra" style={{ flex: 1 }}>
            <i style={{ width: `${(listos / total) * 100}%` }} />
          </div>
          <span className="mute" style={{ fontSize: 13, fontWeight: 800 }}>{listos}/{total}</span>
        </div>
      )}
      <ol className="pasos">
        {sec.historias.map((h, i) => {
          const clave = `${sec.id}:${i}`
          const hecho = hechos.includes(clave)
          return (
            <li key={clave} className={`paso${hecho ? ' hecho' : ''}`}>
              {onToggle ? (
                <button className="check" aria-pressed={hecho} aria-label={`Historia ${i + 1}`} onClick={() => onToggle(clave)}>
                  {hecho ? '✓' : i + 1}
                </button>
              ) : (
                <span className="check">{i + 1}</span>
              )}
              <div>
                <div className="texto">{h.texto}</div>
                <div className="visual">{h.visual}</div>
                <div className="mini">
                  {h.sticker && h.sticker !== '—' && <span className="chip">{h.sticker}</span>}
                  <button className="link" onClick={() => copiar(h.texto)}>Copiar texto</button>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      <div className="fila" style={{ marginTop: 12 }}>
        <button className="btn" style={{ flex: 1 }} onClick={() => copiar(textoTodo)}>Copiar todo</button>
        {onSubida && (
          <button className={`btn${subida ? '' : ' prim'}`} style={{ flex: 1 }} onClick={onSubida}>
            {subida ? 'Desmarcar' : 'Ya la subí'}
          </button>
        )}
      </div>
    </article>
  )
}

/* ---------- Íconos de la barra ---------- */
const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
export const Iconos = {
  hoy: <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>,
  semana: <svg viewBox="0 0 24 24" {...s}><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M3 9h18M8 2v4M16 2v4" /></svg>,
  guiones: <svg viewBox="0 0 24 24" {...s}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>,
  subido: <svg viewBox="0 0 24 24" {...s}><rect x="3" y="3" width="18" height="18" rx="5" /><path d="m10 8.5 5 3.5-5 3.5z" /></svg>,
  ideas: <svg viewBox="0 0 24 24" {...s}><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z" /></svg>
}
