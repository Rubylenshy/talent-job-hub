import React from 'react'

export default function JobCard({ job }) {
  return (
    <div
      className={"job-card group relative p-6 rounded-xl border transition-all duration-150 cursor-pointer overflow-hidden bg-neutral-100/40 border-black/5 hover:bg-neutral-100/80 hover:border-black/10 dark:bg-neutral-900/40 dark:border-white/5 dark:hover:bg-neutral-900/80 dark:hover:border-white/10"}
      data-role={job.role}
      data-company={job.company}
      data-type={job.type}
      onClick={() => alert(job.role + ' — ' + job.company)}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className={`w-12 h-12 rounded flex items-center justify-center font-bold text-lg ${job.color} ${job.textColor}`}>
            {job.logo}
          </div>
          <div>
            <h3 className="text-lg font-medium text-black dark:text-white">{job.role}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">{job.company} • {job.location}</p>
          </div>
        </div>
        <div className="flex gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <span className="uppercase">{job.type}</span>
        </div>
      </div>
      <div className="reveal-content mt-4 text-sm text-neutral-700 dark:text-neutral-300">
        <p className="mb-2">Salary: {job.salary}</p>
        <p className="text-xs">A short description placeholder matching the original templates.</p>
      </div>
    </div>
  )
}
