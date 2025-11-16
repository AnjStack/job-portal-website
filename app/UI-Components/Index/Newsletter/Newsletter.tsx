"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
  };
  return (
    <section className="px-[8%] lg:px-[16%] py-16">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-fuchsia-700/30 via-purple-700/20 to-indigo-700/20 p-8 md:p-12">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-bold">Get curated jobs in your inbox</h2>
          <p className="text-white/80 mt-2">Weekly highlights of new roles across engineering, design and product.</p>
          <form onSubmit={subscribe} className="mt-6 flex flex-col sm:flex-row gap-3">
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required placeholder="you@example.com" className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 outline-none flex-1" />
            <button className="px-5 py-2 rounded-lg bg-[var(--prim-color)] hover:bg-indigo-700 transition">Subscribe</button>
          </form>
          {done && <p className="text-sm text-white/80 mt-3">Thanks! You are subscribed.</p>}
        </div>
      </div>
    </section>
  );
}
