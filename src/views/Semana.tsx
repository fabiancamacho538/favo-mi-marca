import { useState } from 'react'
import { semana } from '../data'
import { diaId } from '../fechas'
import { SecuenciaCard, Top, claseTipo } from '../ui'

export default function Semana() {
  const hoy = diaId()
  const [sel, setSel] = useState(hoy)
  const dia = semana.find((d) => d.id === sel) ?? semana[0]

  return (
    <>
      <Top titulo="Semana" sub="2 secuencias por día: una para conectar o aportar valor y otra para vender." />

      <nav className="dias" aria-label="Días de la semana">
        {semana.map((d) => (
          <button
            key={d.id}
            className={`${d.id === sel ? 'on' : ''}${d.id === hoy ? ' hoy' : ''}`}
            onClick={() => setSel(d.id)}
            aria-pressed={d.id === sel}
          >
            {d.dia.slice(0, 2)}
            <small>{d.id === hoy ? 'hoy' : d.enfoque.split(' ')[0].slice(0, 5)}</small>
          </button>
        ))}
      </nav>

      <div className="fila" style={{ marginBottom: 12 }}>
        <strong style={{ fontSize: 20 }}>{dia.dia}</strong>
        <span className="chip">Enfoque: {dia.enfoque}</span>
        {dia.secuencias.map((s) => (
          <span key={s.id} className={claseTipo(s.tipo)}>{s.tipo}</span>
        ))}
      </div>

      {dia.secuencias.map((sec) => (
        <SecuenciaCard key={sec.id} sec={sec} />
      ))}

      <div className="card" style={{ fontSize: 14 }}>
        <b>Reglas para subirlas</b>
        <ul style={{ margin: '8px 0 0', paddingLeft: 18, color: '#cfcfcf' }}>
          <li>Subí cada secuencia toda junta, no de a una durante el día.</li>
          <li>No subas historias nuevas encima de una secuencia que sigue activa.</li>
          <li>Portada con intriga → video de 10 a 15 s → cierre con encuesta, caja o palabra clave.</li>
          <li>Fotos tuyas bien oscurecidas y texto con el estilo nativo de Instagram.</li>
          <li>En capturas de chats y ediciones, tapá todo lo que identifique a un cliente.</li>
          <li>Lo que está entre [ ] se completa con datos reales.</li>
        </ul>
      </div>
    </>
  )
}
