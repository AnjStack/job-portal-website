import fs from 'fs/promises';
import path from 'path';

const dataDir = path.join(process.cwd(), 'app', 'jsonData');

export async function readJson<T>(fileName: string): Promise<T> {
  const filePath = path.join(dataDir, fileName);
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    const content = raw.trim();
    if (!content) return JSON.parse('[]') as T;
    return JSON.parse(content) as T;
  } catch (e: any) {
    if (e.code === 'ENOENT') {
      await fs.mkdir(dataDir, { recursive: true });
      await fs.writeFile(filePath, '[]', 'utf-8');
      return JSON.parse('[]') as T;
    }
    throw e;
  }
}

export async function writeJson<T>(fileName: string, data: T): Promise<void> {
  const filePath = path.join(dataDir, fileName);
  await fs.mkdir(dataDir, { recursive: true });
  const tmp = filePath + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tmp, filePath);
}

export function uuid() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    // @ts-ignore
    return crypto.randomUUID();
  }
  // Fallback
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
