import React from 'react'
import JobCard from './JobCard'

const JOBS = [
  { role: 'Senior Product Designer', company: 'Vertex AI', type: 'Remote', location: 'San Francisco', salary: '$140k - $180k', logo: 'V', color: 'bg-white', textColor: 'text-black' },
  { role: 'Frontend Engineer', company: 'Nautilus', type: 'Hybrid', location: 'New York', salary: '$160k - $210k', logo: 'N', color: 'bg-zinc-800', textColor: 'text-white' },
  { role: 'Staff Infrastructure Engineer', company: 'Code_Lab', type: 'Remote', location: 'Remote', salary: '$190k - $240k', logo: 'CL', color: 'bg-indigo-500', textColor: 'text-white' },
  { role: 'Head of Marketing', company: 'Horizon', type: 'On-site', location: 'London', salary: '£120k - £150k', logo: 'HRZN', color: 'bg-zinc-100', textColor: 'text-black' }
]

export default function Jobs() {
  return (
    <section id="jobs" className="max-w-7xl mx-auto px-6 mb-32">
      <div className="flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
          <div className="sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-medium uppercase tracking-wider text-black dark:text-white">Filters</h3>
              <button className="text-xs text-neutral-500 dark:text-neutral-400">Clear</button>
            </div>

            <div className="relative group mb-8">
              <input id="job-search" placeholder="Search roles..." className="w-full bg-neutral-100 border border-black/10 rounded-lg py-2 pl-3 pr-3 text-sm text-black placeholder-neutral-500 focus:outline-none dark:bg-neutral-900 dark:border-white/10 dark:text-neutral-300" />
            </div>
          </div>
        </aside>

        <div className="flex-1 space-y-4" id="job-list-container">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/5 dark:border-white/5">
            <h2 className="text-xl font-medium tracking-tight text-black dark:text-white">Latest Opportunities</h2>
            <span className="text-sm text-neutral-500 dark:text-neutral-400">Showing {JOBS.length} jobs</span>
          </div>

          {JOBS.map((j, i) => (
            <JobCard key={i} job={j} />
          ))}

        </div>
      </div>
    </section>
  )
}
