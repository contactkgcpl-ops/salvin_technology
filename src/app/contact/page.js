"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Cpu,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/salvinData";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    interest: "32 Industrial Audit Modules CRM",
    industry: "Food & Beverage",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col">
      {/* 1. HEADER SECTION — BLUE */}
      <section className="relative overflow-hidden bg-[#060A13] py-16 sm:py-20 text-white border-b border-slate-800">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-cyan-300">
            <Cpu className="h-3.5 w-3.5" />
            Business Enquiries
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s Connect.
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-300 leading-relaxed sm:text-lg">
            Ready to deploy the 32 Industrial Audit Modules, upgrade shop-floor PLC/HMI systems, integrate Industrial IoT, or plan an Automation 4.0 / 5.0 project? Connect with our engineering and software team.
          </p>
        </div>
      </section>

      {/* 2. CONTACT DETAILS & ENQUIRY FORM — WHITE */}
      <section className="bg-white py-16 sm:py-20 text-slate-900 bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Details */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="font-mono-tech text-xs font-bold uppercase tracking-widest text-blue-600">
                  Direct Channels
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                  Speak With Our Industrial Specialists
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Reach our software, hardware, and automation engineers directly for live product demonstrations, technical proposals, or plant audits.
                </p>
              </div>

              <div className="space-y-4 pt-1">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4.5 flex items-start gap-3.5 shadow-xs">
                  <Mail className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono-tech uppercase text-slate-500">
                      Email
                    </div>
                    <div className="text-sm font-semibold text-slate-950">
                      {COMPANY_INFO.email}
                    </div>
                    <div className="text-xs text-slate-600">
                      {COMPANY_INFO.salesEmail}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4.5 flex items-start gap-3.5 shadow-xs">
                  <Phone className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono-tech uppercase text-slate-500">
                      Phone
                    </div>
                    <div className="text-sm font-semibold text-slate-950">
                      {COMPANY_INFO.phone}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4.5 flex items-start gap-3.5 shadow-xs">
                  <MapPin className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono-tech uppercase text-slate-500">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-slate-950">
                      {COMPANY_INFO.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono-tech font-bold uppercase tracking-wider text-blue-700">
                  <Clock className="h-4 w-4" />
                  Response SLA
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  All technical and demo requests receive a specialist response within 1 business day, with optional on-site factory assessment scheduling.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xl shadow-slate-200/70">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                      <h2 className="font-display text-2xl font-bold text-slate-950">
                        Request a Demo / Get a Quote
                      </h2>
                      <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Direct Engineering Desk
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-950 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Company / Factory Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Organization name"
                          className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-950 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-950 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-950 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Area of Interest
                        </label>
                        <select
                          value={form.interest}
                          onChange={(e) => setForm({ ...form, interest: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none"
                        >
                          <option>32 Industrial Audit Modules CRM</option>
                          <option>Cost Control &amp; Analysis CRM</option>
                          <option>Industrial Hardware (PLC / HMI / Sensors / Panels)</option>
                          <option>Industrial IoT &amp; Machine Connectivity</option>
                          <option>Automation 4.0 / 5.0 &amp; Robotics</option>
                          <option>Engineering, Audit &amp; Consulting Services</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Industry Sector
                        </label>
                        <select
                          value={form.industry}
                          onChange={(e) => setForm({ ...form, industry: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none"
                        >
                          <option>Food &amp; Beverage</option>
                          <option>Pharmaceutical</option>
                          <option>Chemical</option>
                          <option>FMCG &amp; Packaging</option>
                          <option>Engineering</option>
                          <option>Energy &amp; Utilities</option>
                          <option>Other Manufacturing</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Project Details / Requirements
                      </label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Describe your plant size, target machines, audit modules, or automation goals..."
                        className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-950 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition cursor-pointer"
                    >
                      Submit Business Enquiry
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                ) : (
                  <div className="py-12 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-slate-950">
                      Thank You for Connecting
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                      We have received your enquiry regarding{" "}
                      <span className="text-blue-700 font-semibold">{form.interest}</span>. Our industrial solutions specialist will reach out to{" "}
                      <span className="text-slate-950 font-semibold">{form.email}</span> shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-lg border border-slate-300 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-900 hover:border-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ENGAGEMENT PROCESS & NEXT STEPS — BLUE */}
      <section className="border-t border-slate-800 bg-[#060A13] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-cyan-400">
                How We Engage
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                From First Call to Smart Factory Deployment
              </h2>
            </div>
            <Link
              href="/solutions#audit-modules"
              className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300"
            >
              Inspect 32 Audit Modules
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Plant Discovery & Audit",
                desc: "We review your production lines, costing gaps, PLC/HMI setup, and target KPIs.",
              },
              {
                step: "02",
                title: "Live Platform Demo & Proposal",
                desc: "Walk through relevant modules from our 32-module CRM along with hardware and IoT architecture.",
              },
              {
                step: "03",
                title: "Turnkey Commissioning & Support",
                desc: "End-to-end software rollout, panel/sensor installation, operator training, and lifecycle AMC.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-800 bg-[#0B1221] p-6"
              >
                <div className="font-mono-tech text-xs font-bold text-cyan-400">
                  STEP {item.step}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
