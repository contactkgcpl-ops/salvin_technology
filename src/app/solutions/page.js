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
      <section className="relative overflow-hidden bg-[#060A13] py-16 sm:py-20 text-white border-b border-slate-800">
        <Image
          src="/images/ecosystem-control-room.jpg"
          alt="Salvin Smart Factory Solutions"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060A13] via-[#060A13]/90 to-[#060A13]/70" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-cyan-300">
            <Bot className="h-3.5 w-3.5" />
            Division 04 — Salvin Smart Factory Solutions
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Automation 4.0, Automation 5.0 &amp; Smart Factory Integration
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-300">
            {AUTOMATION_4_5.description} {AUTOMATION_4_5.tagline}
          </p>
        </div>
      </section>

      {/* Automation 4.0 vs 5.0 (WHITE THEME) */}
      <section
        id="automation-4-5"
        className="scroll-mt-20 bg-white py-16 sm:py-20 text-slate-900 bg-tech-grid-light"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-8 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-blue-600">
                  {AUTOMATION_4_5.a4.badge}
                </span>
                <Network className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-slate-950">
                {AUTOMATION_4_5.a4.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{AUTOMATION_4_5.a4.subtitle}</p>
              <ul className="mt-6 space-y-3">
                {AUTOMATION_4_5.a4.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-cyan-200 bg-gradient-to-br from-cyan-50/80 via-white to-blue-50/80 p-8 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-cyan-700">
                  {AUTOMATION_4_5.a5.badge}
                </span>
                <Sparkles className="h-5 w-5 text-cyan-600" />
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-slate-950">
                {AUTOMATION_4_5.a5.title}
              </h2>
              <p className="mt-1 text-sm text-blue-700">{AUTOMATION_4_5.a5.subtitle}</p>
              <ul className="mt-6 space-y-3">
                {AUTOMATION_4_5.a5.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ecosystem Vision */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50/90 p-8 shadow-sm">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-widest text-blue-700">
              <Gauge className="h-4 w-4" />
              One Ecosystem. Complete Industrial Visibility.
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ECOSYSTEM_VISION.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-800 shadow-xs"
                >
                  <CheckCircle2 className="h-4 w-4 text-cyan-600 mb-2" />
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
