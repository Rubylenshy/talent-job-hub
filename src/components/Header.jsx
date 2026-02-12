import React from 'react'

export default function Header({ dark, toggleDark }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b bg-neutral-50/80 border-black/5 backdrop-blur-md transition-all duration-150 dark:bg-neutral-950/80 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a className="text-lg tracking-tighter font-medium text-black dark:text-white">TALENT.</a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white">Jobs</a>
          <a className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white">For Recruiters</a>
          <a className="text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white">Pricing</a>
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={toggleDark} aria-label="Toggle dark mode" className="px-3 py-2 rounded-md bg-neutral-100 text-black dark:bg-neutral-800 dark:text-white">
            {dark ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  )
}
