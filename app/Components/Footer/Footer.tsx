"use client";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 py-10 text-white/70 px-[8%] lg:px-[16%]">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">© {new Date().getFullYear()} JobFinder. All rights reserved.</p>
        <div className="flex gap-5 text-xl">
          <a href="#" aria-label="Twitter" className="hover:text-white"><i className="ri-twitter-x-line"/></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-white"><i className="ri-linkedin-fill"/></a>
          <a href="#" aria-label="GitHub" className="hover:text-white"><i className="ri-github-fill"/></a>
        </div>
      </div>
    </footer>
  );
}
