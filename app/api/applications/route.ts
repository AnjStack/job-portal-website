import { NextRequest, NextResponse } from 'next/server';
import { readJson, writeJson } from '@/app/lib/db';
import type { Application } from '@/app/lib/types';
import { z } from 'zod';

const ApplicationSchema = z.object({
  jobId: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  resumeUrl: z.string().url().optional(),
  coverLetter: z.string().max(5000).optional()
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const jobId = searchParams.get('jobId') || undefined;
  const email = searchParams.get('email') || undefined;
  const all = await readJson<Application[]>('Applications.json');
  const filtered = all.filter(a => (jobId ? a.jobId === jobId : true) && (email ? a.email === email : true))
    .sort((a,b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());
  return NextResponse.json({ data: filtered, total: filtered.length });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = ApplicationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const all = await readJson<Application[]>('Applications.json');
  const exists = all.find(a => a.jobId === parsed.data.jobId && a.email === parsed.data.email);
  if (exists) return NextResponse.json({ error: 'Already applied' }, { status: 409 });
  const app: Application = { id: `app-${Date.now()}`, appliedAt: new Date().toISOString(), ...parsed.data };
  all.push(app);
  await writeJson('Applications.json', all);
  return NextResponse.json(app, { status: 201 });
}
