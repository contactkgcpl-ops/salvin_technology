"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import { SERVICES_CATALOG } from "@/data/salvinData";
import { useQuoteModal } from "@/components/QuoteModalContext";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export default function ServicesPage() {
  const { openModal } = useQuoteModal();

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden bg-[#060A13] py-16 sm:py-20 text-white border-b border-slate-800">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-cyan-300">
            <Wrench className="h-3.5 w-3.5" />
            2. SERVICES – What We Do
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Engineering &amp; Implementation Services
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-300">
            End-to-end engineering, software customization, PLC/SCADA programming, industrial IoT integration, panel commissioning, retrofits, and lifecycle support—designed specifically around your factory&apos;s operational goals.
          </p>

          {/* Quick Jump Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES_CATALOG.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.id}`}
                className="rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400 hover:text-cyan-300 transition"
              >
                <span className="font-mono-tech text-cyan-400 mr-1.5">
                  {srv.code}.
                </span>
                {srv.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7 Service Divisions */}
      <section className="bg-slate-50 py-16 sm:py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES_CATALOG.map((srv, idx) => (
            <div
              key={srv.id}
              id={srv.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`relative min-h-[240px] lg:col-span-4 bg-slate-900 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={srv.image}
                    alt={srv.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-lg bg-slate-950/85 border border-cyan-400/40 px-3 py-1 font-mono-tech text-xs font-bold text-cyan-300">
                    SERVICE {srv.code}
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-slate-950">
                      {srv.code}. {srv.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-slate-600">
                      {srv.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {srv.items.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 rounded-lg border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800"
                        >
                          <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-mono-tech text-slate-500">
                      {srv.items.length} Specialized Capabilities
                    </span>
                    <button
                      onClick={() =>
                        openModal({
                          title: `Service Enquiry: ${srv.title}`,
                          interest: `${srv.code}. ${srv.title}`,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-600 transition cursor-pointer"
                    >
                      Book Engineering Consultation
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
