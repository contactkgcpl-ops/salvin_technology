"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BarChart3,
  Layers,
  X,
} from "lucide-react";
import {
  AUDIT_CATEGORIES,
  AUDIT_MODULES_32,
  AUDIT_PLATFORM_FEATURES,
} from "@/data/salvinData";
import { useQuoteModal } from "./QuoteModalContext";

export default function AuditModulesExplorer() {
  const [selectedCategory, setSelectedCategory] = useState("All Modules");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModule, setActiveModule] = useState(AUDIT_MODULES_32[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { openModal } = useQuoteModal();

  const filteredModules = useMemo(() => {
    return AUDIT_MODULES_32.filter((mod) => {
      const matchesCat =
        selectedCategory === "All Modules" || mod.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        mod.name.toLowerCase().includes(q) ||
        mod.code.toLowerCase().includes(q) ||
        mod.summary.toLowerCase().includes(q) ||
        mod.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSelectModule = (mod) => {
    setActiveModule(mod);
    setDrawerOpen(true);
  };

  const navigateModule = (direction) => {
    const idx = AUDIT_MODULES_32.findIndex((m) => m.id === activeModule.id);
    const nextIdx =
      (idx + direction + AUDIT_MODULES_32.length) % AUDIT_MODULES_32.length;
    setActiveModule(AUDIT_MODULES_32[nextIdx]);
  };

  return (
    <section
      id="audit-modules"
      className="scroll-mt-20 relative border-y border-slate-800/80 bg-[#080D18] py-20 sm:py-24 text-slate-100"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-cyan-300">
              <Layers className="h-3.5 w-3.5" />
              Our Flagship Technology Platform
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              32 Modules. One Intelligent Industrial Ecosystem.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Our Industrial Intelligence Platform is designed to bring all critical industrial performance parameters under one digital ecosystem. From production and product costing to inventory, supply chain, quality and profitability, our 32 Audit Modules help businesses identify gaps, analyse performance and improve operational control.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <button
              onClick={() =>
                openModal({
                  title: "Explore All 32 Audit Modules — Live Demo",
                  interest: "32 Industrial Audit Modules Platform",
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition cursor-pointer"
            >
              Explore All 32 Audit Modules
              <ArrowRight className="h-4 w-4" />
            </button>
            
          </div>
        </div>

        {/* 9 Key Platform Features Strip */}
        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
          <div className="mb-3 text-xs font-mono-tech uppercase tracking-widest text-slate-400">
            Platform Key Features
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {AUDIT_PLATFORM_FEATURES.map((feat) => (
              <div
                key={feat}
                className="flex items-center gap-2.5 rounded-lg border border-slate-800/80 bg-[#0B1221] px-3.5 py-2.5 text-sm text-slate-200"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Filter & Search Bar */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {AUDIT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25"
                      : "border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-cyan-500/40 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search module or KPI..."
              className="w-full rounded-lg border border-slate-700 bg-slate-900/90 pl-9 pr-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Split Interactive Grid + Live Module Inspector */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 32 Modules Cards Grid */}
          <div className="lg:col-span-7 xl:col-span-8">
            {filteredModules.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-slate-400">
                No audit modules matched &ldquo;{searchQuery}&rdquo;. Try clearing your filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {filteredModules.map((mod) => {
                  const isSelected = activeModule.id === mod.id;
                  return (
                    <button
                      key={mod.id}
                      onClick={() => handleSelectModule(mod)}
                      className={`group text-left rounded-xl border p-4 transition-all cursor-pointer ${
                        isSelected
                          ? "border-cyan-400 bg-cyan-950/35 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-400/40"
                          : "border-slate-800/90 bg-slate-900/55 hover:border-cyan-500/40 hover:bg-slate-900"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono-tech text-[11px] font-semibold px-2 py-0.5 rounded ${
                            isSelected
                              ? "bg-cyan-400/20 text-cyan-300"
                              : "bg-slate-800 text-slate-400 group-hover:text-cyan-300"
                          }`}
                        >
                          {mod.code}
                        </span>
                        {mod.comingSoon ? (
                          <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300 border border-amber-500/30">
                            Coming Soon
                          </span>
                        ) : (
                          <span className="h-2 w-2 rounded-full bg-emerald-400/80" title="Available" />
                        )}
                      </div>
                      <h3 className="mt-2.5 font-display text-sm font-bold text-white group-hover:text-cyan-200 transition-colors line-clamp-2">
                        {mod.name}
                      </h3>
                      <div className="mt-1.5 text-[11px] text-slate-400">
                        {mod.category}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sticky Inspector Detail Card (Desktop) */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-cyan-500/35 bg-gradient-to-b from-[#0E1729] to-[#090E1B] p-6 shadow-2xl shadow-cyan-950/30">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech rounded-md bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-1 text-xs font-bold text-cyan-300">
                    {activeModule.code}
                  </span>
                  <span className="text-xs text-slate-400">
                    {activeModule.category}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => navigateModule(-1)}
                    aria-label="Previous module"
                    className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:border-cyan-400 hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => navigateModule(1)}
                    aria-label="Next module"
                    className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:border-cyan-400 hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-xl font-bold text-white">
                    {activeModule.name}
                  </h3>
                </div>
                {activeModule.comingSoon && (
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    In Active Development — Coming Soon
                  </span>
                )}
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeModule.summary}
                </p>
              </div>

              {/* Module Features */}
              <div className="mt-5">
                <div className="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-2">
                  Module Capabilities &amp; Features
                </div>
                <ul className="space-y-2">
                  {activeModule.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tracked Metrics */}
              <div className="mt-5">
                <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                  <BarChart3 className="h-3.5 w-3.5 text-cyan-400" />
                  Monitored KPIs
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeModule.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-md border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-xs font-mono-tech text-cyan-200"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              {/* Operational Impact */}
              <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
                <span className="font-semibold uppercase tracking-wider text-emerald-400 block mb-0.5">
                  Operational Impact
                </span>
                {activeModule.impact}
              </div>

              {/* Demo Enquiry CTA */}
              <button
                onClick={() =>
                  openModal({
                    title: `Module Demo Enquiry: ${activeModule.code}`,
                    interest: `${activeModule.code} — ${activeModule.name}`,
                  })
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition cursor-pointer"
              >
                Request Demo for {activeModule.code}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Detail Modal when user clicks a module on smaller screens */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-cyan-500/40 bg-[#0B1221] p-6 text-slate-100 shadow-2xl">
            <button
              onClick={() => setDrawerOpen(false)}
              aria-label="Close module details"
              className="absolute right-4 top-4 rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="font-mono-tech rounded bg-cyan-500/15 px-2 py-0.5 text-xs font-bold text-cyan-300">
              {activeModule.code} • {activeModule.category}
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-white">
              {activeModule.name}
            </h3>
            <p className="mt-2 text-sm text-slate-300">{activeModule.summary}</p>
            <ul className="mt-4 space-y-2">
              {activeModule.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeModule.metrics.map((m) => (
                <span
                  key={m}
                  className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-xs font-mono-tech text-cyan-200"
                >
                  {m}
                </span>
              ))}
            </div>
            <button
              onClick={() => {
                setDrawerOpen(false);
                openModal({
                  title: `Module Demo Enquiry: ${activeModule.code}`,
                  interest: `${activeModule.code} — ${activeModule.name}`,
                });
              }}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-sm font-bold text-white"
            >
              Request Demo &amp; Enquiry
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
