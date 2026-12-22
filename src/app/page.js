import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Factory,
  Layers,
  Network,
  Radio,
  ShieldCheck,
} from "lucide-react";
import {
  COMPANY_INFO,
  ECOSYSTEM_VISION,
  FOUR_VERTICALS,
  INDUSTRY_SOLUTIONS,
  WHY_SALVIN,
} from "@/data/salvinData";
import { HeroActionButtons } from "@/components/HeroButtons";
import Hero3DStack from "@/components/Hero3DStack";
import HomeWorkCarousel from "@/components/HomeWorkCarousel";
import HomePlatformShowcase from "@/components/HomePlatformShowcase";
import HomeExploreTabs from "@/components/HomeExploreTabs";
import HomeFaqSection from "@/components/HomeFaqSection";
import FinalCtaBanner from "@/components/FinalCtaBanner";

const ARCHITECTURE_STAGES = [
  {
    step: "01",
    title: "Sense & Control",
    subtitle: "PLCs, HMIs, Sensors & Panels",
    detail: "Salvin-built controllers & authorized OEM shop-floor hardware.",
    icon: Cpu,
  },
  {
    step: "02",
    title: "Connect & Acquire",
    subtitle: "Industrial IoT Gateways",
    detail: "Edge telemetry streaming machine status, energy & process data.",
    icon: Radio,
  },
  {
    step: "03",
    title: "Audit & Analyse",
    subtitle: "32 Audit Modules CRM",
    detail: "Production yield, unit costing, quality, maintenance & AI MIS.",
    icon: Activity,
  },
  {
    step: "04",
    title: "Automate & Scale",
    subtitle: "Automation 4.0 & 5.0",
    detail: "Collaborative robotics, adaptive control & executive dashboards.",
    icon: Bot,
  },
];

