import { NextResponse } from 'next/server';
import { readJson } from '@/app/lib/db';

export async function GET() {
  const cities = await readJson<string[]>('Cities.json');
  return NextResponse.json({ data: cities });
}
