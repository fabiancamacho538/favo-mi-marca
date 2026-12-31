import { useState } from 'react'
import { semana } from '../data'
import { diaId } from '../fechas'
import { Cabecera, SecuenciaCard } from '../ui'

const REGLAS = [
  'Subí cada secuencia toda junta, no de a una durante el día.',
  'No subas historias nuevas encima de una secuencia que sigue activa.',
  'Portada con intriga → video de 10 a 15 s → cierre con encuesta, caja o palabra clave.',
  'Fotos tuyas bien oscurecidas y texto con el estilo nativo de Instagram.',
  'En capturas de chats y ediciones, tapá todo lo que identifique a un cliente.',
  'Lo que está entre [ ] se completa con datos reales.'
]

export default function Semana() {
  const hoy = diaId()
  const [sel, setSel] = useState(hoy)
  const dia = semana.find((d) => d.id === sel) ?? semana[0]

  return (
    <>
      <Cabecera t1="Tu semana" t2="de historias" sub={`${dia.dia} · Enfoque: ${dia.enfoque}`}>
        <nav className="dias" aria-label="Días de la semana">
          {semana.map((d) => (
            <button key={d.id} className={`${d.id === sel ? 'on' : ''}${d.id === hoy ? ' hoy' : ''}`} onClick={() => setSel(d.id)} aria-pressed={d.id === sel}>
              {d.dia.slice(0, 2)}
              <small>{d.id === hoy ? 'hoy' : d.enfoque.split(' ')[0].slice(0, 5)}</small>
            </button>
          ))}
        </nav>
      </Cabecera>

      <div className="cuerpo">
        {dia.secuencias.map((sec) => <SecuenciaCard key={sec.id} sec={sec} />)}

        <div className="titulo-sec"><h2>Reglas para subirlas</h2></div>
        <div className="card">
          <ol className="pasos" style={{ marginTop: 0 }}>
            {REGLAS.map((r, i) => (
              <li key={i} className="paso" style={{ alignItems: 'center' }}>
                <span className="check">{i + 1}</span>
                <span style={{ fontSize: 14.5, fontWeight: 500 }}>{r}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  )
}
