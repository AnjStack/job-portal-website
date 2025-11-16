const items = [
  {
    quote: "I found my dream role within a week. The filters and UI made it effortless.",
    name: "Aisha Khan",
    role: "Frontend Engineer @ Nova",
  },
  {
    quote: "Posting and managing jobs is incredibly fast. Applicants view is super helpful.",
    name: "Rahul Verma",
    role: "Hiring Manager @ DataForge",
  },
  {
    quote: "Great selection of curated roles and a delightful experience end-to-end.",
    name: "Emma Lewis",
    role: "Product Designer @ FlowLabs",
  },
];

export default function Testimonial() {
  return (
    <section className="px-[8%] lg:px-[16%] py-14 space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Loved by candidates & teams</h2>
          <p className="text-white/70">Stories from people who used JobFinder</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((t, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition">
            <p className="text-white/90">“{t.quote}”</p>
            <div className="mt-4">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-white/70">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
