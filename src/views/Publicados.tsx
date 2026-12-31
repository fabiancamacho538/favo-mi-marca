import { useState, type FormEvent } from 'react'
import { publicadosBase } from '../data'
import { fechaCorta, hoyISO, mesDe } from '../fechas'
import { setState, uid, useLocal } from '../store'
import { TIPOS_PUBLICACION, type Publicado } from '../types'
import { Top, avisar } from '../ui'

export default function Publicados() {
  const local = useLocal()
  const [form, setForm] = useState(false)
  const [tipo, setTipo] = useState<string>('Reel')
  const [titulo, setTitulo] = useState('')
  const [fecha, setFecha] = useState(hoyISO())
  const [link, setLink] = useState('')
  const [notas, setNotas] = useState('')

  const todos: Publicado[] = [...publicadosBase, ...local.publicados].sort((a, b) => b.fecha.localeCompare(a.fecha))
  const mes = hoyISO().slice(0, 7)
  const delMes = todos.filter((p) => p.fecha.startsWith(mes))
  const n = (t: string) => delMes.filter((p) => p.tipo === t).length

  const grupos = todos.reduce<Record<string, Publicado[]>>((acc, p) => {
    const k = mesDe(p.fecha)
    ;(acc[k] ??= []).push(p)
    return acc
  }, {})

  function guardar(e: FormEvent) {
    e.preventDefault()
    if (!titulo.trim()) return
    const nuevo: Publicado = { id: uid(), fecha, tipo, titulo: titulo.trim(), link: link.trim(), notas: notas.trim(), propio: true }
    setState((s) => ({ ...s, publicados: [...s.publicados, nuevo] }))
    setTitulo('')
    setLink('')
    setNotas('')
    setFecha(hoyISO())
    setForm(false)
    avisar('Guardado ✓')
  }

  const borrar = (id: string) => setState((s) => ({ ...s, publicados: s.publicados.filter((p) => p.id !== id) }))

  return (
    <>
      <Top
        titulo="Subido"
        sub="Todo lo que ya publicaste en @fabianncm."
        extra={
          <button className="btn prim" onClick={() => setForm((f) => !f)} aria-expanded={form}>
            {form ? 'Cancelar' : '+ Agregar'}
          </button>
        }
      />

      <div className="stats">
        <div className="stat"><b>{n('Reel')}</b><span>Reels este mes</span></div>
        <div className="stat"><b>{n('Carrusel')}</b><span>Carruseles</span></div>
        <div className="stat"><b>{delMes.length}</b><span>Total del mes</span></div>
      </div>

      {form && (
        <form className="card" onSubmit={guardar}>
          <div className="dos">
            <div className="campo">
              <label htmlFor="p-tipo">Tipo</label>
              <select id="p-tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
                {TIPOS_PUBLICACION.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="p-fecha">Fecha</label>
              <input id="p-fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            </div>
          </div>
          <div className="campo">
            <label htmlFor="p-titulo">Título</label>
            <input id="p-titulo" placeholder="Ej.: Caso Javier, 3 iPhones en 2 días" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
          </div>
          <div className="campo">
            <label htmlFor="p-link">Link (opcional)</label>
            <input id="p-link" type="url" inputMode="url" placeholder="https://www.instagram.com/reel/…" value={link} onChange={(e) => setLink(e.target.value)} />
          </div>
          <div className="campo">
            <label htmlFor="p-notas">Notas (vistas, mensajes que trajo…)</label>
            <textarea id="p-notas" value={notas} onChange={(e) => setNotas(e.target.value)} />
          </div>
          <button className="btn prim full" type="submit">Guardar</button>
        </form>
      )}

      {Object.entries(grupos).map(([nombre, items]) => (
        <section key={nombre}>
          <h2 className="sec-title">{nombre}</h2>
          {items.map((p) => (
            <div key={p.id} className="card">
              <div className="fila" style={{ justifyContent: 'space-between' }}>
                <span className={`chip${p.tipo === 'Reel' ? ' on' : ''}`}>{p.tipo}</span>
                <span className="mute" style={{ fontSize: 13, fontWeight: 700 }}>{fechaCorta(p.fecha)}</span>
              </div>
              <div className="t2" style={{ fontSize: 17 }}>{p.titulo}</div>
              {p.notas && <div className="mute" style={{ fontSize: 14 }}>{p.notas}</div>}
              <div className="mini">
                {p.link.startsWith('https://') && (
                  <a className="link" href={p.link} target="_blank" rel="noreferrer">Abrir publicación</a>
                )}
                {p.propio && <button className="link" style={{ color: 'var(--mute)' }} onClick={() => borrar(p.id)}>Borrar</button>}
              </div>
            </div>
          ))}
        </section>
      ))}
    </>
  )
}
