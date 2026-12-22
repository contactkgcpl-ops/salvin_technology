"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bot,
  Cpu,
  Gauge,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { AUDIT_MODULES_32, AUTOMATION_4_5 } from "@/data/salvinData";

const SHOWCASE_TABS = [
  {
    id: "production",
    label: "Production & Yield",
    eyebrow: "MOD-01 — MOD-05",
    summary: "Real-time shift output, material yield, cycle balance, and batch traceability.",
    icon: Activity,
    categories: ["Production & Yield"],
  },
  {
    id: "costing",
    label: "Costing & Finance",
    eyebrow: "MOD-06 — MOD-10",
    summary: "Unit costing intelligence, overhead controls, labor efficiency, and SKU margin CRM.",
    icon: TrendingUp,
    categories: ["Costing & Finance"],
  },
  {
    id: "assets",
    label: "OEE & Energy",
    eyebrow: "MOD-21 — MOD-28",
    summary: "Machine availability, predictive vibration monitoring, and power demand audits.",
    icon: Gauge,
    moduleCodes: ["MOD-21", "MOD-22", "MOD-24", "MOD-26", "MOD-27"],
  },
  {
    id: "quality",
    label: "Quality & AI MIS",
    eyebrow: "MOD-16 — MOD-32",
    summary: "SPC quality control, ISO self-audit readiness, and executive AI analytics.",
    icon: ShieldCheck,
    moduleCodes: ["MOD-16", "MOD-19", "MOD-29", "MOD-30", "MOD-31"],
  },
  {
    id: "automation",
    label: "Automation 4.0 & 5.0",
    eyebrow: "SMART FACTORY",
    summary: "Bridge connected Industry 4.0 PLCs with human-centric Industry 5.0 intelligence.",
    icon: Bot,
    isAutomation: true,
  },
];

