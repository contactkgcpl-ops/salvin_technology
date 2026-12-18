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
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#F7F9FB] py-16 sm:py-20 text-[#133C55] border-b border-[#386FA4]/15">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Cpu className="h-3.5 w-3.5" />
              About Us — Vision • Technology • Team
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#133C55] sm:text-5xl">
              {COMPANY_INFO.brandFull}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#133C55]/80">
              {COMPANY_INFO.heroDescription}
            </p>
            <p className="mt-4 border-l-2 border-[#386FA4] pl-4 text-base font-medium text-[#386FA4]">
              {COMPANY_INFO.heroBelief}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-2 shadow-xl shadow-[#133C55]/10">
              <div className="relative h-72 w-full overflow-hidden rounded-xl">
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
        </div>
      </section>

      {/* Three Core Identities */}
      <section className="bg-[#F7F9FB] py-16 sm:py-20 text-[#133C55] bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-[#133C55]">
              Three Integrated Industrial Identities
            </h2>
            <p className="mt-2 text-[#133C55]/75">
              Salvin Intelligence Technologies operates seamlessly across three complementary strengths to eliminate vendor fragmentation on the factory floor.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-6 shadow-sm">
              <Layers className="h-6 w-6 text-[#386FA4]" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#133C55]">
                1. Industrial Software Company
              </h3>
              <p className="mt-2 text-sm text-[#133C55]/75">
                Creators of the 32 Industrial Audit Modules CRM, Cost Control CRM, Self-Audit engines, MIS dashboards, and AI-assisted industrial analytics.
              </p>
            </div>
            <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-6 shadow-sm">
              <Cpu className="h-6 w-6 text-[#386FA4]" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#133C55]">
                2. Industrial Product Company
              </h3>
              <p className="mt-2 text-sm text-[#133C55]/75">
                Manufacturer of Salvin smart displays, IoT gateways, electronic controllers, DAQ devices, and control panels—alongside authorized partner PLC, HMI, and sensor lines.
              </p>
            </div>
            <div className="rounded-2xl border border-[#386FA4]/20 bg-white p-6 shadow-sm">
              <Factory className="h-6 w-6 text-[#386FA4]" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#133C55]">
                3. Engineering Solutions Company
              </h3>
              <p className="mt-2 text-sm text-[#133C55]/75">
                Turnkey Automation 4.0 &amp; 5.0 execution, PLC/SCADA programming, electrical panel engineering, machine retrofits, commissioning, and preventive AMC.
              </p>
            </div>
          </div>

          {/* Why Salvin */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-[#133C55]">
              Why Salvin Intelligence Technologies?
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WHY_SALVIN.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#386FA4]/20 bg-[#EAF4FF]/60 p-5 shadow-sm"
                >
                  <div className="font-mono-tech text-xs font-bold text-[#386FA4]">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#133C55]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#133C55]/75">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Divisions + Clarity Matrix */}
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-3">
              <h3 className="font-display text-xl font-bold text-[#133C55]">
                Four Product Divisions
              </h3>
              {PRODUCT_DIVISIONS.map((div) => (
                <div
                  key={div.number}
                  className="rounded-xl border border-[#386FA4]/20 bg-white p-4 shadow-xs"
                >
                  <span className="font-mono-tech text-xs font-bold text-[#386FA4] mr-2">
                    {div.number}
                  </span>
                  <span className="font-display text-sm font-bold text-[#133C55]">
                    {div.title}
                  </span>
                  <div className="text-xs text-[#133C55]/75 mt-1">{div.subtitle}</div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-[#386FA4]/25 bg-white p-6 text-[#133C55] shadow-sm">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-[#386FA4]">
                <ShieldCheck className="h-4 w-4" />
                PRODUCTS VS SERVICES CLARITY
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-[#386FA4]/20">
                <div className="grid grid-cols-2 bg-[#133C55] px-4 py-2 text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-white">
                  <div>Products (Supply)</div>
                  <div>Services (Execution)</div>
                </div>
                <div className="divide-y divide-[#EAF4FF]">
                  {PRODUCTS_VS_SERVICES.map((row) => (
                    <div
                      key={row.product}
                      className="grid grid-cols-2 px-4 py-2.5 text-xs sm:text-sm hover:bg-[#EAF4FF]/40 transition"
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

      <FinalCtaBanner />
    </div>
  );
}
