"use client";

import { useMemo } from "react";
import Link from "next/link";

export default function Category() {
  const categories = useMemo(() => [
    "Engineering",
    "Design",
    "Product",
    "Marketing",
    "Sales",
    "HR",
    "Finance",
    "IT",
  ], []);

  return (
    <section className="px-[8%] lg:px-[16%] py-12 space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Explore by category</h2>
          <p className="text-white/70">Jump into roles that match your skills</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {categories.map(c => (
          <Link key={c} href={`/jobs?category=${encodeURIComponent(c)}`}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/10 hover:bg-white/15 transition text-sm">
            {c}
          </Link>
        ))}
      </div>
    </section>
  );
}
