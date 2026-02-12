import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t py-12 bg-neutral-50 border-black/5 dark:bg-neutral-950 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-lg tracking-tighter font-medium text-black dark:text-white">TALENT.</span>
          <span className="text-xs text-neutral-400">© 2023</span>
        </div>
        <div className="flex gap-6 text-sm text-neutral-500 dark:text-neutral-400">
          <a>Terms</a>
          <a>Privacy</a>
          <a>Twitter</a>
        </div>
      </div>
    </footer>
  )
}
