import React from "react";
import Image from "next/image";
import { CheckCircle2, Cpu, Factory, Layers, ShieldCheck } from "lucide-react";
import {
  COMPANY_INFO,
  PRODUCT_DIVISIONS,
  PRODUCTS_VS_SERVICES,
  WHY_SALVIN,
} from "@/data/salvinData";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-[#060A13] py-16 sm:py-20 text-white border-b border-slate-800">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-cyan-300">
              <Cpu className="h-3.5 w-3.5" />
              About Us — Vision • Technology • Team
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {COMPANY_INFO.brandFull}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
              {COMPANY_INFO.heroDescription}
            </p>
            <p className="mt-4 border-l-2 border-cyan-400 pl-4 text-base font-medium text-cyan-200">
              {COMPANY_INFO.heroBelief}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
              <Image
                src="/images/ecosystem-control-room.jpg"
                alt="Salvin Intelligence Technologies Control Room"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Identities */}
      <section className="bg-white py-16 sm:py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-slate-950">
              Three Integrated Industrial Identities
            </h2>
            <p className="mt-2 text-slate-600">
              Salvin Intelligence Technologies operates seamlessly across three complementary strengths to eliminate vendor fragmentation on the factory floor.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Layers className="h-6 w-6 text-blue-600" />
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                1. Industrial Software Company
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Creators of the 32 Industrial Audit Modules CRM, Cost Control CRM, Self-Audit engines, MIS dashboards, and AI-assisted industrial analytics.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Cpu className="h-6 w-6 text-blue-600" />
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                2. Industrial Product Company
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Manufacturer of Salvin smart displays, IoT gateways, electronic controllers, DAQ devices, and control panels—alongside authorized partner PLC, HMI, and sensor lines.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Factory className="h-6 w-6 text-blue-600" />
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                3. Engineering Solutions Company
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Turnkey Automation 4.0 &amp; 5.0 execution, PLC/SCADA programming, electrical panel engineering, machine retrofits, commissioning, and preventive AMC.
              </p>
            </div>
          </div>

          {/* Why Salvin */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Why Salvin Intelligence Technologies?
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WHY_SALVIN.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="font-mono-tech text-xs font-bold text-blue-600">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Divisions + Clarity Matrix */}
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-3">
              <h3 className="font-display text-xl font-bold text-slate-950">
                Four Product Divisions
              </h3>
              {PRODUCT_DIVISIONS.map((div) => (
                <div
                  key={div.number}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <span className="font-mono-tech text-xs font-bold text-blue-600 mr-2">
                    {div.number}
                  </span>
                  <span className="font-display text-sm font-bold text-slate-950">
                    {div.title}
                  </span>
                  <div className="text-xs text-slate-600 mt-1">{div.subtitle}</div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-[#0A1120] p-6 text-white">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-cyan-400">
                <ShieldCheck className="h-4 w-4" />
                PRODUCTS VS SERVICES CLARITY
              </div>
              <div className="mt-4 divide-y divide-slate-800">
                {PRODUCTS_VS_SERVICES.map((row) => (
                  <div
                    key={row.product}
                    className="grid grid-cols-2 py-2.5 text-xs sm:text-sm"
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
      </section>

      <FinalCtaBanner />
    </div>
  );
}
