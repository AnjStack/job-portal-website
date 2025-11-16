"use client";

const companies: Array<{ name: string; className: string }> = [
  { name: "Google", className: "bg-blue-700/30 text-blue-200 border-blue-700/40" },
  { name: "Microsoft", className: "bg-indigo-700/30 text-indigo-200 border-indigo-700/40" },
  { name: "Amazon", className: "bg-amber-700/30 text-amber-200 border-amber-700/40" },
  { name: "Meta", className: "bg-cyan-700/30 text-cyan-200 border-cyan-700/40" },
  { name: "Apple", className: "bg-slate-700/30 text-slate-200 border-slate-700/40" },
  { name: "Adobe", className: "bg-rose-700/30 text-rose-200 border-rose-700/40" },
  { name: "Oracle", className: "bg-red-700/30 text-red-200 border-red-700/40" },
  { name: "IBM", className: "bg-sky-700/30 text-sky-200 border-sky-700/40" },
  { name: "Infosys", className: "bg-teal-700/30 text-teal-200 border-teal-700/40" },
  { name: "Accenture", className: "bg-violet-700/30 text-violet-200 border-violet-700/40" },
  { name: "TCS", className: "bg-purple-700/30 text-purple-200 border-purple-700/40" },
  { name: "Wipro", className: "bg-fuchsia-700/30 text-fuchsia-200 border-fuchsia-700/40" },
  { name: "TechNova", className: "bg-pink-700/30 text-pink-200 border-pink-700/40" },
  { name: "DataForge", className: "bg-sky-700/30 text-sky-200 border-sky-700/40" },
  { name: "FlowLabs", className: "bg-teal-700/30 text-teal-200 border-teal-700/40" },
];

function Row() {
  return (
    <div className="flex items-center gap-3 py-2 whitespace-nowrap will-change-transform">
      {companies.map((c, i) => (
        <span
          key={`${c.name}-${i}`}
          className={"px-4 py-2 rounded-full border text-sm font-semibold backdrop-blur " + c.className}
        >
          {c.name}
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="px-[8%] lg:px-[16%] py-6">
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5">
        <div className="marquee h-12">
          <div className="marquee__inner">
            <Row />
            <Row />
            <Row />
          </div>
        </div>
      </div>
    </section>
  );
}
