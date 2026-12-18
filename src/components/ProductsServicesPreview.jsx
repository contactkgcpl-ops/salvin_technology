"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Layers,
  Wrench,
  Factory,
  CheckCircle2,
  ShieldCheck,
  Clock,
  BadgeCheck,
} from "lucide-react";
import {
  PRODUCT_DIVISIONS,
  PRODUCTS_CATALOG,
  PRODUCTS_VS_SERVICES,
  SERVICES_CATALOG,
} from "@/data/salvinData";

export default function ProductsServicesPreview() {
  const [activeMode, setActiveMode] = useState("products");
  const [hardwareFilter, setHardwareFilter] = useState("All");

  const filteredHardware = PRODUCTS_CATALOG.hardware.items.filter((item) => {
    if (hardwareFilter === "All") return true;
    return item.origin === hardwareFilter;
  });

  return (
    <section className="bg-[#F7F9FB] py-20 sm:py-24 text-[#133C55] bg-tech-grid-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Four Product Divisions Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Layers className="h-3.5 w-3.5" />
              Strategic Architecture
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl">
              Four Specialized Divisions. Products &amp; Services Clarity.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#133C55]/75">
              Salvin separates proprietary technology products from turnkey plant engineering and implementation services—combining Software, Salvin-manufactured Hardware, Authorized OEM Systems, and Smart Factory execution.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#133C55] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#386FA4] transition"
            >
              All Products
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#386FA4]/35 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#133C55] hover:border-[#386FA4] hover:bg-[#EAF4FF] transition"
            >
              All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 4 Divisions Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_DIVISIONS.map((div) => (
            <Link
              key={div.number}
              href={div.href}
              className="group rounded-2xl border border-[#386FA4]/20 bg-white p-6 shadow-sm hover:border-[#386FA4]/65 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-[#386FA4] bg-[#EAF4FF] px-2.5 py-1 rounded-md">
                  DIVISION {div.number}
                </span>
                <ArrowRight className="h-4 w-4 text-[#386FA4]/60 group-hover:text-[#133C55] group-hover:translate-x-0.5 transition" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold tracking-wide text-[#133C55]">
                {div.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#133C55]/75">
                {div.subtitle}
              </p>
            </Link>
          ))}
        </div>

        {/* Interactive Products vs Services Switcher + Clarity Matrix */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 cols: Products / Services Explorer */}
          <div className="lg:col-span-7 rounded-2xl border border-[#386FA4]/20 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAF4FF] pb-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#133C55]">
                  {activeMode === "products"
                    ? "PRODUCTS — What We Offer"
                    : "SERVICES — What We Do"}
                </h3>
                <p className="text-xs text-[#133C55]/65 mt-0.5">
                  {activeMode === "products"
                    ? "Software platforms, Salvin-manufactured electronics & authorized OEM hardware"
                    : "Design, development, engineering, installation & lifecycle support"}
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-[#EAF4FF] p-1">
                <button
                  onClick={() => setActiveMode("products")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    activeMode === "products"
                      ? "bg-[#133C55] text-white shadow"
                      : "text-[#133C55]/75 hover:text-[#133C55]"
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5" />
                  Products
                </button>
                <button
                  onClick={() => setActiveMode("services")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    activeMode === "services"
                      ? "bg-[#133C55] text-white shadow"
                      : "text-[#133C55]/75 hover:text-[#133C55]"
                  }`}
                >
                  <Wrench className="h-3.5 w-3.5" />
                  Services
                </button>
              </div>
            </div>

            {activeMode === "products" ? (
              <div className="mt-6 space-y-6">
                {/* Hardware Origin Filter */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono-tech font-semibold uppercase tracking-wider text-[#133C55]/70">
                    Hardware Supply Model Filter:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", "Manufacturer Product", "Authorized / Distribution"].map(
                      (filter) => (
                        <button
                          key={filter}
                          onClick={() => setHardwareFilter(filter)}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                            hardwareFilter === filter
                              ? "bg-[#386FA4] text-white"
                              : "bg-[#EAF4FF] text-[#133C55]/80 hover:bg-[#59A5D8]/25"
                          }`}
                        >
                          {filter}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Hardware items preview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {filteredHardware.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-xl border border-[#386FA4]/15 bg-[#F7F9FB] px-3.5 py-2.5"
                    >
                      <span className="text-xs font-semibold text-[#133C55]">
                        {item.name}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-semibold shrink-0 ml-2 ${
                          item.origin === "Manufacturer Product"
                            ? "bg-[#EAF4FF] text-[#133C55] border border-[#59A5D8]/45"
                            : "bg-[#386FA4]/12 text-[#386FA4] border border-[#386FA4]/30"
                        }`}
                      >
                        {item.origin === "Manufacturer Product" ? (
                          <Factory className="h-2.5 w-2.5" />
                        ) : (
                          <BadgeCheck className="h-2.5 w-2.5" />
                        )}
                        {item.origin === "Manufacturer Product"
                          ? "Manufacturer"
                          : "Authorized"}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Software Coming Soon vs Available preview */}
                <div className="border-t border-[#EAF4FF] pt-4">
                  <div className="text-xs font-mono-tech font-semibold uppercase tracking-wider text-[#133C55]/70 mb-2.5">
                    Key Software Platforms
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PRODUCTS_CATALOG.software.items.slice(0, 6).concat(
                      PRODUCTS_CATALOG.software.items.slice(-1)
                    ).map((sw) => (
                      <div
                        key={sw.name}
                        className="flex items-center justify-between rounded-xl border border-[#386FA4]/15 bg-white px-3.5 py-2.5"
                      >
                        <span className="text-xs font-semibold text-[#133C55]">
                          {sw.name}
                        </span>
                        {sw.status === "Coming Soon" ? (
                          <span className="inline-flex items-center gap-1 rounded bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-semibold text-amber-800 shrink-0 ml-2">
                            <Clock className="h-2.5 w-2.5" />
                            Coming Soon
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-100 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 shrink-0 ml-2">
                            <ShieldCheck className="h-2.5 w-2.5" />
                            Ready
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#386FA4] hover:text-[#133C55]"
                >
                  View Complete 29-Item Products Catalog
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {SERVICES_CATALOG.map((srv) => (
                  <div
                    key={srv.code}
                    className="rounded-xl border border-[#386FA4]/15 bg-[#F7F9FB] p-3.5 hover:border-[#386FA4]/50 transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-tech flex h-6 w-6 items-center justify-center rounded bg-[#133C55] text-xs font-bold text-[#59A5D8]">
                          {srv.code}
                        </span>
                        <h4 className="text-sm font-bold text-[#133C55]">
                          {srv.title}
                        </h4>
                      </div>
                      <span className="text-[11px] font-mono-tech text-[#133C55]/65">
                        {srv.items.length} Services
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#133C55]/75 pl-8">
                      {srv.summary}
                    </p>
                  </div>
                ))}
                <Link
                  href="/services"
                  className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#386FA4] hover:text-[#133C55]"
                >
                  Explore All 7 Engineering &amp; Service Divisions
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Right 5 cols: Business Clarity Matrix */}
          <div className="lg:col-span-5 rounded-2xl border border-[#386FA4]/25 bg-white p-6 sm:p-8 text-[#133C55] shadow-sm">
            <div className="text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              Business Clarity Matrix
            </div>
            <h3 className="mt-2 font-display text-xl font-bold text-[#133C55]">
              Products vs Services
            </h3>
            <p className="mt-1.5 text-xs text-[#133C55]/70">
              Technology we supply paired with the engineering services we execute inside your factory.
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-[#386FA4]/25">
              <div className="grid grid-cols-2 bg-[#133C55] px-4 py-2.5 text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-white">
                <div>Products (Supply)</div>
                <div>Services (Execution)</div>
              </div>
              <div className="divide-y divide-[#EAF4FF]">
                {PRODUCTS_VS_SERVICES.map((row) => (
                  <div
                    key={row.product}
                    className="grid grid-cols-2 items-center px-4 py-3 text-xs hover:bg-[#EAF4FF]/50 transition"
                  >
                    <div className="font-semibold text-[#133C55] flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#386FA4] shrink-0" />
                      {row.product}
                    </div>
                    <div className="text-[#133C55]/80">{row.service}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
