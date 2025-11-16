import Image from "next/image";

const logos = [
  "/partner-1.svg",
  "/partner-2.svg",
  "/partner-3.svg",
  "/partner-4.svg",
  "/partner-5.svg",
  "/partner-6.svg",
  "/partner-7.svg",
  "/partner-8.svg",
  "/partner-9.svg",
  "/partner-10.svg",
];

export default function Partners() {
  return (
    <section className="px-[8%] lg:px-[16%] py-12 space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Trusted by teams</h2>
          <p className="text-white/70">Companies hiring with us</p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center">
        {logos.map((src, i) => (
          <div key={i} className="group rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition flex items-center justify-center">
            <Image src={src} alt="Partner logo" width={120} height={40} className="opacity-80 group-hover:opacity-100 transition" />
          </div>
        ))}
      </div>
    </section>
  );
}
