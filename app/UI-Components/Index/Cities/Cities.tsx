"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Cities() {
  const [cities, setCities] = useState<string[]>([]);
  useEffect(() => {
    fetch('/api/cities').then(r=>r.json()).then(d=>setCities(d.data || [])).catch(()=>setCities([]));
  }, []);
  if (!cities.length) return null;
  return (
    <section className="px-[8%] lg:px-[16%] py-12 space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Top cities</h2>
          <p className="text-white/70">Find roles where you want to live and work</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {cities.map(c => (
          <Link key={c} href={`/jobs?location=${encodeURIComponent(c)}`} className="px-4 py-2 rounded-full bg-white/10 border border-white/10 hover:bg-white/15 transition text-sm">
            {c}
          </Link>
        ))}
      </div>
    </section>
  );
}