export default function HomePlatformShowcase() {
  const [activeId, setActiveId] = useState("production");
  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeId) ?? SHOWCASE_TABS[0];

  const displayedModules = activeTab.isAutomation
    ? []
    : activeTab.moduleCodes
      ? AUDIT_MODULES_32.filter((m) => activeTab.moduleCodes.includes(m.code))
      : AUDIT_MODULES_32.filter((m) => activeTab.categories.includes(m.category)).slice(0, 5);

  return (
    <section className="relative border-y border-[#386FA4]/15 bg-white py-20 sm:py-24 text-[#133C55]">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Layers className="h-3.5 w-3.5" />
              Interactive Platform Preview
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl lg:text-5xl">
              Inside Our 32 Audit Modules &amp; Automation Stack
            </h2>
            <p className="mt-3 text-base text-[#133C55]/75 sm:text-lg">
              Select a domain below to preview the exact modules, KPIs, and automation layers powering modern Salvin-connected factories.
            </p>
          </div>

          <Link
            href={activeTab.isAutomation ? "/solutions#automation-4-5" : "/solutions#audit-modules"}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#133C55] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#133C55]/15 hover:bg-[#386FA4] transition lg:self-auto"
          >
            {activeTab.isAutomation ? "Explore Automation 4.0 & 5.0" : "Browse All 32 Modules"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Console Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Tab Rail */}
          <div
            role="tablist"
            aria-label="Platform capabilities"
            className="flex flex-row gap-2.5 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
          >
            {SHOWCASE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(tab.id)}
                  className={`group flex min-w-[220px] shrink-0 items-start gap-3.5 rounded-2xl border p-4 text-left transition-all cursor-pointer lg:min-w-0 ${
                    isActive
                      ? "border-[#133C55] bg-[#133C55] text-white shadow-lg shadow-[#133C55]/15"
                      : "border-[#386FA4]/20 bg-[#F7F9FB] text-[#133C55] hover:border-[#386FA4]/55 hover:bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? "bg-[#59A5D8]/20 text-[#59A5D8]"
                        : "bg-[#EAF4FF] text-[#386FA4] group-hover:bg-[#133C55] group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        isActive ? "text-[#59A5D8]" : "text-[#386FA4]"
                      }`}
                    >
                      {tab.eyebrow}
                    </div>
                    <div className="mt-0.5 font-display text-base font-bold leading-snug">
                      {tab.label}
                    </div>
                    <p
                      className={`mt-1 hidden text-xs leading-relaxed lg:block ${
                        isActive ? "text-[#EAF4FF]/75" : "text-[#133C55]/65"
                      }`}
                    >
                      {tab.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Console Frame */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-[#386FA4]/25 bg-[#0E2D40] shadow-2xl shadow-[#133C55]/15 lg:col-span-8">
            {/* Console Chrome Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#386FA4]/30 bg-[#133C55] px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#59A5D8]/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#59A5D8]/65" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#59A5D8]" />
                </div>
                <span className="h-4 w-px bg-[#386FA4]/45" aria-hidden="true" />
                <span className="font-mono-tech text-xs font-semibold tracking-wider text-[#EAF4FF]">
                  SALVIN / {activeTab.label.toUpperCase()}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#59A5D8]/40 bg-[#0E2D40] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#59A5D8]">
                <Cpu className="h-3 w-3" />
                {activeTab.isAutomation ? "Industry 4.0 & 5.0" : `${displayedModules.length} Featured Modules`}
              </span>
            </div>

            {/* Console Content */}
            <div className="flex-1 p-5 sm:p-6">
              {activeTab.isAutomation ? (
                <div className="flex h-full flex-col justify-between gap-5">
                  <div>
                    <div className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#59A5D8]">
                      {AUTOMATION_4_5.tagline}
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                      {AUTOMATION_4_5.heading}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm text-[#EAF4FF]/75">
                      {AUTOMATION_4_5.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[AUTOMATION_4_5.a4, AUTOMATION_4_5.a5].map((gen, idx) => (
                      <div
                        key={gen.title}
                        className={`rounded-2xl border p-5 ${
                          idx === 1
                            ? "border-[#59A5D8]/55 bg-[#133C55]"
                            : "border-[#386FA4]/35 bg-[#133C55]/55"
                        }`}
                      >
                        <div className="inline-flex rounded-full border border-[#59A5D8]/35 bg-[#0E2D40] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#59A5D8]">
                          {gen.badge}
                        </div>
                        <h4 className="mt-3 font-display text-xl font-bold text-white">
                          {gen.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#EAF4FF]/70">
                          {gen.subtitle}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-[#386FA4]/30 pt-4">
                          {gen.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-center gap-2.5 text-sm text-[#EAF4FF]/90"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#59A5D8]" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {displayedModules.map((mod) => (
                    <div
                      key={mod.code}
                      className="group rounded-2xl border border-[#386FA4]/30 bg-[#133C55]/65 p-4 transition-colors hover:border-[#59A5D8]/60 hover:bg-[#133C55]"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-[#59A5D8]/15 px-2 py-0.5 font-mono-tech text-[11px] font-bold text-[#59A5D8]">
                              {mod.code}
                            </span>
                            <h3 className="font-display text-base font-bold text-white sm:text-[17px]">
                              {mod.name}
                            </h3>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#EAF4FF]/70 sm:text-sm">
                            {mod.impact}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap gap-1.5 sm:max-w-[230px] sm:justify-end">
                          {mod.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-lg border border-[#386FA4]/45 bg-[#0E2D40] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#EAF4FF]/85"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Console Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#386FA4]/30 bg-[#0E2D40]/90 px-5 py-3 text-xs text-[#EAF4FF]/70 sm:px-6">
              <span className="font-mono-tech">
                Modular Deployment • Single Line to Multi-Plant Enterprise
              </span>
              <Link
                href={activeTab.isAutomation ? "/solutions#automation-4-5" : "/solutions#audit-modules"}
                className="inline-flex items-center gap-1.5 font-semibold text-[#59A5D8] hover:text-white transition-colors"
              >
                Open Full Specifications
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
