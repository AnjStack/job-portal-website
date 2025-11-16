"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type NavLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Jobs", href: "/jobs" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Admin", href: "/admin" },
];

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isFixed, setIsFixed] = useState(false);

  const toggleDropdown = (label: string) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`w-full bg-white z-[99999] shadow-sm transition-all py-4 lg:py-4 duration-500 ${
        isFixed ? "fixed top-0 left-0 z-50 fixed-nav" : ""
      }`}
    >
      <div className="flex items-center justify-between px-[8%] lg:px-[16%] pb-2 lg:pb-0 text-gray-700">
        <Link href="/" className="text-4xl font-bold Merienda text-black">
          Job<span className="text-[var(--prim-color)]">Finder</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex space-x-6 menu-link relative">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label} className="relative group z-[99999]">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-lg font-semibold"
                >
                  {link.label} <i className="ri-arrow-down-s-line"></i>
                </Link>
                <div className="absolute top-full left-0 opacity-0 scale-95 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 bg-white shadow-xl border border-gray-100 rounded-lg min-w-[150px]">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block font-semibold px-3 py-2 rounded-md hover:bg-[var(--prim-color)] hover:text-white transition-all"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-lg font-semibold hover:text-[var(--prim-color)]"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Desktop Signup Button */}
        <button className="nav-button items-center cursor-pointer bg-[var(--prim-color)] text-white rounded-full font-bold px-5 py-2 hover:bg-black transition-all duration-300 hidden lg:flex">
          <Link href="/admin/login">SignIn</Link>
        </button>

        {/* Mobile Menu Toggle Button */}
        <div className="lg:hidden flex items-center justify-between gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-2xl focus:outline-none"
          >
            <i className="ri-menu-line"></i>
          </button>
        </div>
      </div>

      {/* ✅ Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t border-gray-200 shadow-md overflow-y-auto transition-all duration-500 ${
          mobileMenuOpen
            ? "max-h-[90vh] opacity-100 py-4"
            : "max-h-0 opacity-0 py-0"
        }`}
      >
        <nav className="flex flex-col px-[8%] space-y-2">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="flex flex-col border border-gray-300 rounded-md text-black"
              >
                <button
                  className="flex justify-between items-center w-full px-3 py-2 font-medium rounded-md hover:bg-gray-100"
                  onClick={() => toggleDropdown(link.label)}
                >
                  {link.label}
                  <i
                    className={`ri-arrow-down-s-line transition-transform ${
                      activeDropdown === link.label ? "rotate-180" : "rotate-0"
                    }`}
                  ></i>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeDropdown === link.label
                      ? "max-h-10 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-2 text-base font-semibold hover:text-[var(--prim-color)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="block font-medium px- 2 py-2 text-lg rounded-md text-black border-s border-gray-300 hover:text-[var(--prim-color)]"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
