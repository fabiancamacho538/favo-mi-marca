import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { casos } from '../data'
import { fechaCorta, hoyISO } from '../fechas'
import { exportar, importar, setState, uid, useLocal } from '../store'
import { Top, avisar, copiar } from '../ui'

const TIPOS = ['Reel', 'Historia', 'Carrusel']

export default function Ideas() {
  const local = useLocal()
  const [texto, setTexto] = useState('')
  const [tipo, setTipo] = useState('Reel')
  const archivo = useRef<HTMLInputElement>(null)

  function agregar(e: FormEvent) {
    e.preventDefault()
    if (!texto.trim()) return
    setState((s) => ({ ...s, ideas: [{ id: uid(), texto: texto.trim(), tipo, fecha: hoyISO() }, ...s.ideas] }))
    setTexto('')
    avisar('Idea guardada ✓')
  }

  function descargar() {
    const blob = new Blob([exportar()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `favo-mi-marca-respaldo-${hoyISO()}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  async function cargar(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    try {
      importar(await f.text())
      avisar('Respaldo cargado ✓')
    } catch {
      avisar('Ese archivo no es un respaldo válido')
    }
    e.target.value = ''
  }

  return (
    <>
      <Top titulo="Ideas" sub="Anotá ideas al toque y tené tus casos de éxito a mano." />

      <form className="card" onSubmit={agregar}>
        <div className="campo">
          <label htmlFor="idea-texto">Nueva idea</label>
          <textarea id="idea-texto" placeholder="Ej.: reel reaccionando a los peores videos de locales…" value={texto} onChange={(e) => setTexto(e.target.value)} />
        </div>
        <div className="fila">
          {TIPOS.map((t) => (
            <button type="button" key={t} className={`chip${tipo === t ? ' on' : ''}`} onClick={() => setTipo(t)} aria-pressed={tipo === t} style={{ minHeight: 40 }}>
              {t}
            </button>
          ))}
          <button className="btn prim" type="submit" style={{ marginLeft: 'auto' }}>Guardar</button>
        </div>
      </form>

      {local.ideas.length === 0 ? (
        <div className="vacio">Todavía no anotaste ideas.</div>
      ) : (
        local.ideas.map((i) => (
          <div key={i.id} className="card">
            <div className="fila" style={{ justifyContent: 'space-between' }}>
              <span className="chip">{i.tipo}</span>
              <span className="mute" style={{ fontSize: 13 }}>{fechaCorta(i.fecha)}</span>
            </div>
            <p style={{ margin: '10px 0 4px', fontWeight: 600 }}>{i.texto}</p>
            <div className="mini">
              <button className="link" onClick={() => copiar(i.texto)}>Copiar</button>
              <button className="link" style={{ color: 'var(--mute)' }} onClick={() => setState((s) => ({ ...s, ideas: s.ideas.filter((x) => x.id !== i.id) }))}>
                Borrar
              </button>
            </div>
          </div>
        ))
      )}

      <h2 className="sec-title">Casos de éxito (para usar como prueba)</h2>
      {casos.map((c) => (
        <div key={c.id} className="card">
          <div className="marca">{c.nombre.toUpperCase()}</div>
          <div className="t2">{c.resultado}</div>
          <div className="mute" style={{ fontSize: 14 }}>{c.detalle}</div>
        </div>
      ))}

      <h2 className="sec-title">Respaldo</h2>
      <div className="card" style={{ fontSize: 14 }}>
        <p className="mute" style={{ marginTop: 0 }}>
          Lo que marcás en la app (progreso, estados, ideas y publicaciones nuevas) se guarda en este celu. Bajá un respaldo de vez en cuando o para pasarlo a otro dispositivo.
        </p>
        <div className="fila">
          <button className="btn" style={{ flex: 1 }} onClick={descargar}>Bajar respaldo</button>
          <button className="btn" style={{ flex: 1 }} onClick={() => archivo.current?.click()}>Cargar respaldo</button>
          <input ref={archivo} type="file" accept="application/json" hidden onChange={cargar} />
        </div>
      </div>
    </>
  )
}
