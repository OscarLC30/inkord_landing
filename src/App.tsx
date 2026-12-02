import { useState } from 'react'
import type { AreaKey } from './content'
import { LangProvider, useLang } from './i18n'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Faq, How, Modules, Problem, Security } from './components/Sections'
import { Tour } from './components/Tour'
import { DemoForm } from './components/DemoForm'
import { Footer } from './components/Footer'

function Page() {
  const { lang } = useLang()
  // One area choice drives both the hero preview and the modules section.
  const [area, setArea] = useState<AreaKey>('imm')
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {lang === 'es' ? 'Ir al contenido' : 'Skip to content'}
      </a>
      <Header />
      <main id="main">
        <Hero area={area} onArea={setArea} />
        <Problem />
        <Tour />
        <Modules area={area} onArea={setArea} />
        <How />
        <Security />
        <Faq />
        <DemoForm />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  )
}
