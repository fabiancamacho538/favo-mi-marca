import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import type { Secuencia } from './types'

/* ---------- Aviso corto (toast) ---------- */
let msg = ''
let n = 0
const subs = new Set<() => void>()
export function avisar(texto: string) {
  msg = texto
  n++
  subs.forEach((f) => f())
}
export function Aviso() {
  const k = useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => n)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!k) return
    setVisible(true)
    const t = setTimeout(() => setVisible(false), 1800)
    return () => clearTimeout(t)
  }, [k])
  return visible ? <div className="aviso" role="status">{msg}</div> : null
}

export async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto)
    avisar('Copiado ✓')
  } catch {
    avisar('No se pudo copiar')
  }
}

/* ---------- Íconos ---------- */
const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, viewBox: '0 0 24 24' }
export const I = {
  hoy: <svg {...s}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>,
  semana: <svg {...s}><rect x="3" y="4.5" width="18" height="16.5" rx="3" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /></svg>,
  guiones: <svg {...s}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>,
  subido: <svg {...s}><rect x="3" y="3" width="18" height="18" rx="5" /><path d="m10 8.5 5 3.5-5 3.5z" /></svg>,
  ideas: <svg {...s}><path d="M9 18h6M10 21.5h4M12 2.5a6.5 6.5 0 0 0-3.7 11.9c.5.4.7.9.7 1.5v.1h6v-.1c0-.6.2-1.1.7-1.5A6.5 6.5 0 0 0 12 2.5z" /></svg>,
  flecha: <svg {...s} strokeWidth={2}><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  atras: <svg {...s} strokeWidth={2}><path d="M15 6l-6 6 6 6" /></svg>,
  buscar: <svg {...s} strokeWidth={2}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  copiar: <svg {...s}><rect x="8" y="8" width="13" height="13" rx="3" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>,
  reloj: <svg {...s}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  camara: <svg {...s}><rect x="2.5" y="6" width="13.5" height="12" rx="3" /><path d="m16 10 5.5-3v10L16 14" /></svg>,
  persona: <svg {...s}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>,
  historia: <svg {...s}><circle cx="12" cy="12" r="9" strokeDasharray="3.2 2.2" /><circle cx="12" cy="12" r="4.5" /></svg>,
  check: <svg {...s} strokeWidth={2.4}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  carrusel: <svg {...s}><rect x="6" y="4" width="12" height="16" rx="2.5" /><path d="M3 7v10M21 7v10" /></svg>,
  calendario: <svg {...s}><rect x="3" y="4.5" width="18" height="16.5" rx="3" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8 14h3" /></svg>
}

/* ---------- Encabezado oscuro de pestaña ---------- */
export function Cabecera({ t1, t2, sub, children }: { t1: string; t2: string; sub?: string; children?: ReactNode }) {
  return (
    <header className="cabecera">
      <h1>
        {t1}
        <span>{t2}</span>
      </h1>
      {sub && <p>{sub}</p>}
      {children}
    </header>
  )
}

/* ---------- Anillo de progreso ---------- */
export function Anillo({ pct }: { pct: number }) {
  const r = 44
  const c = 2 * Math.PI * r
  return (
    <svg className="anillo" viewBox="0 0 104 104" aria-hidden="true">
      <circle cx="52" cy="52" r={r} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="10" />
      <circle
        cx="52" cy="52" r={r} fill="none" stroke="#D7FF3A" strokeWidth="10" strokeLinecap="round"
        strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 52 52)"
        style={{ transition: 'stroke-dasharray .4s' }}
      />
      <text x="52" y="58" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700" fontFamily="Inter Tight">{pct}%</text>
    </svg>
  )
}

/* ---------- Hoja a pantalla completa ---------- */
export function Hoja({ onClose, arriba, pie, children }: { onClose: () => void; arriba: ReactNode; pie?: ReactNode; children: ReactNode }) {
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
      <div className="hoja-top">
        <div>
          <div className="fila">
            <button className="redondo osc" onClick={onClose} aria-label="Volver">{I.atras}</button>
          </div>
          {arriba}
        </div>
      </div>
      <div className="hoja-in">{children}</div>
      {pie && <div className="pie">{pie}</div>}
    </div>
  )
}

/* ---------- Secuencia de historias ---------- */
export function claseTipo(tipo: string) {
  return tipo === 'VENTA' ? 'chip venta' : tipo === 'VALOR' ? 'chip valor' : 'chip'
}
const nombreTipo = (t: string) => t.charAt(0) + t.slice(1).toLowerCase()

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
    <article className="card sec">
      <div className="fila" style={{ justifyContent: 'space-between' }}>
        <span className={claseTipo(sec.tipo)}>{nombreTipo(sec.tipo)}</span>
        <span className="label">{sec.estructura}</span>
      </div>
      <h3>{sec.titulo}</h3>
      {onToggle && (
        <div className="fila" style={{ gap: 10 }}>
          <div className="barra" style={{ flex: 1 }}>
            <i style={{ width: `${(listos / total) * 100}%` }} />
          </div>
          <span className="label">{listos} de {total}</span>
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
                  {hecho ? <span style={{ width: 16, height: 16, display: 'grid' }}>{I.check}</span> : i + 1}
                </button>
              ) : (
                <span className="check">{i + 1}</span>
              )}
              <div>
                <div className="texto">{h.texto}</div>
                <div className="visual">{h.visual}</div>
                <div className="mini">
                  {h.sticker && h.sticker !== '—' && <span className="chip">{h.sticker}</span>}
                  <button className="link" onClick={() => copiar(h.texto)}>Copiar</button>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      {onSubida ? (
        <div className="acciones">
          <button className="btn" onClick={() => copiar(textoTodo)} aria-label="Copiar todos los textos">
            <span style={{ width: 18, height: 18, display: 'grid' }}>{I.copiar}</span>
          </button>
          <button className={`cta${subida ? ' hecho' : ''}`} onClick={onSubida}>
            <span>
              {subida ? 'Secuencia subida' : 'Ya la subí'}
              <small>{subida ? 'Tocá para desmarcar' : 'Cuando esté en Instagram'}</small>
            </span>
            <span className="flecha">{subida ? I.check : I.flecha}</span>
          </button>
        </div>
      ) : (
        <button className="btn full" style={{ marginTop: 12 }} onClick={() => copiar(textoTodo)}>Copiar todos los textos</button>
      )}
    </article>
  )
}
