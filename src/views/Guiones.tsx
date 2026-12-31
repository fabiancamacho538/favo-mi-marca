import { useState } from 'react'
import { guiones } from '../data'
import { setState, useLocal } from '../store'
import { ESTADOS, type Estado, type Guion } from '../types'
import { Hoja, Top, copiar } from '../ui'

export default function Guiones({ abierto, setAbierto }: { abierto: string | null; setAbierto: (id: string | null) => void }) {
  const local = useLocal()
  const [filtro, setFiltro] = useState<Estado | 'Todos'>('Todos')
  const estadoDe = (g: Guion): Estado => local.estados[g.id] ?? g.estado
  const lista = guiones.filter((g) => filtro === 'Todos' || estadoDe(g) === filtro)
  const actual = guiones.find((g) => g.id === abierto)
  const cuenta = (e: Estado) => guiones.filter((g) => estadoDe(g) === e).length

  return (
    <>
      <Top titulo="Guiones" sub={`${guiones.length} guiones de marca personal · ${cuenta('Publicado')} publicados`} />

      <div className="scroll" role="tablist">
        {(['Todos', ...ESTADOS] as const).map((e) => (
          <button key={e} className={`chip${filtro === e ? ' on' : ''}`} onClick={() => setFiltro(e)} aria-pressed={filtro === e}>
            {e}
            {e !== 'Todos' && ` · ${cuenta(e)}`}
          </button>
        ))}
      </div>

      {lista.length === 0 && <div className="vacio">No hay guiones en «{filtro}».</div>}
      {lista.map((g) => (
        <button key={g.id} className="item" onClick={() => setAbierto(g.id)}>
          <span>
            <b>
              <span className="num">{Number(g.id.slice(1))}</span> {g.titulo}
            </b>
            <span className="mute" style={{ fontSize: 13 }}>{g.duracion}</span>
          </span>
          <span className={`chip${estadoDe(g) === 'Publicado' ? ' on' : ''}`}>{estadoDe(g)}</span>
        </button>
      ))}

      {actual && (
        <Hoja onClose={() => setAbierto(null)}>
          <div className="marca">GUION {Number(actual.id.slice(1))} · {actual.duracion}</div>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 400, fontSize: 34, lineHeight: 1.05, margin: '6px 0 16px', textTransform: 'uppercase' }}>
            {actual.titulo}
          </h2>

          <div className="seg" style={{ marginBottom: 18 }}>
            {ESTADOS.map((e) => (
              <button
                key={e}
                className={estadoDe(actual) === e ? 'on' : ''}
                aria-pressed={estadoDe(actual) === e}
                onClick={() => setState((s) => ({ ...s, estados: { ...s.estados, [actual.id]: e } }))}
              >
                {e}
              </button>
            ))}
          </div>

          <div className="guion">
            {actual.guion.map((linea, i) => (
              <p key={i}>{linea}</p>
            ))}
          </div>
          <button className="btn prim full" style={{ margin: '4px 0 22px' }} onClick={() => copiar(actual.guion.join('\n\n'))}>
            Copiar guion
          </button>

          <h3 className="sec-title" style={{ marginTop: 0 }}>Notas de producción</h3>
          <div className="prod">{actual.produccion}</div>

          <div className="campo" style={{ marginTop: 20 }}>
            <label htmlFor="notas-guion">Mis notas</label>
            <textarea
              id="notas-guion"
              placeholder="Ej.: grabado el martes, falta la captura de Javier…"
              value={local.notas[actual.id] ?? ''}
              onChange={(e) => setState((s) => ({ ...s, notas: { ...s.notas, [actual.id]: e.target.value } }))}
            />
          </div>
        </Hoja>
      )}
    </>
  )
}
