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
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#F7F9FB] py-16 sm:py-20 text-[#133C55] border-b border-[#386FA4]/15">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
                <Wrench className="h-3.5 w-3.5" />
                2. SERVICES – What We Do
              </div>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#133C55] sm:text-5xl">
                Engineering &amp; Implementation Services
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#133C55]/80">
                End-to-end engineering, software customization, PLC/SCADA programming, industrial IoT integration, panel commissioning, retrofits, and lifecycle support—designed specifically around your factory&apos;s operational goals.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-2 shadow-xl shadow-[#133C55]/10">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl bg-[#133C55]">
                  <Image
                    src="/images/control-panel-engineering.jpg"
                    alt="Salvin Electrical Control Panel and PLC Engineering Services"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Jump Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES_CATALOG.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.id}`}
                className="rounded-lg border border-[#386FA4]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#133C55] shadow-xs hover:border-[#386FA4] hover:bg-[#EAF4FF] transition"
              >
                <span className="font-mono-tech text-[#386FA4] mr-1.5">
                  {srv.code}.
                </span>
                {srv.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7 Service Divisions */}
      <section className="bg-[#F7F9FB] py-16 sm:py-20 text-[#133C55] bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES_CATALOG.map((srv, idx) => (
            <div
              key={srv.id}
              id={srv.id}
              className="overflow-hidden rounded-2xl border border-[#386FA4]/20 bg-white shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`relative min-h-[240px] lg:col-span-4 bg-[#133C55] ${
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#133C55]/95 via-[#133C55]/25 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-lg bg-[#133C55]/90 border border-[#59A5D8]/50 px-3 py-1 font-mono-tech text-xs font-bold text-[#EAF4FF]">
                    SERVICE {srv.code}
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#133C55]">
                      {srv.code}. {srv.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-[#133C55]/75">
                      {srv.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {srv.items.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 rounded-lg border border-[#386FA4]/15 bg-[#F7F9FB] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#133C55]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#386FA4] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#EAF4FF] flex items-center justify-between">
                    <span className="text-xs font-mono-tech text-[#133C55]/65">
                      {srv.items.length} Specialized Capabilities
                    </span>
                    <button
                      onClick={() =>
                        openModal({
                          title: `Service Enquiry: ${srv.title}`,
                          interest: `${srv.code}. ${srv.title}`,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-[#133C55] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#386FA4] transition cursor-pointer"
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
