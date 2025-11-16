import JobCard from "@/app/Components/JobCard";
import { readJson } from "@/app/lib/db";
import type { Job } from "@/app/lib/types";
import Link from "next/link";

export default async function JobOffers() {
  const jobs = await readJson<Job[]>("Jobs.json");
  const latest = jobs
    .slice()
    .sort((a,b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())
    .slice(0, 6);
  return (
    <section className="px-[8%] lg:px-[16%] py-12 space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Featured jobs</h2>
          <p className="text-white/70">Handpicked opportunities from great companies</p>
        </div>
        <Link href="/jobs" className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 hover:bg-white/15 transition">View all</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {latest.map(j => (
          <JobCard key={j.id} job={j} />
        ))}
      </div>
    </section>
  );
}
