import { useState } from 'react'
import { guiones } from '../data'
import { setState, useLocal } from '../store'
import { ESTADOS, type Estado, type Guion } from '../types'
import { Cabecera, Hoja, I, copiar } from '../ui'

export default function Guiones({ abierto, setAbierto }: { abierto: string | null; setAbierto: (id: string | null) => void }) {
  const local = useLocal()
  const [filtro, setFiltro] = useState<Estado | 'Todos'>('Todos')
  const [q, setQ] = useState('')
  const estadoDe = (g: Guion): Estado => local.estados[g.id] ?? g.estado
  const busca = q.trim().toLowerCase()
  const lista = guiones.filter(
    (g) => (filtro === 'Todos' || estadoDe(g) === filtro) && (!busca || (g.titulo + ' ' + g.guion.join(' ')).toLowerCase().includes(busca))
  )
  const actual = guiones.find((g) => g.id === abierto)
  const cuenta = (e: Estado) => guiones.filter((g) => estadoDe(g) === e).length
  const num = (g: Guion) => Number(g.id.slice(1))

  return (
    <>
      <Cabecera t1="Tus guiones" t2="de marca personal" sub={`${guiones.length} guiones · ${cuenta('Publicado')} publicados`}>
        <div className="buscar">
          <label>
            {I.buscar}
            <input type="search" placeholder="Buscar guiones…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar guiones" />
          </label>
        </div>
      </Cabecera>

      <div className="cuerpo">
        <div className="scroll" role="tablist">
          {(['Todos', ...ESTADOS] as const).map((e) => (
            <button key={e} className={`chip${filtro === e ? ' on' : ''}`} onClick={() => setFiltro(e)} aria-pressed={filtro === e}>
              {e}{e !== 'Todos' && ` · ${cuenta(e)}`}
            </button>
          ))}
        </div>

        {lista.length === 0 && <div className="vacio">No hay guiones que coincidan.</div>}
        {lista.map((g) => (
          <button key={g.id} className={`guion-item${estadoDe(g) === 'Publicado' ? ' listo' : ''}`} onClick={() => setAbierto(g.id)}>
            <span className="n">{num(g)}</span>
            <span>
              <b>{g.titulo}</b>
              <small>{estadoDe(g)} · {g.duracion}</small>
            </span>
            <span className="flecha clara" style={{ background: 'var(--soft)' }}>{I.flecha}</span>
          </button>
        ))}
      </div>

      {actual && (
        <Hoja
          onClose={() => setAbierto(null)}
          arriba={
            <>
              <h2>{actual.titulo}</h2>
              <p>Guion {num(actual)} · Reel de marca personal</p>
            </>
          }
          pie={
            <button className="cta" onClick={() => copiar(actual.guion.join('\n\n'))}>
              <span>Copiar guion<small>Palabra por palabra, listo para grabar</small></span>
              <span className="flecha">{I.copiar}</span>
            </button>
          }
        >
          <div className="card">
            <div className="datos">
              <div><i>{I.reloj}</i>{actual.duracion}</div>
              <div><i>{I.camara}</i>{estadoDe(actual)}</div>
              <div><i>{I.persona}</i>A cámara</div>
              <div><i>{I.guiones}</i>{actual.guion.length} partes</div>
            </div>
          </div>

          <div className="titulo-sec" style={{ marginTop: 6 }}><h2>Estado</h2></div>
          <div className="seg">
            {ESTADOS.map((e) => (
              <button key={e} className={estadoDe(actual) === e ? 'on' : ''} aria-pressed={estadoDe(actual) === e}
                onClick={() => setState((s) => ({ ...s, estados: { ...s.estados, [actual.id]: e } }))}>
                {e}
              </button>
            ))}
          </div>

          <div className="titulo-sec"><h2>Guion</h2></div>
          <div className="card guion">
            {actual.guion.map((linea, i) => <p key={i}>{linea}</p>)}
          </div>

          <div className="titulo-sec"><h2>Notas de producción</h2></div>
          <div className="prod">{actual.produccion}</div>

          <div className="titulo-sec"><h2>Mis notas</h2></div>
          <div className="campo">
            <textarea id="notas-guion" aria-label="Mis notas" placeholder="Ej.: grabado el martes, falta la captura de Javier…"
              value={local.notas[actual.id] ?? ''}
              onChange={(e) => setState((s) => ({ ...s, notas: { ...s.notas, [actual.id]: e.target.value } }))}
              style={{ background: '#fff' }} />
          </div>
        </Hoja>
      )}
    </>
  )
}
