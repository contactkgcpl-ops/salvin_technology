"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Factory } from "lucide-react";
import { INDUSTRY_SOLUTIONS } from "@/data/salvinData";
import { useQuoteModal } from "@/components/QuoteModalContext";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export default function IndustriesPage() {
  const { openModal } = useQuoteModal();

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#F7F9FB] py-16 sm:py-20 text-[#133C55] border-b border-[#386FA4]/15">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Factory className="h-3.5 w-3.5" />
              Industry Solutions
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#133C55] sm:text-5xl">
              Technology for Every Manufacturing Sector.
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#133C55]/80">
              Sector-engineered combinations of our 32 Industrial Audit Modules, industrial hardware, IoT connectivity, and Automation 4.0 &amp; 5.0 architectures.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-2 shadow-xl shadow-[#133C55]/10">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl bg-[#133C55]">
                <Image
                  src="/images/vertical-iot-connectivity.jpg"
                  alt="Connected Industrial IoT Telemetry Across Manufacturing Sectors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FB] py-16 sm:py-20 text-[#133C55] bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_SOLUTIONS.map((ind) => (
            <div
              key={ind.code}
              className="flex flex-col justify-between rounded-2xl border border-[#386FA4]/20 bg-white p-7 shadow-sm hover:border-[#386FA4]/60 hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold text-[#386FA4] bg-[#EAF4FF] px-2.5 py-1 rounded">
                    {ind.code}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#133C55]">
                  {ind.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#133C55]/75">
                  {ind.focus}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {ind.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm font-medium text-[#133C55]/90">
                      <CheckCircle2 className="h-4 w-4 text-[#386FA4] shrink-0" />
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
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#386FA4] hover:text-[#133C55] cursor-pointer"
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
