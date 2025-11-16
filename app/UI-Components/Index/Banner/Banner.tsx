"use client";

import Link from "next/link";

export default function Banner() {
  return (
    <section className="px-[8%] lg:px-[16%] py-14">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-fuchsia-600/20">
        <div className="p-8 md:p-12 grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight">Level up your career with curated roles</h2>
            <p className="mt-2 text-white/80">Discover engineering, design and product roles from top companies. Apply in minutes and track your progress.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/jobs" className="px-5 py-2.5 rounded-lg bg-[var(--prim-color)] hover:bg-indigo-700 transition text-white font-medium">Browse Jobs</Link>
              <Link href="/dashboard" className="px-5 py-2.5 rounded-lg bg-white/10 border border-white/10 hover:bg-white/15 transition font-medium">View Dashboard</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-black/30 border border-white/10 p-4">
              <p className="text-3xl font-bold">3k+</p>
              <p className="text-white/70">Active roles</p>
            </div>
            <div className="rounded-xl bg-black/30 border border-white/10 p-4">
              <p className="text-3xl font-bold">1.2k</p>
              <p className="text-white/70">Companies</p>
            </div>
            <div className="rounded-xl bg-black/30 border border-white/10 p-4">
              <p className="text-3xl font-bold">86%</p>
              <p className="text-white/70">Faster hiring</p>
            </div>
            <div className="rounded-xl bg-black/30 border border-white/10 p-4">
              <p className="text-3xl font-bold">24/7</p>
              <p className="text-white/70">Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
