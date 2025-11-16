"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Filters() {
  const router = useRouter();
  const search = useSearchParams();
  const [cities, setCities] = useState<string[]>([]);
  const [q, setQ] = useState(search.get("q") || "");
  const [location, setLocation] = useState(search.get("location") || "");
  const [category, setCategory] = useState(search.get("category") || "");
  const [experienceLevel, setExperienceLevel] = useState(search.get("experienceLevel") || "");

  useEffect(() => {
    fetch("/api/cities")
      .then(r => r.json())
      .then(d => setCities(d.data))
      .catch(() => setCities(["Remote"]));
  }, []);

  const levels = useMemo(() => ["Intern","Junior","Mid","Senior","Lead"], []);

  const apply = () => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (location) params.set("location", location);
    if (category) params.set("category", category);
    if (experienceLevel) params.set("experienceLevel", experienceLevel);
    const query = params.toString();
    router.push(`/jobs${query ? `?${query}` : ""}`);
  };

  const clear = () => {
    setQ("");
    setLocation("");
    setCategory("");
    setExperienceLevel("");
    router.push("/jobs");
  };

  return (
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 bg-white/5 p-4 rounded-xl border border-white/10">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by title, company, description" className="px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none" />
      <select value={location} onChange={e=>setLocation(e.target.value)} className="px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none">
        <option value="">All locations</option>
        {cities.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category (e.g., Engineering)" className="px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none" />
      <select value={experienceLevel} onChange={e=>setExperienceLevel(e.target.value)} className="px-3 py-2 rounded-lg bg-white/10 border border-white/10 outline-none">
        <option value="">All levels</option>
        {levels.map(l => <option key={l} value={l}>{l}</option>)}
      </select>
      <div className="md:col-span-2 lg:col-span-4 flex gap-3 justify-end">
        <button onClick={clear} className="px-4 py-2 rounded-lg bg-white/10 border border-white/10">Clear</button>
        <button onClick={apply} className="px-4 py-2 rounded-lg bg-[var(--prim-color)] text-white">Apply Filters</button>
      </div>
    </div>
  );
}
