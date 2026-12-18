import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Cpu,
  Factory,
  Layers,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { COMPANY_INFO, FOUR_VERTICALS } from "@/data/salvinData";
import { HeroActionButtons } from "@/components/HeroButtons";
import FinalCtaBanner from "@/components/FinalCtaBanner";

const PAGE_SUMMARIES = [
  {
    badge: "Products",
    title: "Industrial Software & Hardware Catalog",
    description:
      "Explore our 4 product divisions spanning proprietary Industrial CRM and Cost Control software, Salvin-manufactured smart displays and IoT gateways, and authorized OEM PLC, HMI, and sensor lines.",
    href: "/products",
    cta: "View All Products",
    icon: Cpu,
  },
  {
    badge: "Services",
    title: "Engineering & Turnkey Implementation",
    description:
      "From custom software and PLC/SCADA programming to electrical control panels, IoT machine connectivity, plant retrofits, and preventive AMC, our engineers execute end to end.",
    href: "/services",
    cta: "Explore All Services",
    icon: Wrench,
  },
  {
    badge: "Industries",
    title: "Sector-Specific Manufacturing Solutions",
    description:
      "See how we tailor our audit modules, automation hardware, and telemetry for Food & Beverage, Pharmaceuticals, Chemicals, FMCG & Packaging, Engineering, and Energy & Utilities.",
    href: "/industries",
    cta: "Explore Industry Solutions",
    icon: Factory,
  },
  {
    badge: "About Salvin",
    title: "Software, Hardware & Engineering Under One Roof",
    description:
      "Learn how Salvin Intelligence Technologies eliminates vendor fragmentation by uniting industrial software development, electronic product manufacturing, and smart factory engineering.",
    href: "/about",
    cta: "About Salvin & Why Choose Us",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION — Clean Merged Hero + Frosted Glass Quick-Nav Dock */}
      <section className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-hidden bg-[#050913]">
        {/* Sharp full-bleed photography with clean directional scrim */}
        <Image
          src="/images/hero-smart-factory.jpg"
          alt="Salvin smart manufacturing floor with digital twin and robotic automation"
          fill
          preload={true}
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050913] via-[#050913]/85 to-[#050913]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050913]/90 via-transparent to-[#050913]/45" />
        <div className="pointer-events-none absolute -bottom-16 left-1/2 h-56 w-[85%] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[90px]" />

        {/* Main Hero Content (merged directly into background image) */}
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-8 pb-6 sm:px-6 sm:pt-10 sm:pb-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech font-semibold uppercase tracking-[0.22em] text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {COMPANY_INFO.brandFull}
            </div>

            <h1 className="mt-3.5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] leading-[1.06]">
              We Build{" "}
              <span className="text-cyan-400">Intelligence</span>{" "}
              Into Every Industrial Process.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-200/90 sm:text-lg">
              Combining industrial software, smart hardware, IoT connectivity, and Automation 4.0 &amp; 5.0 so modern factories can measure, monitor, analyse, and intelligently control every operation.
            </p>

            <HeroActionButtons />

            <p className="mt-4 text-xs font-mono-tech uppercase tracking-[0.2em] text-slate-400">
              {COMPANY_INFO.subTagline}
            </p>
          </div>
        </div>

        {/* High-Visibility Frosted Glass Quick-Nav Dock */}
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-5 sm:px-6 sm:pb-7 lg:px-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
            {[
              {
                metric: "32",
                label: "Industrial Audit Modules",
                sub: "Inspect CRM Platform",
                href: "/solutions#audit-modules",
              },
              {
                metric: "04",
                label: "Technology Verticals",
                sub: "Software & Hardware",
                href: "/products",
              },
              {
                metric: "4.0 & 5.0",
                label: "Smart Automation",
                sub: "Explore Factory Solutions",
                href: "/solutions",
              },
              {
                metric: "360°",
                label: "Engineering & Services",
                sub: "Turnkey Execution",
                href: "/services",
              },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/[0.11] p-3.5 sm:p-4 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] hover:border-cyan-300/75 hover:bg-white/[0.18] hover:-translate-y-0.5 transition-all"
              >
                <div className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-cyan-400/80 to-blue-500/80 opacity-90" />
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono-tech text-xl sm:text-2xl font-bold text-cyan-300">
                      {item.metric}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[11px] font-mono-tech text-cyan-100/80">
                      {item.sub}
                    </div>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white group-hover:border-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all">
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR FOUR TECHNOLOGY VERTICALS (Brief Overview + Redirects) */}
      <section className="bg-white py-20 sm:py-24 text-slate-900 bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-cyan-800">
              <Cpu className="h-3.5 w-3.5" />
              Core Pillars
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Our Four Technology Verticals
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Every industrial process demands seamless harmony across software intelligence, shop-floor electronics, connected telemetry, and precision automation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {FOUR_VERTICALS.map((v) => (
              <div
                key={v.number}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 shadow-sm hover:border-cyan-500/60 hover:shadow-xl hover:shadow-slate-200/70 transition-all"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                  <Image
                    src={v.image}
                    alt={v.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-lg border border-cyan-400/40 bg-slate-950/80 backdrop-blur px-3 py-1 font-mono-tech text-xs font-bold text-cyan-300">
                    VERTICAL {v.number}
                  </div>
                  <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold text-white">
                    {v.number}. {v.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                    {v.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-200/80">
                    <Link
                      href={v.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-cyan-600 transition-colors"
                    >
                      {v.cta}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS SECTION (Separate Section -> Section Scroll on /solutions) */}
      <section className="relative border-y border-slate-800/80 bg-[#080D18] py-20 sm:py-24 text-slate-100">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-cyan-300">
              <Layers className="h-3.5 w-3.5" />
              Solutions &amp; Platforms
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Intelligent Software &amp; Smart Automation
            </h2>
            <p className="mt-3 text-base text-slate-300 sm:text-lg">
              Choose a core solution area below to jump directly to its dedicated section on our Solutions page.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="group flex flex-col justify-between rounded-2xl border border-cyan-500/35 bg-[#0B1221]/90 p-7 sm:p-8 hover:border-cyan-400/70 transition">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-cyan-300">
                  <Layers className="h-3.5 w-3.5" />
                  Flagship Software Platform
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  32 Industrial Audit Modules
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  Our Industrial Intelligence Platform unifies production, costing, inventory, quality, machinery maintenance, utilities, and AI analytics across 32 interactive audit modules for real-time plant control.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800">
                <Link
                  href="/solutions#audit-modules"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition"
                >
                  Explore 32 Audit Modules
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="group flex flex-col justify-between rounded-2xl border border-blue-500/35 bg-[#0B1221]/90 p-7 sm:p-8 hover:border-blue-400/70 transition">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-blue-300">
                  <Bot className="h-3.5 w-3.5" />
                  Smart Factory Solutions
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Automation 4.0 &amp; Automation 5.0
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  Bridge connected Industry 4.0 PLCs, SCADA, and real-time telemetry with human-centric Industry 5.0 collaborative robotics, adaptive workflows, and complete plant visibility.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800">
                <Link
                  href="/solutions#automation-4-5"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-5 py-3 text-sm font-bold text-cyan-300 hover:bg-cyan-500/20 hover:text-white transition"
                >
                  Explore Automation 4.0 &amp; 5.0
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BRIEF SECTION SUMMARIES FOR PRODUCTS, SERVICES, INDUSTRIES, ABOUT (Separate Section) */}
      <section className="bg-white py-20 sm:py-24 text-slate-900 bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-blue-700">
              <Cpu className="h-3.5 w-3.5" />
              Explore Salvin
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Products, Services, Industries &amp; Company
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Navigate directly to our complete hardware and software catalog, engineering services, industry deployments, or company profile.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PAGE_SUMMARIES.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-7 shadow-sm hover:border-blue-500/50 hover:bg-white hover:shadow-lg transition"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-mono-tech font-semibold uppercase tracking-widest text-blue-700">
                        <Icon className="h-3.5 w-3.5" />
                        {section.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">
                      {section.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                      {section.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80">
                    <Link
                      href={section.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-cyan-600 transition-colors"
                    >
                      {section.cta}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FINAL CALL TO ACTION */}
      <FinalCtaBanner />
    </div>
  );
}
