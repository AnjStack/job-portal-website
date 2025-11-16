"use client";

import { useState } from "react";

export default function ApplyForm({ jobId }: { jobId: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId, name, email, resumeUrl: resumeUrl || undefined, coverLetter: coverLetter || undefined })
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.error || 'Failed to apply');
      }
      setMessage('Application submitted');
      setName(''); setEmail(''); setResumeUrl(''); setCoverLetter('');
    } catch (e: any) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none" />
      <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none" />
      <input type="url" value={resumeUrl} onChange={e=>setResumeUrl(e.target.value)} placeholder="Resume URL (optional)" className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none" />
      <textarea value={coverLetter} onChange={e=>setCoverLetter(e.target.value)} placeholder="Cover letter (optional)" className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none min-h-28" />
      <button disabled={loading} className="px-4 py-2 rounded-lg bg-[var(--prim-color)] text-white disabled:opacity-60">{loading ? 'Applying...' : 'Apply'}</button>
      {message && <p className="text-sm text-white/80">{message}</p>}
    </form>
  );
}
