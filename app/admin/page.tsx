"use client";

import { useEffect, useState } from "react";
import type { Job } from "@/app/lib/types";

export default function AdminPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [form, setForm] = useState<Partial<Job>>({ title: '', company: '', location: '', category: '', experienceLevel: 'Mid', description: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [openJob, setOpenJob] = useState<string | null>(null);
  const [applicants, setApplicants] = useState<Record<string, { loading: boolean; items: Array<{ id: string; name: string; email: string; appliedAt: string }>}>>({});

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/jobs');
    const data = await res.json();
    setJobs(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/jobs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('Failed');
      setForm({ title: '', company: '', location: '', category: '', experienceLevel: 'Mid', description: '' });
      await load();
    } finally { setSaving(false); }
  };

  const remove = async (id: string) => {
    await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
    await load();
  };

  const toggleApplicants = async (jobId: string) => {
    if (openJob === jobId) { setOpenJob(null); return; }
    setOpenJob(jobId);
    setApplicants(prev => ({ ...prev, [jobId]: { loading: true, items: prev[jobId]?.items || [] } }));
    try {
      const res = await fetch(`/api/applications?jobId=${encodeURIComponent(jobId)}`);
      const data = await res.json();
      setApplicants(prev => ({ ...prev, [jobId]: { loading: false, items: data.data || [] } }));
    } catch {
      setApplicants(prev => ({ ...prev, [jobId]: { loading: false, items: [] } }));
    }
  };

  return (
    <div className="px-[8%] lg:px-[16%] py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin • Jobs</h1>
        <a href="/admin/login" className="text-white/70 underline">Login</a>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {loading ? <p>Loading...</p> : jobs.map(j => (
            <div key={j.id} className="p-4 border border-white/10 rounded-xl bg-white/5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">{j.title}</p>
                  <p className="text-sm text-white/70">{j.company} • {j.location}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleApplicants(j.id)} className="px-3 py-1 rounded bg-white/10 border border-white/10">{openJob === j.id ? 'Hide' : 'Applicants'}</button>
                  <button onClick={() => remove(j.id)} className="px-3 py-1 rounded bg-red-600/80 text-white">Delete</button>
                </div>
              </div>
              {openJob === j.id && (
                <div className="mt-3 p-3 rounded-lg bg-black/20 border border-white/10">
                  {applicants[j.id]?.loading ? (
                    <p>Loading applicants...</p>
                  ) : (
                    <div className="space-y-2">
                      {(applicants[j.id]?.items || []).map(a => (
                        <div key={a.id} className="flex items-center justify-between text-sm">
                          <div>
                            <p className="font-medium">{a.name}</p>
                            <p className="text-white/70">{a.email}</p>
                          </div>
                          <p className="text-white/60">{new Date(a.appliedAt).toLocaleString()}</p>
                        </div>
                      ))}
                      {(!applicants[j.id] || applicants[j.id].items.length === 0) && <p className="text-white/70">No applicants yet.</p>}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="p-4 border border-white/10 rounded-xl bg-white/5 space-y-2">
          <h2 className="text-xl font-semibold mb-2">Add Job</h2>
          <input value={form.title||''} onChange={e=>setForm({ ...form, title: e.target.value })} placeholder="Title" className="w-full px-3 py-2 rounded bg-white/10 border border-white/10" />
          <input value={form.company||''} onChange={e=>setForm({ ...form, company: e.target.value })} placeholder="Company" className="w-full px-3 py-2 rounded bg-white/10 border border-white/10" />
          <input value={form.location||''} onChange={e=>setForm({ ...form, location: e.target.value })} placeholder="Location" className="w-full px-3 py-2 rounded bg-white/10 border border-white/10" />
          <input value={form.category||''} onChange={e=>setForm({ ...form, category: e.target.value })} placeholder="Category" className="w-full px-3 py-2 rounded bg-white/10 border border-white/10" />
          <select value={form.experienceLevel||'Mid'} onChange={e=>setForm({ ...form, experienceLevel: e.target.value as any })} className="w-full px-3 py-2 rounded bg-white/10 border border-white/10">
            {['Intern','Junior','Mid','Senior','Lead'].map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <textarea value={form.description||''} onChange={e=>setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full px-3 py-2 rounded bg-white/10 border border-white/10 min-h-28" />
          <button disabled={saving} onClick={create} className="w-full px-4 py-2 rounded-lg bg-[var(--prim-color)] text-white disabled:opacity-60">{saving ? 'Saving...' : 'Create'}</button>
        </div>
      </div>
    </div>
  );
}
