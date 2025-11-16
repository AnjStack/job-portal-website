"use client";

import Image from "next/image";
import Link from "next/link";
import hand from "@/public/hand.svg";
import { useState } from "react";

export default function Hero() {
  const [selected, setSelected] = useState("Select a Role");
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    "Software Engineer",
    "Data Scientist",
    "Project Manager",
    "Web Developer",
    "Human Resources",
    "Sales Management",
    "Content Writer",
    "Financial Analyst",
    "Marketing Specialist",
  ];

  return (
    <>
      <section className="px-[6%] md:px-[10%] lg:px-[16%] py-10 hero overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-16">

          {/* ---------- Left Section ---------- */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start items-center gap-2">
              <Image src={hand} alt="hand" className="w-5 h-5" />
              <h2 className="Unbounded text-[var(--prim-color)] text-lg md:text-xl">
                Hey there! We are Nubi
              </h2>
            </div>

            <h1 className="Unbounded my-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Effective and Affordable Job Solutions
            </h1>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Discover thousands of curated job opportunities tailored to your skills and goals.
              Whether you're just starting out or looking for your next big move, our platform
              connects you with top employers and simplifies the hiring process—so you can focus on what matters most: your future.
            </p>

            {/* Dropdown & Search */}
            <div className="flex flex-col sm:flex-row items-center gap-4 my-8 w-full">
              <div className="relative w-full sm:w-[45%]">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="w-full bg-white cursor-pointer border border-gray-400 rounded-md px-4 py-2 flex justify-between items-center text-gray-700 hover:border-[var(--prim-color)] transition"
                >
                  <span>{selected}</span>
                  <i
                    className={`bi bi-caret-down-fill text-gray-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  ></i>
                </button>

                {isOpen && (
                  <ul className="absolute z-10 mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto dropdown-scrollbar">
                    {roles.map((role, index) => (
                      <li
                        key={index}
                        onClick={() => {
                          setSelected(role);
                          setIsOpen(false);
                        }}
                        className="px-4 py-2 hover:bg-[var(--prim-color)] hover:text-white cursor-pointer text-gray-700"
                      >
                        {role}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex w-full sm:w-[55%] items-center gap-3">
                <input
                  type="text"
                  placeholder="Search"
                  className="border border-gray-400 px-4 py-2 rounded-md w-full text-gray-800"
                />
                <Link href="/jobs">
                  <button className="bg-[var(--prim-color)] text-white rounded-md font-bold px-5 py-2 hover:bg-white hover:text-black transition-all duration-300">
                    Search
                  </button>
                </Link>
              </div>
            </div>

            <p className="text-gray-400 text-sm sm:text-base">
              <span className="text-gray-300 font-semibold">Popular Searches: </span>
              Designer, Developer, Web, IOS, PHP, Senior, Engineer
            </p>
          </div>

          {/* ---------- Right Section (Hero Image & Cards) ---------- */}
          <div className="w-full lg:w-1/2 relative flex justify-center items-center mt-8 lg:mt-0">
            
            {/* Hero Image */}
            <div className="hero-image w-[85%] sm:w-[75%] md:w-[70%] h-[180px] sm:h-[240px] md:h-[320px] lg:h-[400px] bg-cover bg-center rounded-2xl shadow-lg relative transition-all duration-500"></div>

            {/* LEFT SIDE CARDS */}
            <div className="job-offer-span1 absolute top-[25%] -left-4 sm:-left-6 md:-left-8 bg-white text-black px-3 py-2 sm:px-4 sm:py-3 rounded-2xl shadow-md z-10 text-center w-[110px] sm:w-[130px] md:w-[150px]">
              <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-[var(--prim-color)]">
                <span className="text-2xl sm:text-3xl md:text-4xl Merienda pr-1">25</span> Jobs
              </h2>
              <p className="text-gray-800 text-[10px] sm:text-sm md:text-base">Software Engineer</p>
            </div>

            <div className="job-offer-span2 absolute bottom-[10%] -left-4 sm:-left-6 md:-left-8 bg-white text-black px-3 py-2 sm:px-4 sm:py-3 rounded-2xl shadow-md z-10 text-center w-[110px] sm:w-[130px] md:w-[150px]">
              <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-[var(--prim-color)]">
                <span className="text-2xl sm:text-3xl md:text-4xl Merienda pr-1">25</span> Jobs
              </h2>
              <p className="text-gray-800 text-[10px] sm:text-sm md:text-base">Data Scientist</p>
            </div>

            {/* RIGHT SIDE CARDS */}
            <div className="job-offer-span3 absolute top-[25%] -right-4 sm:-right-6 md:-right-8 bg-white text-black px-3 py-2 sm:px-4 sm:py-3 rounded-2xl shadow-md z-10 text-center w-[110px] sm:w-[130px] md:w-[150px]">
              <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-[var(--prim-color)]">
                <span className="text-2xl sm:text-3xl md:text-4xl Merienda pr-1">25</span> Jobs
              </h2>
              <p className="text-gray-800 text-[10px] sm:text-sm md:text-base">Web Developer</p>
            </div>

            <div className="job-offer-span4 absolute bottom-[10%] -right-4 sm:-right-6 md:-right-8 bg-white text-black px-3 py-2 sm:px-4 sm:py-3 rounded-2xl shadow-md z-10 text-center w-[110px] sm:w-[130px] md:w-[150px]">
              <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-[var(--prim-color)]">
                <span className="text-2xl sm:text-3xl md:text-4xl Merienda pr-1">25</span> Jobs
              </h2>
              <p className="text-gray-800 text-[10px] sm:text-sm md:text-base">Graphic Designer</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