const HERO_PROOF_STATS = [
  { value: "32", label: "Audit Modules", sub: "Industrial CRM", href: "/solutions#audit-modules" },
  { value: "04", label: "Tech Verticals", sub: "Software & Hardware", href: "/products" },
  { value: "4.0 & 5.0", label: "Smart Automation", sub: "Connected Factories", href: "/solutions#automation-4-5" },
  { value: "06", label: "Core Industries", sub: "Tailored Deployments", href: "/industries" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION — Clean White Architectural Hero + 360° Interactive 3D Stack */}
      <section className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-gradient-to-b from-white via-white to-[#F7F9FB] text-[#133C55]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-65" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[440px] w-[440px] rounded-full bg-[#EAF4FF] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-1/4 h-72 w-[50%] rounded-full bg-[#EAF4FF]/65 blur-[100px]"
        />

        {/* Main Hero Content */}
        <div className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-8">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-4 py-1.5 text-[11px] font-mono-tech font-semibold uppercase tracking-[0.2em] text-[#386FA4]">
                <span className="h-2 w-2 rounded-full bg-[#386FA4]" />
                {COMPANY_INFO.brandFull}
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#133C55] sm:text-5xl lg:text-[56px]">
                We Build{" "}
                <span className="relative inline-block text-[#386FA4]">
                  Intelligence
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 -z-10 h-3 rounded-sm bg-[#EAF4FF]"
                  />
                </span>{" "}
                Into Every Industrial Process.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#133C55]/80 sm:text-lg">
                Unifying industrial software, smart electronics, IoT connectivity, and Automation 4.0 &amp; 5.0 so modern factories measure, monitor, analyse, and intelligently control every operation.
              </p>

              <HeroActionButtons variant="light" className="mt-6" />

              <div className="mt-6 flex flex-col gap-1.5 text-xs font-mono-tech font-semibold uppercase tracking-[0.18em]">
                <span className="text-[#386FA4]">{COMPANY_INFO.subTagline}</span>
                <span className="inline-flex items-center gap-1.5 text-[#133C55]/65">
                  <Layers className="h-3.5 w-3.5 text-[#386FA4]" />
                  Software • Hardware • IoT • Automation
                </span>
              </div>
            </div>

            {/* Interactive 3D Isometric Industrial Stack */}
            <div className="lg:col-span-5">
              <Hero3DStack />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip (Sits Below First Viewport Fold) */}
      <div className="border-t border-[#386FA4]/15 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#386FA4]/12 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HERO_PROOF_STATS.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="group flex items-center justify-between gap-3 px-4 py-5 transition-colors hover:bg-[#EAF4FF]/55 sm:px-6 lg:px-7"
            >
              <div>
                <div className="font-mono-tech text-2xl font-bold tracking-tight text-[#386FA4] sm:text-[26px]">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#133C55]">
                  {stat.label}
                </div>
                <div className="text-[11px] font-mono-tech text-[#133C55]/60">
                  {stat.sub}
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#386FA4]/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#133C55]" />
            </Link>
          ))}
        </div>
      </div>

      {/* Slim Sector Trust Bar */}
      <div className="border-y border-[#386FA4]/15 bg-[#F7F9FB]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <span className="shrink-0 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#386FA4]">
            Industries Served
          </span>
          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            {INDUSTRY_SOLUTIONS.map((ind) => (
              <Link
                key={ind.code}
                href="/industries"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#386FA4]/20 bg-white px-3 py-1 text-xs font-semibold text-[#133C55]/85 hover:border-[#386FA4] hover:bg-[#EAF4FF] hover:text-[#133C55] transition-colors"
              >
                <Factory className="h-3 w-3 text-[#386FA4]" />
                {ind.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 2. DEEP NAVY ANCHOR BAND — Unified Ecosystem Architecture */}
      <section className="relative overflow-hidden bg-[#0E2D40] py-20 sm:py-24 text-white">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70" />
        <div className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-[#386FA4]/25 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#59A5D8]/15 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/40 bg-[#133C55] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#59A5D8]">
                <Network className="h-3.5 w-3.5" />
                End-to-End Architecture
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                From Shop-Floor Signal to Executive Decision
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#EAF4FF]/75 sm:text-base">
              Instead of juggling disconnected vendors, Salvin connects your sensors, PLCs, telemetry, and management dashboards into one seamless intelligence layer.
            </p>
          </div>

          {/* 4-Stage Pipeline */}
          <div className="relative mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-11 left-[12%] right-[12%] hidden h-px bg-gradient-to-r from-[#59A5D8]/20 via-[#59A5D8]/70 to-[#59A5D8]/20 lg:block"
            />
            {ARCHITECTURE_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="relative flex flex-col rounded-2xl border border-[#386FA4]/45 bg-[#133C55]/75 p-6 backdrop-blur-sm transition-all hover:border-[#59A5D8]/75 hover:bg-[#133C55]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#59A5D8]/40 bg-[#0E2D40] text-[#59A5D8]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tech text-xs font-bold tracking-widest text-[#59A5D8]/80">
                      STAGE {stage.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {stage.title}
                  </h3>
                  <div className="mt-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#59A5D8]">
                    {stage.subtitle}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#EAF4FF]/75">
                    {stage.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Ecosystem Vision Split with Control Room Visual */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#386FA4]/40 bg-[#133C55]/55 p-5 sm:p-8 lg:grid-cols-12">
            <div className="relative h-64 overflow-hidden rounded-2xl border border-[#59A5D8]/25 bg-[#0E2D40] sm:h-72 lg:col-span-5">
              <Image
                src="/images/ecosystem-control-room.jpg"
                alt="Salvin unified smart factory control room monitoring live dashboards"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2D40]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                <span className="font-mono-tech font-semibold uppercase tracking-wider text-[#59A5D8]">
                  Connected Plant Control
                </span>
                <span className="rounded-md bg-[#0E2D40]/85 px-2 py-0.5 font-mono-tech text-[10px] text-[#EAF4FF]">
                  {COMPANY_INFO.brandShort} OS
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#59A5D8]">
                Our Ecosystem Vision
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Complete Operational Visibility Across Every Line
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ECOSYSTEM_VISION.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#EAF4FF]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#59A5D8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#386FA4]/35 pt-5">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#59A5D8] px-5 py-2.5 text-sm font-bold text-[#0E2D40] hover:bg-[#EAF4FF] transition"
                >
                  Explore Smart Factory Solutions
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="font-mono-tech text-xs text-[#EAF4FF]/65">
                  {COMPANY_INFO.subTagline}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR WORK IMAGE CAROUSEL */}
      <HomeWorkCarousel />

      {/* 4. EQUAL-SIZED CARD GRID — Four Technology Verticals */}
      <section className="bg-[#F7F9FB] py-20 sm:py-24 text-[#133C55] bg-tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
                <Cpu className="h-3.5 w-3.5" />
                Core Pillars
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl lg:text-5xl">
                Our Four Technology Verticals
              </h2>
              <p className="mt-3 text-base text-[#133C55]/75 sm:text-lg">
                Seamless harmony across software intelligence, shop-floor electronics, connected telemetry, and precision automation.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#386FA4]/30 bg-white px-5 py-2.5 text-sm font-bold text-[#133C55] hover:border-[#386FA4] hover:bg-[#EAF4FF] transition md:self-auto"
            >
              View Full Catalog
              <ArrowRight className="h-4 w-4 text-[#386FA4]" />
            </Link>
          </div>

          {/* Uniform Equal-Size 2x2 Grid */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-7">
            {FOUR_VERTICALS.map((v) => (
              <article
                key={v.number}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#386FA4]/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#386FA4]/60 hover:shadow-xl hover:shadow-[#133C55]/10"
              >
                <div className="relative h-56 w-full shrink-0 overflow-hidden bg-[#0E2D40]">
                  <Image
                    src={v.image}
                    alt={v.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E2D40]/92 via-[#0E2D40]/30 to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#0E2D40]/80 px-3 py-1 font-mono-tech text-[11px] font-bold text-[#EAF4FF] backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#59A5D8]" />
                    VERTICAL {v.number}
                  </div>
                  <h3 className="absolute bottom-5 left-5 right-5 font-display text-2xl font-bold leading-tight text-white">
                    {v.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-sm leading-relaxed text-[#133C55]/80 sm:text-base">
                      {v.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {v.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-lg border border-[#59A5D8]/30 bg-[#EAF4FF]/70 px-2.5 py-1 text-xs font-semibold text-[#133C55]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EAF4FF] pt-4">
                    <Link
                      href={v.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#386FA4] hover:text-[#133C55] transition-colors"
                    >
                      {v.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <span className="font-mono-tech text-xs font-semibold text-[#133C55]/35">
                      {v.number} / 04
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PLATFORM & AUTOMATION CONSOLE */}
      <HomePlatformShowcase />

      {/* 5. INTERACTIVE EXPLORE SALVIN TABS */}
      <HomeExploreTabs />

      {/* 6. WHY SALVIN — Clean Swiss-Enterprise Hairline Grid */}
      <section className="border-t border-[#386FA4]/15 bg-white py-20 sm:py-24 text-[#133C55]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Why Choose Salvin
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl">
                Built for Real Manufacturing Environments
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#386FA4] hover:text-[#133C55] transition-colors"
            >
              Learn More About Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#386FA4]/15 border-y border-[#386FA4]/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {WHY_SALVIN.map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-col justify-between py-6 sm:p-6 lg:px-5 lg:py-7 transition-colors hover:bg-[#F7F9FB]"
              >
                <div>
                  <span className="font-mono-tech text-xs font-bold tracking-widest text-[#386FA4]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#133C55]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#133C55]/75">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <HomeFaqSection />

      {/* 8. FINAL CALL TO ACTION (Deep Navy Centerpiece) */}
      <FinalCtaBanner />
    </div>
  );
}
