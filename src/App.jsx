import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Jobs from './components/Jobs'
import Recruiters from './components/Recruiters'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

export default function App() {
  const [dark, setDark] = useState(false)

  function toggleDark() {
    setDark(v => {
      const next = !v
      if (next) document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      return next
    })
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
      <Header dark={dark} toggleDark={toggleDark} />
      <main className="pt-32 pb-24">
        <Hero />
        <Jobs />
        <Recruiters />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
