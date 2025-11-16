"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      if (!res.ok) throw new Error((await res.json()).error || 'Login failed');
      router.push('/admin');
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-[8%] lg:px-[16%] py-8">
      <div className="max-w-md mx-auto p-6 rounded-xl bg-white/5 border border-white/10">
        <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
        <form onSubmit={submit} className="space-y-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required placeholder="Email" className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none" />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required placeholder="Password" className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none" />
          <button disabled={loading} className="w-full px-4 py-2 rounded-lg bg-[var(--prim-color)] text-white disabled:opacity-60">{loading ? 'Signing in...' : 'Sign in'}</button>
          {error && <p className="text-sm text-red-400">{error}</p>}
        </form>
      </div>
    </div>
  );
}
