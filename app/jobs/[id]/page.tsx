import JobCard from "@/app/Components/JobCard";
import ApplyForm from "@/app/Components/ApplyForm";
import { readJson } from "@/app/lib/db";
import type { Job } from "@/app/lib/types";

export default async function JobDetails({ params }: { params: { id: string } }) {
  const jobs = await readJson<Job[]>("Jobs.json");
  const job = jobs.find((j) => j.id === params.id);
  if (!job)
    return (
      <div className="px-[8%] lg:px-[16%] py-8">
        <p>Job not found.</p>
      </div>
    );
  return (
    <div className="px-[8%] lg:px-[16%] py-8 grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <JobCard job={job} />
        <div className="p-5 rounded-xl bg-white/5 border border-white/10">
          <h2 className="text-2xl font-semibold mb-2">About this role</h2>
          <p className="whitespace-pre-line text-white/80">{job.description}</p>
        </div>
      </div>
      <div className="lg:col-span-1 p-5 rounded-xl bg-white/5 border border-white/10">
        <h2 className="text-xl font-semibold mb-3">Apply now</h2>
        <ApplyForm jobId={job.id} />
      </div>
    </div>
  );
}
