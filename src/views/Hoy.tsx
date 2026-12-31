import { semana, guiones, publicadosBase } from '../data'
import { diaId, fechaLarga, hoyISO } from '../fechas'
import { setState, toggleEn, useLocal } from '../store'
import { Anillo, I, SecuenciaCard } from '../ui'

function saludo() {
  const h = new Date().getHours()
  return h < 13 ? 'Buen día,' : h < 20 ? 'Buenas tardes,' : 'Buenas noches,'
}

export default function Hoy({ irA }: { irA: (tab: string, guionId?: string) => void }) {
  const local = useLocal()
  const fecha = hoyISO()
  const dia = semana.find((d) => d.id === diaId()) ?? semana[0]
  const hechos = local.checks[fecha] ?? []
  const subidas = local.subidas[fecha] ?? []

  const total = dia.secuencias.reduce((n, s) => n + s.historias.length, 0)
  const listos = dia.secuencias.reduce((n, s) => n + s.historias.filter((_, i) => hechos.includes(`${s.id}:${i}`)).length, 0)
  const pct = total ? Math.round((listos / total) * 100) : 0

  const estadoDe = (id: string) => local.estados[id] ?? guiones.find((g) => g.id === id)?.estado
  const siguiente = guiones.find((g) => estadoDe(g.id) === 'Por grabar')
  const grabados = guiones.filter((g) => estadoDe(g.id) !== 'Por grabar').length
  const mes = fecha.slice(0, 7)
  const delMes = [...publicadosBase, ...local.publicados].filter((p) => p.fecha.startsWith(mes)).length

  return (
    <>
      <div className="saludo">
        <div className="avatar" aria-hidden="true">F</div>
        <button className="redondo" onClick={() => irA('ideas')} aria-label="Anotar una idea">{I.ideas}</button>
      </div>
      <p className="hola">{saludo()}</p>
      <h1 className="nombre">Fabian</h1>

      <section className="card oscura hero">
        <div>
          <div className="label">Historias de hoy</div>
          <div className="grande">{listos}<span style={{ color: '#6b6f76' }}>/{total}</span></div>
          <div className="linea">{dia.dia}, {fechaLarga()}</div>
          <div className="linea">Enfoque: <b>{dia.enfoque}</b> · {subidas.length}/{dia.secuencias.length} subidas</div>
        </div>
        <Anillo pct={pct} />
      </section>

      <section className="card tinte">
        <div className="fila" style={{ justifyContent: 'space-between' }}>
          <strong style={{ fontSize: 15 }}>Resumen</strong>
          <span className="chip" style={{ background: '#fff' }}>Este mes</span>
        </div>
        <div className="resumen">
          <div><small>Guiones</small><b>{guiones.length}</b><small>en total</small></div>
          <div><small>Grabados</small><b>{grabados}</b><small>de {guiones.length}</small></div>
          <div><small>Publicados</small><b>{delMes}</b><small>este mes</small></div>
        </div>
      </section>

      <section className="card">
        <strong style={{ fontSize: 15 }}>Accesos rápidos</strong>
        <div className="accesos">
          <button onClick={() => irA('semana')}><i>{I.semana}</i>Semana</button>
          <button onClick={() => irA('guiones')}><i>{I.guiones}</i>Guiones</button>
          <button onClick={() => irA('subido')}><i>{I.subido}</i>Subido</button>
          <button onClick={() => irA('ideas')}><i>{I.ideas}</i>Ideas</button>
        </div>
      </section>

      <div className="titulo-sec">
        <h2>Secuencias de hoy</h2>
        <span>{dia.secuencias.length} para subir</span>
      </div>
      {dia.secuencias.map((sec) => (
        <SecuenciaCard
          key={sec.id}
          sec={sec}
          hechos={hechos}
          subida={subidas.includes(sec.id)}
          onToggle={(clave) => setState((s) => ({ ...s, checks: { ...s.checks, [fecha]: toggleEn(s.checks[fecha], clave) } }))}
          onSubida={() => setState((s) => ({ ...s, subidas: { ...s.subidas, [fecha]: toggleEn(s.subidas[fecha], sec.id) } }))}
        />
      ))}

      <div className="titulo-sec"><h2>Para grabar</h2></div>
      {siguiente ? (
        <button className="fila-link tinte" onClick={() => irA('guiones', siguiente.id)}>
          <span>
            <b>{siguiente.titulo}</b>
            <small>Próximo guion · {siguiente.duracion}</small>
          </span>
          <span className="flecha">{I.flecha}</span>
        </button>
      ) : (
        <div className="card mute">No quedan guiones por grabar. Pedile nuevos a Claude en el chat.</div>
      )}
    </>
  )
}
