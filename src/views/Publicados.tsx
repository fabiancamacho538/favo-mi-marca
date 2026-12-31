import { useState, type FormEvent } from 'react'
import { publicadosBase } from '../data'
import { fechaCorta, hoyISO, mesDe } from '../fechas'
import { setState, uid, useLocal } from '../store'
import { TIPOS_PUBLICACION, type Publicado } from '../types'
import { Cabecera, I, avisar } from '../ui'

const icono = (t: string) => (t === 'Carrusel' ? I.carrusel : t === 'Historias' ? I.historia : I.subido)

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
    ;(acc[mesDe(p.fecha)] ??= []).push(p)
    return acc
  }, {})

  function guardar(e: FormEvent) {
    e.preventDefault()
    if (!titulo.trim()) return
    const nuevo: Publicado = { id: uid(), fecha, tipo, titulo: titulo.trim(), link: link.trim(), notas: notas.trim(), propio: true }
    setState((s) => ({ ...s, publicados: [...s.publicados, nuevo] }))
    setTitulo(''); setLink(''); setNotas(''); setFecha(hoyISO()); setForm(false)
    avisar('Guardado ✓')
  }

  const borrar = (id: string) => setState((s) => ({ ...s, publicados: s.publicados.filter((p) => p.id !== id) }))

  return (
    <>
      <Cabecera t1="Lo que ya" t2="publicaste" sub="Todo lo subido a @fabianncm, mes a mes." />

      <div className="cuerpo">
        <div className="stats">
          <div className="stat"><b>{delMes.length}</b><span>Este mes</span></div>
          <div className="stat"><b>{n('Reel')}</b><span>Reels</span></div>
          <div className="stat"><b>{n('Carrusel')}</b><span>Carruseles</span></div>
        </div>

        <button className={`cta${form ? ' hecho' : ''}`} style={{ margin: '14px 0' }} onClick={() => setForm((f) => !f)} aria-expanded={form}>
          <span>{form ? 'Cancelar' : 'Agregar publicación'}<small>{form ? 'Cerrar el formulario' : 'Reel, carrusel, historias o video pautado'}</small></span>
          <span className="flecha">{form ? '×' : '+'}</span>
        </button>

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
            <div className="titulo-sec"><h2>{nombre}</h2><span>{items.length}</span></div>
            {items.map((p) => (
              <div key={p.id} className="card pub">
                <span className="ic">{icono(p.tipo)}</span>
                <div>
                  <div className="fila" style={{ justifyContent: 'space-between' }}>
                    <span className="label">{p.tipo}</span>
                    <span className="label">{fechaCorta(p.fecha)}</span>
                  </div>
                  <b>{p.titulo}</b>
                  {p.notas && <div className="mute" style={{ fontSize: 13.5, marginTop: 2 }}>{p.notas}</div>}
                  {(p.link.startsWith('https://') || p.propio) && (
                    <div className="mini">
                      {p.link.startsWith('https://') && <a className="link" href={p.link} target="_blank" rel="noreferrer">Abrir</a>}
                      {p.propio && <button className="link" style={{ color: 'var(--mute)' }} onClick={() => borrar(p.id)}>Borrar</button>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  )
}
