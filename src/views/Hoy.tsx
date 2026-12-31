import { semana, guiones } from '../data'
import { diaId, fechaLarga, hoyISO } from '../fechas'
import { setState, toggleEn, useLocal } from '../store'
import { SecuenciaCard, Top } from '../ui'

export default function Hoy({ irA }: { irA: (tab: string, guionId?: string) => void }) {
  const local = useLocal()
  const fecha = hoyISO()
  const dia = semana.find((d) => d.id === diaId()) ?? semana[0]
  const hechos = local.checks[fecha] ?? []
  const subidas = local.subidas[fecha] ?? []

  const total = dia.secuencias.reduce((n, s) => n + s.historias.length, 0)
  const listos = dia.secuencias.reduce(
    (n, s) => n + s.historias.filter((_, i) => hechos.includes(`${s.id}:${i}`)).length,
    0
  )
  const pct = total ? Math.round((listos / total) * 100) : 0

  const estadoDe = (id: string) => local.estados[id] ?? guiones.find((g) => g.id === id)?.estado
  const siguiente = guiones.find((g) => estadoDe(g.id) === 'Por grabar')
  const enEdicion = guiones.filter((g) => estadoDe(g.id) === 'Grabado').length

  return (
    <>
      <Top titulo={`${dia.dia}`} sub={`${fechaLarga()} · Enfoque: ${dia.enfoque}`} />

      <section className="card lima">
        <div className="fila" style={{ justifyContent: 'space-between' }}>
          <strong style={{ fontSize: 15 }}>Historias de hoy</strong>
          <strong style={{ fontFamily: 'var(--display)', fontSize: 34, fontWeight: 400, lineHeight: 1 }}>{pct}%</strong>
        </div>
        <div className="barra" style={{ background: 'rgba(11,11,11,.15)', marginTop: 10 }}>
          <i style={{ width: `${pct}%`, background: '#0B0B0B' }} />
        </div>
        <p style={{ margin: '10px 0 0', fontSize: 14, fontWeight: 600 }}>
          {listos === total
            ? 'Listo por hoy. Mañana toca otra secuencia.'
            : `${listos} de ${total} historias armadas · ${subidas.length} de ${dia.secuencias.length} secuencias subidas`}
        </p>
      </section>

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

      <h2 className="sec-title">Para grabar</h2>
      {siguiente ? (
        <button className="item" onClick={() => irA('guiones', siguiente.id)}>
          <span>
            <b>{siguiente.titulo}</b>
            <span className="mute" style={{ fontSize: 13 }}>Próximo guion por grabar · {siguiente.duracion}</span>
          </span>
          <span className="chip on">Ver</span>
        </button>
      ) : (
        <div className="card mute">No quedan guiones por grabar. Pedile nuevos a Claude en el chat.</div>
      )}
      {enEdicion > 0 && (
        <div className="card" style={{ fontSize: 14 }}>
          <b>{enEdicion}</b> {enEdicion === 1 ? 'video grabado espera' : 'videos grabados esperan'} edición.
        </div>
      )}
    </>
  )
}
