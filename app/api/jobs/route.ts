import { NextRequest, NextResponse } from 'next/server';
import { readJson, writeJson } from '@/app/lib/db';
import type { Job, JobFilters } from '@/app/lib/types';
import { z } from 'zod';

const JobsSchema = z.object({
  title: z.string().min(2),
  company: z.string().min(2),
  location: z.string().min(2),
  category: z.string().min(2),
  experienceLevel: z.enum(['Intern','Junior','Mid','Senior','Lead']),
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),
  description: z.string().min(10)
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || undefined;
  const location = searchParams.get('location') || undefined;
  const category = searchParams.get('category') || undefined;
  const experienceLevel = (searchParams.get('experienceLevel') || undefined) as Job['experienceLevel'] | undefined;

  const all = await readJson<Job[]>('Jobs.json');

  const filtered = all.filter(j => {
    const matchesQ = q ? (j.title + ' ' + j.company + ' ' + j.description).toLowerCase().includes(q.toLowerCase()) : true;
    const matchesLocation = location ? j.location === location : true;
    const matchesCategory = category ? j.category === category : true;
    const matchesLevel = experienceLevel ? j.experienceLevel === experienceLevel : true;
    return matchesQ && matchesLocation && matchesCategory && matchesLevel;
  }).sort((a,b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());

  return NextResponse.json({ data: filtered, total: filtered.length });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = JobsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const all = await readJson<Job[]>('Jobs.json');
  const id = `job-${Date.now()}`;
  const job: Job = { id, postedAt: new Date().toISOString(), ...parsed.data } as Job;
  all.push(job);
  await writeJson('Jobs.json', all);
  return NextResponse.json(job, { status: 201 });
}
