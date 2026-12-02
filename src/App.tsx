import { useState } from 'react'
import type { AreaKey } from './content'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Order } from './components/Order'
import { Faq, FormsBand, How, Practices, Security, Tour } from './components/Sections'
import { Intake, Mobile } from './components/Showcase'
import { DemoForm } from './components/DemoForm'
import { Footer } from './components/Footer'

export default function App() {
  // One practice-area choice drives both the hero dashboard and the Practices tabs.
  const [area, setArea] = useState<AreaKey>('imm')
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero area={area} onArea={setArea} />
        <FormsBand />
        <Order />
        <Tour />
        <Practices area={area} onArea={setArea} />
        <Intake />
        <Mobile />
        <How />
        <Security />
        <Faq />
        <DemoForm />
      </main>
      <Footer />
    </>
  )
}
