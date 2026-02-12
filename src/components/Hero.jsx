import React from 'react'

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-24 md:mb-32">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-black/10 text-xs text-neutral-600 dark:bg-neutral-900 dark:border-white/10 dark:text-neutral-400 mb-6">
          <span className="w-2 h-2 rounded-full bg-blue-500/80 animate-pulse"></span>
          <span>Over 400+ new roles added this week</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6 leading-[1.1] text-black dark:text-white">
          Hire smarter.
          <br />
          <span className="text-neutral-500 dark:text-neutral-400">Get hired faster.</span>
        </h1>

        <p className="text-lg max-w-xl mb-10 leading-relaxed text-neutral-600 dark:text-neutral-400">
          Connect with forward-thinking companies. The platform for high-quality talent.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-black text-white hover:bg-neutral-800 transition-all dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
            Find Jobs
          </button>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition-all dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800">
            Post a Role
          </button>
        </div>
      </div>
    </section>
  )
}
