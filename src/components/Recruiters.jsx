import React from 'react'

export default function Recruiters() {
  return (
    <section id="recruiters" className="bg-neutral-100/30 border-y border-black/5 py-32 dark:bg-neutral-900/30 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 text-black dark:text-white">Find top talent, faster</h2>
            <p className="text-neutral-600 text-lg mb-8 leading-relaxed dark:text-neutral-400">Post a role, set screening criteria, and connect with pre-vetted candidates who match your stack and culture.</p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-black text-white flex items-center justify-center dark:bg-white dark:text-black">01</div>
                <div>
                  <h4 className="font-medium text-black dark:text-white">Smart filters</h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Automatically remove mismatches so your team reviews high-quality candidates only.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-black text-white flex items-center justify-center dark:bg-white dark:text-black">02</div>
                <div>
                  <h4 className="font-medium text-black dark:text-white">Interview tooling</h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Schedule interviews and share feedback without leaving the platform.</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <button className="inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-black text-white dark:bg-white dark:text-black">Get started</button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent rounded-2xl blur-2xl"></div>
            <div className="relative bg-neutral-50 border border-black/10 rounded-2xl p-8 shadow-2xl dark:bg-neutral-950 dark:border-white/10">
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Preview</div>
              <div className="mt-4 p-4 rounded bg-white border border-black/5 dark:bg-neutral-900 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-black dark:text-white">Nautilus</div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">Frontend Engineer • New York</div>
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">Remote</div>
                </div>
                <div className="mt-3 text-xs text-neutral-700 dark:text-neutral-300">We filtered 95% of applicants and surfaced 8 top matches.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
