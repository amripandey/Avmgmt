"use client";

import { UserCheck, UserPlus, UserSearch, GraduationCap, Package } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import NavBar from "@/components/Navbar";

const navItems = [
  { name: "Home", href: "#" },
  { name: "About Us", href: "#" },
  { name: "Services", href: "#" },
  { name: "Blogs", href: "#" },
  { name: "Jobs", href: "#" },
  { name: "Gallery", href: "#" },
];

// --- Updated Home Component (with NavBar and Section IDs) ---
export default function Home() {

  return (
    <div className="min-h-screen w-full bg-[#191918] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#2A2A28] bg-[#191918]/80 backdrop-blur-md">
        <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between bg-[#222221] px-6 lg:px-8">
          <Link href="#hero">
            <Image
              src="https://www.avmgmt.com.np/logo-blue.png"
              alt="AppOS Logo"
              width={150}
              height={60}
              className="h-12 w-auto"
            />
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group relative text-lg text-zinc-300 transition-all hover:text-white"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <button className="rounded-lg bg-amber-500 px-6 py-2.5 font-semibold text-white shadow-md transition hover:bg-amber-600">
            Get Started
          </button>
        </nav>
      </header>

      {/* Hero Section with FADE BORDER */}
      <section className="relative isolate mx-auto max-w-7xl px-6 py-20 lg:px-8 fade-border">

        <div className="grid min-h-[85vh] grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Text Content */}
          <div className="flex flex-col gap-8">
            <h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Connecting You with the <span className="text-amber-500">RIGHT TALENT</span> Every Time
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed opacity-80">
              We are a manpower recruiting agency. Our expertise lies in connecting you with skilled talents worldwide.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="rounded-md bg-amber-500 px-8 py-4 font-semibold text-white transition hover:bg-amber-600">
                Schedule a Call
              </button>
              <button className="rounded-md border border-gray-700 px-8 py-4 font-semibold text-gray-300 transition hover:border-gray-600 hover:bg-gray-800 hover:text-white">
                Get More Info
              </button>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="flex items-center justify-center">
            <div className="h-96 w-full max-w-lg rounded-2xl bg-gray-800/40 backdrop-blur-sm flex items-center justify-center border border-gray-700/50">
              <p className="text-2xl text-gray-500">Hero Image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="border-y border-[#2A2A28]">
        <div
          className="mx-auto max-w-7xl px-6 pt-4 pb-8 text-center"
          style={{
            backgroundImage: 'radial-gradient(circle, #242422 1px, transparent 1px)',
            backgroundSize: '4px 4px',
          }}
        >
          <h2 className="text-4xl font-bold">What services do we provide?</h2>

          {/* ----- Marquee Section ----- */}
          <div className="overflow-hidden whitespace-nowrap py-12 relative">
            <div className="flex animate-marquee space-x-16">
              <span className="text-2xl font-semibold opacity-90">Permanent Staffing</span>
              <span className="text-2xl font-semibold opacity-90">Contract Staffing</span>
              <span className="text-2xl font-semibold opacity-90">Executive Search</span>
              <span className="text-2xl font-semibold opacity-90">Skill Development</span>
              <span className="text-2xl font-semibold opacity-90">Outsourcing</span>

              {/* duplicate for seamless loop */}
              <span className="text-2xl font-semibold opacity-90">Permanent Staffing</span>
              <span className="text-2xl font-semibold opacity-90">Contract Staffing</span>
              <span className="text-2xl font-semibold opacity-90">Executive Search</span>
              <span className="text-2xl font-semibold opacity-90">Skill Development</span>
              <span className="text-2xl font-semibold opacity-90">Outsourcing</span>
            </div>
          </div>
        </div>
      </section>

      {/*  */}
      <section className="relative isolate mx-auto max-w-7xl px-6 py-20 lg:px-8 fade-border text-white">
        <div className="grid min-h-[85vh] grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* <!-- LEFT CONTENT --> */}
          <div className="space-y-8">
            <p className="text-sm tracking-widest opacity-70">HOW IT WORKS</p>
            <h2 className="text-4xl font-bold leading-tight">
              Your Path to the Perfect Job
            </h2>
            <p className="text-lg opacity-80 max-w-xl">
              We connect you with the best opportunities tailored to your skills and aspirations.
            </p>

            {/* <!-- Step 1 --> */}
            <div className="pt-6">
              <h3 className="text-xl font-semibold">1. Submit Your Resume</h3>
              <p className="mt-2 opacity-80 max-w-lg">
                Start by submitting your resume and portfolio online. Share your qualifications and career goals with us.
              </p>
              <div className="my-8 border-b border-white/10"></div>
            </div>

            {/* <!-- Step 2 --> */}
            <div>
              <h3 className="text-xl font-semibold">2. Get Matched</h3>
              <p className="mt-2 opacity-80 max-w-lg">
                Our team reviews your profile and matches you with roles that align with your experience and aspirations.
              </p>
              <div className="my-8 border-b border-white/10"></div>
            </div>

            {/* <!-- Step 3 --> */}
            <div>
              <h3 className="text-xl font-semibold">3. Give an Interview</h3>
              <p className="mt-2 opacity-80 max-w-lg">
                Once matched, we prepare you for interviews with our clients, providing guidance and resources.
              </p>
              <div className="my-8 border-b border-white/10"></div>
            </div>

            {/* <!-- Step 4 --> */}
            <div>
              <h3 className="text-xl font-semibold">4. Get Hired</h3>
              <p className="mt-2 opacity-80 max-w-lg">
                After a successful interview, we assist you through negotiation and onboarding for a seamless transition.
              </p>
            </div>
          </div>

          {/* <!-- RIGHT IMAGE CARD --> */}
          <div className="flex justify-center">
            <div className="rounded-3xl border border-[#2A2A2A] p-3 bg-[#1A1A1A]">
              <img
                src="/your-image.jpg"
                alt="Job application process"
                className="rounded-2xl object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>


      {/*  */}
      <section className="border-y border-[#2A2A28]">
        <section className="relative isolate mx-auto max-w-7xl px-6 py-20 lg:px-8 fade-border text-white">
          <div className="grid min-h-[85vh] grid-cols-1 items-center gap-12 lg:grid-cols-2">

          </div>
        </section>
      </section>
    </div>
  );
}