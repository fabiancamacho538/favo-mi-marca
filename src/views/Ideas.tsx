import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { casos } from '../data'
import { fechaCorta, hoyISO } from '../fechas'
import { exportar, importar, setState, uid, useLocal } from '../store'
import { Cabecera, I, avisar, copiar } from '../ui'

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
      <Cabecera t1="Ideas y" t2="casos de éxito" sub="Anotá al toque y tené tus pruebas a mano." />

      <div className="cuerpo">
        <form className="card" onSubmit={agregar}>
          <div className="campo">
            <textarea id="idea-texto" aria-label="Nueva idea" placeholder="Escribí una idea… ej.: reel reaccionando a los peores videos de locales" value={texto} onChange={(e) => setTexto(e.target.value)} />
          </div>
          <div className="fila">
            {TIPOS.map((t) => (
              <button type="button" key={t} className={`chip${tipo === t ? ' on' : ''}`} onClick={() => setTipo(t)} aria-pressed={tipo === t} style={{ minHeight: 38 }}>{t}</button>
            ))}
            <button className="flecha" type="submit" style={{ width: 46, height: 46 }} aria-label="Guardar idea">{I.flecha}</button>
          </div>
        </form>

        <div className="titulo-sec"><h2>Mis ideas</h2><span>{local.ideas.length}</span></div>
        {local.ideas.length === 0 ? (
          <div className="card vacio">Todavía no anotaste ideas.</div>
        ) : (
          local.ideas.map((i) => (
            <div key={i.id} className="card">
              <div className="fila" style={{ justifyContent: 'space-between' }}>
                <span className="chip">{i.tipo}</span>
                <span className="label">{fechaCorta(i.fecha)}</span>
              </div>
              <p style={{ margin: '10px 0 2px', fontWeight: 600 }}>{i.texto}</p>
              <div className="mini">
                <button className="link" onClick={() => copiar(i.texto)}>Copiar</button>
                <button className="link" style={{ color: 'var(--mute)' }} onClick={() => setState((s) => ({ ...s, ideas: s.ideas.filter((x) => x.id !== i.id) }))}>Borrar</button>
              </div>
            </div>
          ))
        )}

        <div className="titulo-sec"><h2>Casos de éxito</h2><span>para usar como prueba</span></div>
        {casos.map((c, k) => (
          <div key={c.id} className={`card${k === 0 ? ' oscura' : ' tinte'}`}>
            <div className="label">{c.nombre}</div>
            <div style={{ fontSize: 21, fontWeight: 700, margin: '6px 0 6px', letterSpacing: -0.3, lineHeight: 1.25 }}>{c.resultado}</div>
            <div style={{ fontSize: 14, color: k === 0 ? '#c4c7cc' : 'var(--ink2)' }}>{c.detalle}</div>
          </div>
        ))}

        <div className="titulo-sec"><h2>Respaldo</h2></div>
        <div className="card" style={{ fontSize: 14 }}>
          <p className="mute" style={{ marginTop: 0 }}>Lo que marcás en la app se guarda en este celu. Bajá un respaldo de vez en cuando o para pasarlo a otro dispositivo.</p>
          <div className="dos">
            <button className="btn prim" onClick={descargar}>Bajar respaldo</button>
            <button className="btn" onClick={() => archivo.current?.click()}>Cargar respaldo</button>
            <input ref={archivo} type="file" accept="application/json" hidden onChange={cargar} />
          </div>
        </div>
      </div>
    </>
  )
}
