"use client";

import Link from "next/link";
import { Job } from "@/app/lib/types";

// Displays a single job in a card with CTA to view details
export default function JobCard({ job }: { job: Job }) {
  const brandClass = getBrandClass(job.company);
  return (
    <div className="border border-white/10 rounded-xl p-5 bg-white/5 hover:bg-white/10 transition">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">{job.title}</h3>
          <p className="text-white/70 flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${brandClass}`}>{job.company}</span>
            <span className="text-white/60">•</span>
            <span>{job.location}</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-2 text-sm">
            <span className="px-2 py-1 rounded bg-indigo-600/20 text-indigo-300">{job.category}</span>
            <span className="px-2 py-1 rounded bg-emerald-600/20 text-emerald-300">{job.experienceLevel}</span>
            {typeof job.salaryMin === 'number' && typeof job.salaryMax === 'number' && (
              <span className="px-2 py-1 rounded bg-amber-600/20 text-amber-300">
                ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}
              </span>
            )}
          </div>
        </div>
        <Link href={`/jobs/${job.id}`} className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--prim-color)] hover:bg-indigo-700 transition text-white">
          View
          <i className="ri-arrow-right-line" />
        </Link>
      </div>
      <p className="mt-3 line-clamp-2 text-white/80">{job.description}</p>
    </div>
  );
}

function getBrandClass(company: string) {
  const c = company.toLowerCase();
  if (c.includes('wipro')) return 'bg-fuchsia-700/30 text-fuchsia-200 border border-fuchsia-700/40';
  if (c.includes('deloitte')) return 'bg-emerald-700/30 text-emerald-200 border border-emerald-700/40';
  if (c.includes('google')) return 'bg-blue-700/30 text-blue-200 border border-blue-700/40';
  if (c.includes('microsoft')) return 'bg-indigo-700/30 text-indigo-200 border border-indigo-700/40';
  if (c.includes('meta')) return 'bg-cyan-700/30 text-cyan-200 border border-cyan-700/40';
  if (c.includes('amazon')) return 'bg-amber-700/30 text-amber-200 border border-amber-700/40';
  if (c.includes('tcs')) return 'bg-purple-700/30 text-purple-200 border border-purple-700/40';
  if (c.includes('accenture')) return 'bg-violet-700/30 text-violet-200 border border-violet-700/40';
  if (c.includes('technova')) return 'bg-pink-700/30 text-pink-200 border border-pink-700/40';
  if (c.includes('dataforge')) return 'bg-sky-700/30 text-sky-200 border border-sky-700/40';
  if (c.includes('flowlabs')) return 'bg-teal-700/30 text-teal-200 border border-teal-700/40';
  return 'bg-white/10 text-white border border-white/10';
}
