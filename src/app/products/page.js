"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Cpu,
  Factory,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  PRODUCT_DIVISIONS,
  PRODUCTS_CATALOG,
} from "@/data/salvinData";
import { useQuoteModal } from "@/components/QuoteModalContext";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export default function ProductsPage() {
  const [hwFilter, setHwFilter] = useState("All");
  const { openModal } = useQuoteModal();

  const hardwareItems = PRODUCTS_CATALOG.hardware.items.filter((item) => {
    if (hwFilter === "All") return true;
    return item.origin === hwFilter;
  });

  return (
    <div className="flex flex-col">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#F7F9FB] py-16 sm:py-20 text-[#133C55] border-b border-[#386FA4]/15">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
                <Cpu className="h-3.5 w-3.5" />
                1. PRODUCTS – What We Offer
              </div>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#133C55] sm:text-5xl">
                Technology Products &amp; Solutions
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#133C55]/80">
                Structured across four specialized divisions—uniting Salvin&apos;s proprietary software platforms, Salvin-manufactured electronic hardware, authorized global OEM components, and turnkey automation systems.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-2 shadow-xl shadow-[#133C55]/10">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl bg-[#133C55]">
                  <Image
                    src="/images/vertical-hardware-plc.jpg"
                    alt="Salvin Industrial Hardware, PLC, HMI and Software Products"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4 Divisions Bar */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_DIVISIONS.map((div) => (
              <Link
                key={div.number}
                href={div.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#386FA4]/20 bg-white p-5 shadow-sm hover:border-[#386FA4] hover:bg-[#EAF4FF]/40 hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-[#386FA4]">
                      DIVISION {div.number}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#386FA4]/60 group-hover:text-[#133C55] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div className="mt-2 font-display text-sm font-bold text-[#133C55]">
                    {div.title}
                  </div>
                  <div className="mt-1 text-xs text-[#133C55]/70">{div.subtitle}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* A. Industrial Software Products */}
      <section
        id="software"
        className="scroll-mt-20 bg-[#F7F9FB] py-16 sm:py-20 text-[#133C55] bg-tech-grid-light"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Aligned Top Banner */}
          <div className="grid grid-cols-1 gap-8 border-b border-[#386FA4]/20 pb-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#386FA4]">
                <Layers className="h-3.5 w-3.5" />
                {PRODUCTS_CATALOG.software.division}
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl">
                {PRODUCTS_CATALOG.software.label}
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#133C55]/75">
                Purpose-built industrial intelligence, CRM, cost control, and MIS platforms engineered around manufacturing KPIs. Platforms under active R&amp;D are clearly marked as Coming Soon.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-mono-tech">
                <span className="rounded-lg border border-[#386FA4]/25 bg-white px-3 py-1.5 font-semibold text-[#133C55]">
                  {PRODUCTS_CATALOG.software.items.length} Software Platforms
                </span>
                <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-700">
                  Ready for Deployment &amp; Roadmap
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-56 sm:h-60 w-full overflow-hidden rounded-2xl border border-[#386FA4]/25 shadow-lg shadow-[#133C55]/10">
                <Image
                  src={PRODUCTS_CATALOG.software.image}
                  alt="Salvin Industrial Software Dashboard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-Width Aligned 3-Column Card Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS_CATALOG.software.items.map((item) => (
              <div
                key={item.name}
                className="group flex flex-col justify-between rounded-2xl border border-[#386FA4]/20 bg-white p-5 sm:p-6 shadow-sm hover:border-[#386FA4]/60 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#59A5D8]/35 bg-[#EAF4FF] px-2.5 py-0.5 text-[11px] font-mono-tech font-medium text-[#133C55]">
                      {item.tag}
                    </span>
                    {item.status === "Coming Soon" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                        <Clock className="h-3 w-3" />
                        Coming Soon
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                        <ShieldCheck className="h-3 w-3" />
                        Available
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-bold text-[#133C55]">
                    {item.name}
                  </h3>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#EAF4FF]">
                  <button
                    onClick={() =>
                      openModal({
                        title:
                          item.status === "Coming Soon"
                            ? `Early Access Enquiry: ${item.name}`
                            : `Product Demo: ${item.name}`,
                        interest: item.name,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#386FA4] hover:text-[#133C55] cursor-pointer"
                  >
                    {item.status === "Coming Soon" ? "Request Early Access" : "Request Demo"}
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. Industrial Hardware Products */}
      <section
        id="hardware"
        className="scroll-mt-20 border-y border-[#386FA4]/15 bg-white py-16 sm:py-20 text-[#133C55] bg-tech-grid-light"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Aligned Top Banner */}
          <div className="grid grid-cols-1 gap-8 border-b border-[#386FA4]/20 pb-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#386FA4]">
                <Cpu className="h-3.5 w-3.5" />
                {PRODUCTS_CATALOG.hardware.division}
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl">
                {PRODUCTS_CATALOG.hardware.label}
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#133C55]/75">
                Clear supply transparency: hardware engineered and manufactured under the{" "}
                <strong className="text-[#133C55]">Salvin Brand (Manufacturer Product)</strong> alongside partner OEM PLCs, HMIs, and sensors (
                <strong className="text-[#386FA4]">Authorized / Distribution Product</strong>).
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["All", "Manufacturer Product", "Authorized / Distribution"].map(
                  (tab) => (
                    <button
                      key={tab}
                      onClick={() => setHwFilter(tab)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                        hwFilter === tab
                          ? "bg-[#133C55] text-white shadow-md shadow-[#133C55]/20"
                          : "border border-[#386FA4]/25 bg-[#F7F9FB] text-[#133C55] hover:border-[#386FA4] hover:bg-[#EAF4FF]"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="relative h-52 sm:h-56 overflow-hidden rounded-2xl border border-[#386FA4]/25 shadow-lg shadow-[#133C55]/10">
                <Image
                  src={PRODUCTS_CATALOG.hardware.image}
                  alt="Industrial PLC, HMI and IoT Hardware"
                  fill
                  sizes="(max-width: 1024px) 50vw, 21vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-52 sm:h-56 overflow-hidden rounded-2xl border border-[#386FA4]/25 shadow-lg shadow-[#133C55]/10">
                <Image
                  src="/images/control-panel-engineering.jpg"
                  alt="Industrial Automation Control Panels"
                  fill
                  sizes="(max-width: 1024px) 50vw, 21vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-Width Aligned 3-Column Hardware Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hardwareItems.map((item) => (
              <div
                key={item.name}
                className="group flex flex-col justify-between rounded-2xl border border-[#386FA4]/20 bg-[#F7F9FB] p-5 sm:p-6 shadow-sm hover:border-[#386FA4]/60 hover:bg-white hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        item.origin === "Manufacturer Product"
                          ? "bg-[#EAF4FF] border border-[#59A5D8]/50 text-[#133C55]"
                          : "bg-white border border-[#386FA4]/35 text-[#386FA4]"
                      }`}
                    >
                      {item.origin === "Manufacturer Product" ? (
                        <Factory className="h-3 w-3 text-[#386FA4]" />
                      ) : (
                        <BadgeCheck className="h-3 w-3 text-[#386FA4]" />
                      )}
                      {item.origin}
                    </span>
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-bold text-[#133C55]">
                    {item.name}
                  </h3>
                  <div className="mt-1.5 text-xs text-[#133C55]/70">{item.tag}</div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#EAF4FF]">
                  <button
                    onClick={() =>
                      openModal({
                        title: `Hardware Quote: ${item.name}`,
                        interest: `${item.name} (${item.origin})`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#386FA4] hover:text-[#133C55] cursor-pointer"
                  >
                    Request Hardware Quote
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Industrial Automation Products */}
      <section
        id="automation"
        className="scroll-mt-20 bg-[#F7F9FB] py-16 sm:py-20 text-[#133C55] bg-tech-grid-light"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Aligned Top Banner */}
          <div className="grid grid-cols-1 gap-8 border-b border-[#386FA4]/20 pb-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-white px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#386FA4]">
                <Factory className="h-3.5 w-3.5" />
                {PRODUCTS_CATALOG.automation.division}
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl">
                {PRODUCTS_CATALOG.automation.label}
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#133C55]/75">
                Turnkey machine automation, robotic workcells, packaging systems, vision inspection, and smart factory monitoring units built for modern production floors.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-mono-tech">
                <span className="rounded-lg border border-[#386FA4]/25 bg-white px-3 py-1.5 font-semibold text-[#133C55]">
                  {PRODUCTS_CATALOG.automation.items.length} Automation Systems
                </span>
                <span className="rounded-lg border border-[#59A5D8]/45 bg-[#EAF4FF] px-3 py-1.5 font-semibold text-[#386FA4]">
                  Turnkey Engineering &amp; Integration
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-56 sm:h-60 w-full overflow-hidden rounded-2xl border border-[#386FA4]/25 shadow-lg shadow-[#133C55]/10">
                <Image
                  src={PRODUCTS_CATALOG.automation.image}
                  alt="Salvin Industrial Automation Products"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-Width Aligned 3-Column Automation Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS_CATALOG.automation.items.map((item) => (
              <div
                key={item.name}
                className="group flex flex-col justify-between rounded-2xl border border-[#386FA4]/20 bg-white p-5 sm:p-6 shadow-sm hover:border-[#386FA4]/60 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#59A5D8]/35 bg-[#EAF4FF] px-2.5 py-0.5 text-[11px] font-mono-tech font-medium text-[#133C55]">
                      {item.tag}
                    </span>
                    {item.status === "Coming Soon" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                        <Clock className="h-3 w-3" />
                        Coming Soon
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" />
                        Available
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-bold text-[#133C55]">
                    {item.name}
                  </h3>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#EAF4FF]">
                  <button
                    onClick={() =>
                      openModal({
                        title: `Automation System Enquiry: ${item.name}`,
                        interest: item.name,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#386FA4] hover:text-[#133C55] cursor-pointer"
                  >
                    Get Technical Quote
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
