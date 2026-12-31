import { useEffect, useState } from 'react'
import Hoy from './views/Hoy'
import Semana from './views/Semana'
import Guiones from './views/Guiones'
import Publicados from './views/Publicados'
import Ideas from './views/Ideas'
import { Aviso, Iconos } from './ui'

const TABS = [
  { id: 'hoy', label: 'Hoy' },
  { id: 'semana', label: 'Semana' },
  { id: 'guiones', label: 'Guiones' },
  { id: 'subido', label: 'Subido' },
  { id: 'ideas', label: 'Ideas' }
] as const
type Tab = (typeof TABS)[number]['id']

const desdeHash = (): Tab => {
  const h = location.hash.slice(1)
  return (TABS.find((t) => t.id === h)?.id ?? 'hoy') as Tab
}

export default function App() {
  const [tab, setTab] = useState<Tab>(desdeHash)
  const [guion, setGuion] = useState<string | null>(null)

  useEffect(() => {
    const f = () => setTab(desdeHash())
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])

  const irA = (t: string, guionId?: string) => {
    location.hash = t
    setTab(t as Tab)
    if (guionId) setGuion(guionId)
    scrollTo(0, 0)
  }

  return (
    <>
      <main className="app">
        {tab === 'hoy' && <Hoy irA={irA} />}
        {tab === 'semana' && <Semana />}
        {tab === 'guiones' && <Guiones abierto={guion} setAbierto={setGuion} />}
        {tab === 'subido' && <Publicados />}
        {tab === 'ideas' && <Ideas />}
      </main>
      <nav className="tabs" aria-label="Secciones">
        <div className="tabs-in">
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? 'on' : ''} aria-current={tab === t.id ? 'page' : undefined} onClick={() => irA(t.id)}>
              {Iconos[t.id]}
              {t.label}
            </button>
          ))}
        </div>
      </nav>
      <Aviso />
    </>
  )
}
