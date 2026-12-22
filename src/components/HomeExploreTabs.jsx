"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Factory,
  ShieldCheck,
  Wrench,
} from "lucide-react";

const EXPLORE_ITEMS = [
  {
    id: "products",
    tab: "Products",
    badge: "Software & Hardware Catalog",
    title: "Four Divisions of Proprietary & OEM Industrial Tech",
    description:
      "We clearly distinguish between Salvin-manufactured smart displays, IoT gateways, and control panels versus authorized OEM PLCs, HMIs, and sensors—unified with our flagship Industrial CRM suites.",
    image: "/images/vertical-hardware-plc.jpg",
    imageAlt: "Industrial PLC hardware controllers and automation equipment",
    highlights: [
      "32 Industrial Audit Modules & Cost Control CRM",
      "Salvin-manufactured IoT gateways, displays & controllers",
      "Authorized OEM PLCs, HMIs & industrial sensors",
      "Turnkey machine & packaging automation systems",
    ],
    href: "/products",
    cta: "View Full Product Catalog",
    icon: Cpu,
  },
  {
    id: "services",
    tab: "Services",
    badge: "Engineering & Execution",
    title: "End-to-End Turnkey Engineering Under One Roof",
    description:
      "From plant technology audits and custom ERP/CRM software to PLC/SCADA programming, MCC/PCC panel engineering, legacy retrofits, and preventive AMCs—our engineers deliver from design to commissioning.",
    image: "/images/control-panel-engineering.jpg",
    imageAlt: "Electrical control panel engineering and industrial wiring",
    highlights: [
      "Industrial audit, costing & digital roadmaps",
      "Custom CRM, ERP, API & cloud dashboard engineering",
      "PLC, HMI, SCADA, VFD & servo programming",
      "Electrical panels, IoT retrofits & preventive AMC",
    ],
    href: "/services",
    cta: "Explore All 7 Service Lines",
    icon: Wrench,
  },
  {
    id: "industries",
    tab: "Industries",
    badge: "Sector Deployments",
    title: "Tailored Intelligence Across Six Core Manufacturing Sectors",
    description:
      "Every sector has unique compliance, yield, and uptime constraints. We configure our audit modules, SCADA telemetry, and automation panels around real shop-floor requirements.",
    image: "/images/hero-smart-factory.jpg",
    imageAlt: "Smart manufacturing production floor serving regulated industries",
    highlights: [
      "Food & Beverage — HACCP, recipe & cold-chain telemetry",
      "Pharmaceutical — GMP, 21 CFR Part 11 & batch genealogy",
      "Chemical — process safety, yield & utility control",
      "FMCG, Precision Engineering & Energy/Utilities",
    ],
    href: "/industries",
    cta: "Explore Industry Solutions",
    icon: Factory,
  },
  {
    id: "about",
    tab: "About Salvin",
    badge: "Unified Engineering Partner",
    title: "Eliminating Vendor Fragmentation in Modern Factories",
    description:
      "Instead of coordinating separate software developers, hardware vendors, panel builders, and automation integrators, Salvin Intelligence Technologies delivers a single accountable ecosystem.",
    image: "/images/ecosystem-control-room.jpg",
    imageAlt: "Unified smart factory control room monitoring live operations",
    highlights: [
      "Software, hardware, IoT & automation aligned as one stack",
      "Architected around real shop-floor constraints & ROI",
      "Modular rollout from single line to multi-plant scale",
      "Direct engineering desk based in Mumbai, serving nationwide",
    ],
    href: "/about",
    cta: "About Salvin & Our Vision",
    icon: ShieldCheck,
  },
];

export default function HomeExploreTabs() {
  const [activeId, setActiveId] = useState("products");
  const current = EXPLORE_ITEMS.find((item) => item.id === activeId) ?? EXPLORE_ITEMS[0];
  const CurrentIcon = current.icon;

  return (
    <section className="bg-[#F7F9FB] py-20 sm:py-24 text-[#133C55] bg-tech-grid-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Cpu className="h-3.5 w-3.5" />
              Explore Salvin
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl lg:text-5xl">
              One Partner Across Every Capability
            </h2>
          </div>

          {/* Segmented Pill Control */}
          <div
            role="tablist"
            aria-label="Explore Salvin sections"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#386FA4]/20 bg-white p-1.5 shadow-sm shadow-[#133C55]/5"
          >
            {EXPLORE_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#133C55] text-white shadow-sm"
                      : "text-[#133C55]/75 hover:bg-[#EAF4FF]/70 hover:text-[#133C55]"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#59A5D8]" : "text-[#386FA4]"}`} />
                  {item.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Split Panel */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#386FA4]/20 bg-white shadow-xl shadow-[#133C55]/8">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Image Half */}
            <div className="relative min-h-[260px] bg-[#133C55] sm:min-h-[340px] lg:col-span-5 lg:min-h-[420px]">
              <Image
                key={current.image}
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2D40]/85 via-[#0E2D40]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-[#EAF4FF]/20 bg-[#0E2D40]/80 px-4 py-3 backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#59A5D8]/20 text-[#59A5D8]">
                  <CurrentIcon className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#59A5D8]">
                    {current.tab}
                  </div>
                  <div className="text-xs font-semibold text-white">
                    {current.badge}
                  </div>
                </div>
              </div>
            </div>

            {/* Content Half */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <div className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#386FA4]">
                  {current.badge}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#133C55] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#133C55]/80 sm:text-base">
                  {current.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-[#386FA4]/15 pt-6 sm:grid-cols-2">
                  {current.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#133C55]/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#386FA4]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAF4FF] pt-6">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#133C55] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#133C55]/15 hover:bg-[#386FA4] transition"
                >
                  {current.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="font-mono-tech text-xs text-[#133C55]/55">
                  Salvin Intelligence Technologies
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
