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
    <section className="bg-slate-50 py-20 sm:py-24 text-slate-900 bg-tech-grid-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Four Product Divisions Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-blue-700">
              <Layers className="h-3.5 w-3.5" />
              Strategic Architecture
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Four Specialized Divisions. Products &amp; Services Clarity.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Salvin separates proprietary technology products from turnkey plant engineering and implementation services—combining Software, Salvin-manufactured Hardware, Authorized OEM Systems, and Smart Factory execution.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 transition"
            >
              All Products
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-900 hover:border-blue-500 hover:text-blue-700 transition"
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
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-blue-500/60 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                  DIVISION {div.number}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold tracking-wide text-slate-950">
                {div.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {div.subtitle}
              </p>
            </Link>
          ))}
        </div>

        {/* Interactive Products vs Services Switcher + Clarity Matrix */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 cols: Products / Services Explorer */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  {activeMode === "products"
                    ? "PRODUCTS — What We Offer"
                    : "SERVICES — What We Do"}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeMode === "products"
                    ? "Software platforms, Salvin-manufactured electronics & authorized OEM hardware"
                    : "Design, development, engineering, installation & lifecycle support"}
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  onClick={() => setActiveMode("products")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    activeMode === "products"
                      ? "bg-slate-950 text-white shadow"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5" />
                  Products
                </button>
                <button
                  onClick={() => setActiveMode("services")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    activeMode === "services"
                      ? "bg-slate-950 text-white shadow"
                      : "text-slate-600 hover:text-slate-950"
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
                  <span className="text-xs font-mono-tech font-semibold uppercase tracking-wider text-slate-500">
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
                              ? "bg-blue-600 text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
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
                      className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5"
                    >
                      <span className="text-xs font-semibold text-slate-900">
                        {item.name}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-semibold shrink-0 ml-2 ${
                          item.origin === "Manufacturer Product"
                            ? "bg-cyan-100 text-cyan-800 border border-cyan-200"
                            : "bg-indigo-100 text-indigo-800 border border-indigo-200"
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
                <div className="border-t border-slate-200 pt-4">
                  <div className="text-xs font-mono-tech font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Key Software Platforms
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PRODUCTS_CATALOG.software.items.slice(0, 6).concat(
                      PRODUCTS_CATALOG.software.items.slice(-1)
                    ).map((sw) => (
                      <div
                        key={sw.name}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
                      >
                        <span className="text-xs font-semibold text-slate-800">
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
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800"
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
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 hover:border-blue-300 transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-tech flex h-6 w-6 items-center justify-center rounded bg-slate-900 text-xs font-bold text-cyan-400">
                          {srv.code}
                        </span>
                        <h4 className="text-sm font-bold text-slate-950">
                          {srv.title}
                        </h4>
                      </div>
                      <span className="text-[11px] font-mono-tech text-slate-500">
                        {srv.items.length} Services
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 pl-8">
                      {srv.summary}
                    </p>
                  </div>
                ))}
                <Link
                  href="/services"
                  className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800"
                >
                  Explore All 7 Engineering &amp; Service Divisions
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Right 5 cols: Business Clarity Matrix */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0A1120] p-6 sm:p-8 text-slate-100 shadow-lg">
            <div className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400">
              Business Clarity Matrix
            </div>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Products vs Services
            </h3>
            <p className="mt-1.5 text-xs text-slate-400">
              Technology we supply paired with the engineering services we execute inside your factory.
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-slate-800">
              <div className="grid grid-cols-2 bg-slate-900/90 px-4 py-2.5 text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-cyan-300 border-b border-slate-800">
                <div>Products (Supply)</div>
                <div>Services (Execution)</div>
              </div>
              <div className="divide-y divide-slate-800/80">
                {PRODUCTS_VS_SERVICES.map((row) => (
                  <div
                    key={row.product}
                    className="grid grid-cols-2 items-center px-4 py-3 text-xs hover:bg-slate-900/50 transition"
                  >
                    <div className="font-semibold text-white flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                      {row.product}
                    </div>
                    <div className="text-slate-300">{row.service}</div>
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
