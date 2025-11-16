"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import JobCard from "@/app/Components/JobCard";
import Filters from "@/app/Components/Filters";
import type { Job } from "@/app/lib/types";

export default function JobsPage() {
  const search = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = search.get('q');
    const location = search.get('location');
    const category = search.get('category');
    const experienceLevel = search.get('experienceLevel');
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (location) params.set('location', location);
    if (category) params.set('category', category);
    if (experienceLevel) params.set('experienceLevel', experienceLevel);
    setLoading(true);
    fetch(`/api/jobs${params.toString() ? `?${params}` : ''}`)
      .then(r => r.json())
      .then(d => setJobs(d.data))
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div className="px-[8%] lg:px-[16%] space-y-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Find your next role</h1>
          <p className="text-white/70">Search, filter and apply in minutes.</p>
        </div>
      </div>
      <Filters />
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="border border-white/10 rounded-xl p-5 bg-white/5 animate-pulse">
              <div className="h-6 w-1/3 bg-white/10 rounded mb-2"></div>
              <div className="h-4 w-1/2 bg-white/10 rounded mb-4"></div>
              <div className="h-4 w-full bg-white/10 rounded"></div>
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="p-6 rounded-xl border border-white/10 bg-white/5 text-center">
          <p className="text-lg font-semibold mb-1">No jobs found</p>
          <p className="text-white/70">Try adjusting your filters or check back later.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
