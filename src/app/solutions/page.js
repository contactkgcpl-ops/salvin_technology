import React from "react";
import Image from "next/image";
import { CheckCircle2, Sparkles, Network, Bot, Gauge } from "lucide-react";
import { AUTOMATION_4_5, ECOSYSTEM_VISION } from "@/data/salvinData";
import AuditModulesExplorer from "@/components/AuditModulesExplorer";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export default function SolutionsPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#F7F9FB] py-16 sm:py-20 text-[#133C55] border-b border-[#386FA4]/15">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-75" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Bot className="h-3.5 w-3.5" />
              Division 04 — Salvin Smart Factory Solutions
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#133C55] sm:text-5xl">
              Automation 4.0, Automation 5.0 &amp; Smart Factory Integration
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#133C55]/80">
              {AUTOMATION_4_5.description} {AUTOMATION_4_5.tagline}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-2 shadow-xl shadow-[#133C55]/10">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl bg-[#133C55]">
                <Image
                  src="/images/vertical-automation-robotics.jpg"
                  alt="Salvin Automation 4.0 and 5.0 Smart Factory Solutions"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Automation 4.0 vs 5.0 (LIGHT THEME) */}
      <section
        id="automation-4-5"
        className="scroll-mt-20 bg-[#F7F9FB] py-16 sm:py-20 text-[#133C55] bg-tech-grid-light"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#386FA4]/25 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-[#386FA4]">
                  {AUTOMATION_4_5.a4.badge}
                </span>
                <Network className="h-5 w-5 text-[#386FA4]" />
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#133C55]">
                {AUTOMATION_4_5.a4.title}
              </h2>
              <p className="mt-1 text-sm text-[#133C55]/75">{AUTOMATION_4_5.a4.subtitle}</p>
              <ul className="mt-6 space-y-3">
                {AUTOMATION_4_5.a4.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-[#133C55]/90">
                    <CheckCircle2 className="h-4 w-4 text-[#386FA4] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#59A5D8]/50 bg-gradient-to-br from-[#EAF4FF] via-white to-[#EAF4FF]/70 p-8 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-[#133C55]">
                  {AUTOMATION_4_5.a5.badge}
                </span>
                <Sparkles className="h-5 w-5 text-[#386FA4]" />
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#133C55]">
                {AUTOMATION_4_5.a5.title}
              </h2>
              <p className="mt-1 text-sm text-[#386FA4] font-medium">{AUTOMATION_4_5.a5.subtitle}</p>
              <ul className="mt-6 space-y-3">
                {AUTOMATION_4_5.a5.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-[#133C55]">
                    <CheckCircle2 className="h-4 w-4 text-[#386FA4] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ecosystem Vision */}
          <div className="mt-12 rounded-2xl border border-[#386FA4]/25 bg-[#EAF4FF]/65 p-8 shadow-sm">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-widest text-[#386FA4]">
              <Gauge className="h-4 w-4" />
              One Ecosystem. Complete Industrial Visibility.
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ECOSYSTEM_VISION.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#386FA4]/20 bg-white p-4 text-sm font-medium text-[#133C55] shadow-xs"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#386FA4] mb-2" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 32 Modules */}
      <AuditModulesExplorer />

      <FinalCtaBanner />
    </div>
  );
}
