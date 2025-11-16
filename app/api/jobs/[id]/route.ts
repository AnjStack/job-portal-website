import { NextRequest, NextResponse } from 'next/server';
import { readJson, writeJson } from '@/app/lib/db';
import type { Job } from '@/app/lib/types';
import { z } from 'zod';

const JobsUpdateSchema = z.object({
  title: z.string().min(2).optional(),
  company: z.string().min(2).optional(),
  location: z.string().min(2).optional(),
  category: z.string().min(2).optional(),
  experienceLevel: z.enum(['Intern','Junior','Mid','Senior','Lead']).optional(),
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),
  description: z.string().min(10).optional()
});

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const all = await readJson<Job[]>('Jobs.json');
  const job = all.find(j => j.id === params.id);
  if (!job) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(job);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  const parsed = JobsUpdateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const all = await readJson<Job[]>('Jobs.json');
  const idx = all.findIndex(j => j.id === params.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  all[idx] = { ...all[idx], ...parsed.data };
  await writeJson('Jobs.json', all);
  return NextResponse.json(all[idx]);
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const all = await readJson<Job[]>('Jobs.json');
  const idx = all.findIndex(j => j.id === params.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const [removed] = all.splice(idx, 1);
  await writeJson('Jobs.json', all);
  return NextResponse.json(removed);
}
