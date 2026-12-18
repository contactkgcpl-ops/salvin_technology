"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Factory } from "lucide-react";
import { INDUSTRY_SOLUTIONS } from "@/data/salvinData";
import { useQuoteModal } from "@/components/QuoteModalContext";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export default function IndustriesPage() {
  const { openModal } = useQuoteModal();

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-[#060A13] py-16 sm:py-20 text-white border-b border-slate-800">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-cyan-300">
            <Factory className="h-3.5 w-3.5" />
            Industry Solutions
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Technology for Every Manufacturing Sector.
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-300">
            Sector-engineered combinations of our 32 Industrial Audit Modules, industrial hardware, IoT connectivity, and Automation 4.0 &amp; 5.0 architectures.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_SOLUTIONS.map((ind) => (
            <div
              key={ind.code}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm hover:border-blue-500/50 transition"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                    {ind.code}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-slate-950">
                  {ind.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {ind.focus}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {ind.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm font-medium text-slate-800">
                      <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: `${ind.name} Solutions Enquiry`,
                    interest: `${ind.name} — Industrial Technology & Audit`,
                  })
                }
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-cyan-700 cursor-pointer"
              >
                Request Sector Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
