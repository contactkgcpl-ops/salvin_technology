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
import HomeFaqSection from "@/components/HomeFaqSection";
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
      {/* 1. HERO SECTION — Bright White Corporate Hero + Clean Quick-Nav Dock */}
      <section className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-hidden border-b border-[#386FA4]/15 bg-gradient-to-b from-white via-white to-[#F7F9FB] text-[#133C55]">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-75" />
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#EAF4FF] blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-[60%] rounded-full bg-[#EAF4FF]/70 blur-[100px]" />

        {/* Main Hero Content */}
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-10 pb-8 sm:px-6 sm:pt-12 sm:pb-10 lg:px-8">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1.5 text-xs font-mono-tech font-semibold uppercase tracking-[0.2em] text-[#386FA4]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#386FA4]" />
                {COMPANY_INFO.brandFull}
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#133C55] sm:text-5xl lg:text-[54px] leading-[1.06]">
                We Build{" "}
                <span className="text-[#386FA4]">Intelligence</span>{" "}
                Into Every Industrial Process.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#133C55]/80 sm:text-lg">
                Combining industrial software, smart hardware, IoT connectivity, and Automation 4.0 &amp; 5.0 so modern factories can measure, monitor, analyse, and intelligently control every operation.
              </p>

              <HeroActionButtons />

              <p className="mt-5 text-xs font-mono-tech font-semibold uppercase tracking-[0.2em] text-[#386FA4]">
                {COMPANY_INFO.subTagline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#386FA4]/20 bg-white p-2.5 shadow-2xl shadow-[#133C55]/10">
                <div className="relative h-72 sm:h-80 lg:h-[360px] w-full overflow-hidden rounded-2xl bg-[#133C55]">
                  <Image
                    src="/images/hero-smart-factory.jpg"
                    alt="Salvin smart manufacturing floor with digital twin and robotic automation"
                    fill
                    preload={true}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#133C55]/85 via-[#133C55]/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-xl border border-[#EAF4FF]/25 bg-[#133C55]/80 px-4 py-2.5 backdrop-blur-md">
                    <div>
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#59A5D8]">
                        Unified Smart Factory Stack
                      </div>
                      <div className="text-xs font-semibold text-white">
                        32 Audit Modules • IoT • Automation 4.0 &amp; 5.0
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean White Quick-Nav Dock */}
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8">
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
                className="group relative overflow-hidden rounded-2xl border border-[#386FA4]/20 bg-white p-3.5 sm:p-4 shadow-sm shadow-[#133C55]/5 hover:border-[#386FA4] hover:bg-[#EAF4FF]/45 hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#133C55] via-[#386FA4] to-[#59A5D8]" />
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono-tech text-xl sm:text-2xl font-bold text-[#386FA4]">
                      {item.metric}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#133C55]">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[11px] font-mono-tech text-[#133C55]/65">
                      {item.sub}
                    </div>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#386FA4]/25 bg-[#EAF4FF] text-[#133C55] group-hover:border-[#133C55] group-hover:bg-[#133C55] group-hover:text-white transition-all">
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR FOUR TECHNOLOGY VERTICALS (Brief Overview + Redirects) */}
      <section className="bg-[#F7F9FB] py-20 sm:py-24 text-[#133C55] bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Cpu className="h-3.5 w-3.5" />
              Core Pillars
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl lg:text-5xl">
              Our Four Technology Verticals
            </h2>
            <p className="mt-3 text-base text-[#133C55]/75 sm:text-lg">
              Every industrial process demands seamless harmony across software intelligence, shop-floor electronics, connected telemetry, and precision automation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {FOUR_VERTICALS.map((v) => (
              <div
                key={v.number}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#386FA4]/20 bg-white shadow-sm hover:border-[#386FA4]/65 hover:shadow-xl hover:shadow-[#133C55]/10 transition-all"
              >
                <div className="relative h-52 w-full overflow-hidden bg-[#133C55]">
                  <Image
                    src={v.image}
                    alt={v.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#133C55]/95 via-[#133C55]/30 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-lg border border-[#59A5D8]/50 bg-[#133C55]/85 backdrop-blur px-3 py-1 font-mono-tech text-xs font-bold text-[#EAF4FF]">
                    VERTICAL {v.number}
                  </div>
                  <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold text-white">
                    {v.number}. {v.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <p className="text-sm sm:text-base leading-relaxed text-[#133C55]/80">
                    {v.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#EAF4FF]">
                    <Link
                      href={v.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#386FA4] hover:text-[#133C55] transition-colors"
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

      {/* 3. SOLUTIONS SECTION (Clean White Theme -> Section Scroll on /solutions) */}
      <section className="relative border-y border-[#386FA4]/15 bg-white py-20 sm:py-24 text-[#133C55]">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Layers className="h-3.5 w-3.5" />
              Solutions &amp; Platforms
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl lg:text-5xl">
              Intelligent Software &amp; Smart Automation
            </h2>
            <p className="mt-3 text-base text-[#133C55]/75 sm:text-lg">
              Choose a core solution area below to jump directly to its dedicated section on our Solutions page.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="group flex flex-col justify-between rounded-2xl border border-[#386FA4]/20 bg-[#F7F9FB] p-7 sm:p-8 shadow-sm hover:border-[#386FA4]/60 hover:bg-white hover:shadow-lg hover:shadow-[#133C55]/10 transition">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/40 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
                  <Layers className="h-3.5 w-3.5" />
                  Flagship Software Platform
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#133C55] sm:text-3xl">
                  32 Industrial Audit Modules
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#133C55]/80">
                  Our Industrial Intelligence Platform unifies production, costing, inventory, quality, machinery maintenance, utilities, and AI analytics across 32 interactive audit modules for real-time plant control.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAF4FF]">
                <Link
                  href="/solutions#audit-modules"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#133C55] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#133C55]/15 hover:bg-[#386FA4] transition"
                >
                  Explore 32 Audit Modules
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="group flex flex-col justify-between rounded-2xl border border-[#59A5D8]/45 bg-gradient-to-br from-[#EAF4FF]/65 via-white to-[#F7F9FB] p-7 sm:p-8 shadow-sm hover:border-[#386FA4]/60 hover:shadow-lg hover:shadow-[#133C55]/10 transition">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/40 bg-white px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
                  <Bot className="h-3.5 w-3.5" />
                  Smart Factory Solutions
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#133C55] sm:text-3xl">
                  Automation 4.0 &amp; Automation 5.0
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#133C55]/80">
                  Bridge connected Industry 4.0 PLCs, SCADA, and real-time telemetry with human-centric Industry 5.0 collaborative robotics, adaptive workflows, and complete plant visibility.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#386FA4]/15">
                <Link
                  href="/solutions#automation-4-5"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#386FA4]/35 bg-white px-5 py-3 text-sm font-bold text-[#133C55] hover:border-[#386FA4] hover:bg-[#EAF4FF] transition"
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
      <section className="bg-[#F7F9FB] py-20 sm:py-24 text-[#133C55] bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Cpu className="h-3.5 w-3.5" />
              Explore Salvin
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl lg:text-5xl">
              Products, Services, Industries &amp; Company
            </h2>
            <p className="mt-3 text-base text-[#133C55]/75 sm:text-lg">
              Navigate directly to our complete hardware and software catalog, engineering services, industry deployments, or company profile.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PAGE_SUMMARIES.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[#386FA4]/20 bg-white p-7 shadow-sm hover:border-[#386FA4]/60 hover:shadow-lg hover:shadow-[#133C55]/10 transition"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/35 bg-[#EAF4FF] px-3 py-1 text-[11px] font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
                        <Icon className="h-3.5 w-3.5" />
                        {section.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#133C55]">
                      {section.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#133C55]/75">
                      {section.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EAF4FF]">
                    <Link
                      href={section.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#386FA4] hover:text-[#133C55] transition-colors"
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

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <HomeFaqSection />

      {/* 6. FINAL CALL TO ACTION */}
      <FinalCtaBanner />
    </div>
  );
}
