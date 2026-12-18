"use client";

import React, { useState } from "react";
import Image from "next/image";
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
import { COMPANY_INFO, buildEnquiryWhatsAppUrl } from "@/data/salvinData";
import LinkedInIcon from "@/components/LinkedInIcon";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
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
    const url = buildEnquiryWhatsAppUrl({
      source: "Contact Page Business Enquiry",
      name: form.name,
      company: form.company,
      email: form.email,
      phone: form.phone,
      interest: form.interest,
      industry: form.industry,
      notes: form.message,
    });
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-col">
      {/* 1. HEADER SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#F7F9FB] py-16 sm:py-20 text-[#133C55] border-b border-[#386FA4]/15">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Cpu className="h-3.5 w-3.5" />
              Business Enquiries
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#133C55] sm:text-5xl">
              Let&apos;s Connect.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#133C55]/80 leading-relaxed sm:text-lg">
              Ready to deploy the 32 Industrial Audit Modules, upgrade shop-floor PLC/HMI systems, integrate Industrial IoT, or plan an Automation 4.0 / 5.0 project? Connect with our engineering and software team.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-2 shadow-xl shadow-[#133C55]/10">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl bg-[#133C55]">
                <Image
                  src="/images/cta-predictive-ai.jpg"
                  alt="Salvin Industrial Intelligence Consultation and Smart Factory Analytics"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTACT DETAILS & ENQUIRY FORM */}
      <section className="bg-[#F7F9FB] py-16 sm:py-20 text-[#133C55] bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Details */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="space-y-5">
                <div>
                  <div className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#386FA4]">
                    Direct Channels
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#133C55] sm:text-3xl">
                    Speak With Our Industrial Specialists
                  </h2>
                  <p className="mt-2 text-sm text-[#133C55]/75 leading-relaxed">
                    Reach our software, hardware, and automation engineers directly for live product demonstrations, technical proposals, or plant audits.
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="group rounded-2xl border border-[#386FA4]/20 bg-white p-4 flex items-start gap-3.5 shadow-xs hover:border-[#386FA4] hover:bg-[#EAF4FF]/40 transition"
                  >
                    <Mail className="h-5 w-5 text-[#386FA4] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-mono-tech uppercase text-[#133C55]/60">
                        Email
                      </div>
                      <div className="text-sm font-semibold text-[#133C55] group-hover:text-[#386FA4] transition-colors">
                        {COMPANY_INFO.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={COMPANY_INFO.telHref}
                    className="group rounded-2xl border border-[#386FA4]/20 bg-white p-4 flex items-start gap-3.5 shadow-xs hover:border-[#386FA4] hover:bg-[#EAF4FF]/40 transition"
                  >
                    <Phone className="h-5 w-5 text-[#386FA4] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-mono-tech uppercase text-[#133C55]/60">
                        Phone
                      </div>
                      <div className="text-sm font-semibold text-[#133C55] group-hover:text-[#386FA4] transition-colors">
                        {COMPANY_INFO.phone}
                      </div>
                    </div>
                  </a>

                  <a
                    href={COMPANY_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-[#386FA4]/20 bg-white p-4 flex items-start gap-3.5 shadow-xs hover:border-[#386FA4] hover:bg-[#EAF4FF]/40 transition"
                  >
                    <MapPin className="h-5 w-5 text-[#386FA4] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-mono-tech uppercase text-[#133C55]/60">
                        Office Address (Open in Maps)
                      </div>
                      <div className="text-sm font-semibold text-[#133C55] group-hover:text-[#386FA4] transition-colors">
                        {COMPANY_INFO.location}
                      </div>
                    </div>
                  </a>

                  <a
                    href={COMPANY_INFO.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-[#386FA4]/20 bg-white p-4 flex items-start gap-3.5 shadow-xs hover:border-[#386FA4] hover:bg-[#EAF4FF]/40 transition"
                  >
                    <LinkedInIcon className="h-5 w-5 text-[#386FA4] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-mono-tech uppercase text-[#133C55]/60">
                        LinkedIn
                      </div>
                      <div className="text-sm font-semibold text-[#133C55] group-hover:text-[#386FA4] transition-colors">
                        {COMPANY_INFO.linkedinDisplay}
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#59A5D8]/45 bg-[#EAF4FF] p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono-tech font-bold uppercase tracking-wider text-[#386FA4]">
                  <Clock className="h-4 w-4" />
                  Response SLA
                </div>
                <p className="text-xs sm:text-sm text-[#133C55]/85 leading-relaxed">
                  All technical and demo requests receive a specialist response within 1 business day, with optional on-site factory assessment scheduling.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 flex">
              <div className="flex w-full flex-col rounded-2xl border border-[#386FA4]/20 bg-white p-6 sm:p-8 lg:p-10 shadow-xl shadow-[#133C55]/8">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between gap-5">
                    <div className="flex items-center justify-between gap-2 border-b border-[#EAF4FF] pb-4">
                      <h2 className="font-display text-2xl font-bold text-[#133C55]">
                        Request a Demo / Get a Quote
                      </h2>
                      <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Direct Engineering Desk
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Company / Factory Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Organization name"
                          className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Work Email *
                        </label>
                        <div className="relative">
                          <input
                            required
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@company.com"
                            className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Area of Interest
                        </label>
                        <select
                          value={form.interest}
                          onChange={(e) => setForm({ ...form, interest: e.target.value })}
                          className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] focus:border-[#386FA4] focus:bg-white focus:outline-none"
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
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Industry Sector
                        </label>
                        <select
                          value={form.industry}
                          onChange={(e) => setForm({ ...form, industry: e.target.value })}
                          className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] focus:border-[#386FA4] focus:bg-white focus:outline-none"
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

                    <div className="flex flex-1 flex-col">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                        Project Details / Requirements
                      </label>
                      <textarea
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Describe your plant size, target machines, audit modules, or automation goals..."
                        className="w-full flex-1 min-h-[130px] rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <button
                        type="submit"
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#133C55] to-[#386FA4] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#133C55]/20 hover:from-[#386FA4] hover:to-[#386FA4] transition cursor-pointer"
                      >
                        Send Enquiry
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#133C55]">
                      Thank You for Connecting
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[#133C55]/75">
                      Your enquiry regarding{" "}
                      <span className="text-[#386FA4] font-semibold">{form.interest}</span> has been prepared. Our industrial solutions specialist will connect with you shortly.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#133C55] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#386FA4] transition"
                        >
                          Open Message
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <button
                        onClick={() => setSubmitted(false)}
                        className="rounded-lg border border-[#386FA4]/35 bg-[#F7F9FB] px-5 py-2.5 text-xs font-semibold text-[#133C55] hover:border-[#386FA4] hover:bg-[#EAF4FF] cursor-pointer"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ENGAGEMENT PROCESS & NEXT STEPS */}
      <section className="border-t border-[#386FA4]/15 bg-white py-16 sm:py-20 text-[#133C55]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#386FA4]">
                How We Engage
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#133C55] sm:text-3xl">
                From First Call to Smart Factory Deployment
              </h2>
            </div>
            <Link
              href="/solutions#audit-modules"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#386FA4] hover:text-[#133C55]"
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
                className="rounded-2xl border border-[#386FA4]/20 bg-[#F7F9FB] p-6"
              >
                <div className="font-mono-tech text-xs font-bold text-[#386FA4]">
                  STEP {item.step}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#133C55]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#133C55]/75">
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
