"use client";

import { UserCheck, UserPlus, UserSearch, GraduationCap, Package } from "lucide-react";
import { useState, useEffect, useRef, RefObject } from "react";
import Link from "next/link";
import Image from "next/image";

import NavBar from "@/components/Navbar";

import ApplyForJobForm from "./forms/CandidateForm";
import RequestWorkerForm from "./forms/EmployerForm";

import { useHaloCursor } from "./hooks/useHaloCursor";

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
  const [activeForm, setActiveForm] = useState<"job" | "worker">("job");

  const mouseRef = useRef<HTMLDivElement>(null);

  useHaloCursor(mouseRef);


  return (
    <div className="min-h-screen w-full bg-[#191918] text-white">
      <div
        ref={mouseRef}
        className="halo-cursor fixed left-0 top-0 pointer-events-none z-9999"
      />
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


          <button className="shine-button rounded-lg bg-amber-500 px-6 py-2.5 font-semibold text-white shadow-md transition hover:bg-amber-600">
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
          <div className="flex  items-center justify-center">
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

      <section className="border-y border-[#2A2A28] text-white">
        <div className="relative isolate fade-border mx-auto max-w-7xl px-6 py-20 lg:px-8">
          {/* CHANGED: items-center to items-start */}
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">

            {/* LEFT CONTENT */}
            <div className="flex flex-col gap-12">
              {/* FIRST DIV: The Text Content */}
              <div>
                <p className="mb-4 text-sm tracking-widest text-gray-400">
                  LEARN MORE
                </p>

                <h2 className="text-4xl font-semibold leading-tight">
                  Your Career Information Package
                </h2>

                <p className="mt-6 max-w-md text-gray-400">
                  Request curated job insights, open roles, and hiring updates
                  free of charge and without obligation.
                </p>
              </div>

              {/* SECOND DIV: The Buttons (Centered horizontally) */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 py-2">
                <button
                  onClick={() => setActiveForm("job")}
                  className={`group relative flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold transition-all duration-300 active:scale-95 shadow-sm
              ${activeForm === "job"
                      ? "bg-orange-500 text-white shadow-orange-200 hover:bg-orange-600"
                      : "bg-white text-gray-700 border border-gray-100 hover:border-orange-200 hover:shadow-gray-100"
                    }`}
                >
                  <span>Apply for Job</span>
                  <svg className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${activeForm === 'job' ? 'text-white' : 'text-orange-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </button>

                <button
                  onClick={() => setActiveForm("worker")}
                  className={`group relative flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold transition-all duration-300 active:scale-95 shadow-sm
              ${activeForm === "worker"
                      ? "bg-orange-500 text-white shadow-orange-200 hover:bg-orange-600"
                      : "bg-white text-gray-700 border border-gray-100 hover:border-orange-200 hover:shadow-gray-100"
                    }`}
                >
                  <span>Request Worker</span>
                  <svg className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${activeForm === 'worker' ? 'text-white' : 'text-orange-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </button>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 backdrop-blur">
              {activeForm === 'job' ? <ApplyForJobForm /> : <RequestWorkerForm />}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#2A2A28] text-white">
        <div className="relative isolate mx-auto max-w-7xl px-6 py-20 lg:px-8 fade-border">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">

            {/* LEFT CONTENT: Contact Info or Heading */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-orange-500 uppercase mb-4">
                  Find Us
                </p>
                <h2 className="text-4xl font-semibold leading-tight mb-6">
                  Visit Our Office
                </h2>
                <p className="text-gray-400 max-w-md text-lg">
                  We're located in the heart of the tech district. Stop by for a coffee and a chat about your next career move.
                </p>
              </div>

              <div className="space-y-4 text-gray-300">
                <div className="flex items-center gap-4">
                  <div className="bg-[#2A2A28] p-3 rounded-full text-orange-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <span>Bishnu Galli Dhumbarahi Height, Kathmandu, Nepal.</span>
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT: The Map */}
            <div className="relative w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden border border-[#2A2A28] shadow-2xl">
              <iframe
                src="https://www.google.com/maps?q=Applied+Value+Management+Dhumbarahi+Height+Kathmandu&output=embed"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Subtle overlay to make the map feel more integrated */}
              <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl"></div>
            </div>

          </div>
        </div>
      </section>

      <footer className="border-y border-[#2A2A28] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row gap-16 relative isolate fade-border">

          <div className="flex w-full max-w-7xl justify-between items-center mx-auto gap-10">
            {/* LEFT: Brand */}
            <div className="w-full max-w-sm shrink-0">
              <Link href="#hero">
                <Image
                  src="https://www.avmgmt.com.np/logo-blue.png"
                  alt="AppOS Logo"
                  width={150}
                  height={60}
                  className="h-12 w-auto mb-2"
                />
              </Link>

              <p className="text-neutral-400 mb-6">
                Connecting Talent
              </p>

              <div className="flex gap-3">
                <a className="w-9 h-9 flex items-center justify-center rounded-md border border-neutral-700">
                  IG
                </a>
                <a className="w-9 h-9 flex items-center justify-center rounded-md border border-neutral-700">
                  IN
                </a>
              </div>
            </div>

            {/* RIGHT: Links (left-aligned & tighter) */}
            <div className="grid grid-cols-3 gap-x-28 gap-y-6">
              <div>
                <h4 className="text-sm text-neutral-400 mb-3">Solutions</h4>
                <ul className="space-y-1.5">
                  <li><a className="hover:text-orange-500">Permanent Staffing</a></li>
                  <li><a className="hover:text-orange-500">Contract Staffing</a></li>
                  <li><a className="hover:text-orange-500">Executive Search</a></li>
                  <li><a className="hover:text-orange-500">Skill Development</a></li>
                  <li><a className="hover:text-orange-500">Outsourcing</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm text-neutral-400 mb-3">Resources</h4>
                <ul className="space-y-1.5">
                  <li><a className="hover:text-orange-500">Blog</a></li>
                  <li><a className="hover:text-orange-500">About Us</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm text-neutral-400 mb-3">Help</h4>
                <ul className="space-y-1.5">
                  <li><a className="hover:text-orange-500">For Employees</a></li>
                  <li><a className="hover:text-orange-500">For Companies</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-neutral-400">
            <span>© 2025 Applied Value Management</span>

            <div className="flex gap-6">
              <a href="#" className="hover:text-orange-500">Legal Disclosure</a>
              <a href="#" className="hover:text-orange-500">Privacy Policy</a>
              <a href="#" className="hover:text-orange-500">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
