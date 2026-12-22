"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const WORK_SLIDES = [
  {
    id: "smart-factory",
    category: "Smart Factory Integration",
    title: "Connected Production Floors & Digital Twin Visibility",
    description:
      "End-to-end Industry 4.0 & 5.0 factory integration combining live machine telemetry, digital twin oversight, and robotic production cells.",
    image: "/images/hero-smart-factory.jpg",
    alt: "Connected smart manufacturing floor with robotic automation and digital twin monitoring",
    href: "/solutions",
    cta: "Explore Solutions",
    tags: ["Automation 4.0 & 5.0", "Digital Twin"],
  },
  {
    id: "control-panels",
    category: "Electrical & Panel Engineering",
    title: "MCC, PCC & Custom PLC Control Panels",
    description:
      "Standards-compliant electrical design, panel fabrication, industrial wiring, FAT/SAT testing, and on-site commissioning for plant lines.",
    image: "/images/control-panel-engineering.jpg",
    alt: "Custom engineered industrial electrical and PLC control panels",
    href: "/services#electrical-control",
    cta: "View Panel Services",
    tags: ["MCC & PCC Panels", "FAT / SAT Tested"],
  },
  {
    id: "control-room",
    category: "Command & Monitoring",
    title: "Centralized Plant Control Rooms & Live MIS",
    description:
      "Unified multi-line dashboards surfacing shift output, unit cost variance, utilities, and equipment health in one executive command view.",
    image: "/images/ecosystem-control-room.jpg",
    alt: "Centralized factory control room displaying real-time manufacturing KPIs",
    href: "/solutions#audit-modules",
    cta: "Explore 32 Modules",
    tags: ["SCADA & MIS", "Multi-Plant View"],
  },
  {
    id: "robotics",
    category: "Machine & Robotic Automation",
    title: "High-Speed Robotics & Packaging Automation",
    description:
      "Turnkey robotic cells, packaging line synchronization, automated material handling, and legacy machinery retrofits built for higher OEE.",
    image: "/images/vertical-automation-robotics.jpg",
    alt: "Industrial robotic arms executing high-precision automated assembly",
    href: "/products#automation",
    cta: "View Automation",
    tags: ["Robotics", "Line Retrofits"],
  },
  {
    id: "plc-hardware",
    category: "PLC, HMI & Smart Hardware",
    title: "PLC Programming, Touch HMIs & Field Sensors",
    description:
      "Salvin-manufactured displays, controllers, and IoT hardware paired with authorized OEM PLC, HMI, VFD, and servo engineering.",
    image: "/images/vertical-hardware-plc.jpg",
    alt: "Industrial PLC controllers, touchscreen HMIs, and automation hardware",
    href: "/products#hardware",
    cta: "View Hardware",
    tags: ["PLC & HMI", "OEM + Salvin"],
  },
  {
    id: "iot-ai",
    category: "IoT & Predictive Analytics",
    title: "Machine Connectivity & AI-Assisted Maintenance",
    description:
      "Edge telemetry gateways capturing vibration, energy, and cycle signatures for proactive anomaly detection and reduced unplanned downtime.",
    image: "/images/cta-predictive-ai.jpg",
    alt: "Predictive AI analytics and industrial IoT telemetry overlay on factory assets",
    href: "/services#iot",
    cta: "Explore IoT Services",
    tags: ["Edge Gateways", "Predictive AI"],
  },
];

const AUTO_INTERVAL_MS = 4500;

export default function HomeWorkCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const swipeStartX = useRef(null);

  const total = WORK_SLIDES.length;
  const current = WORK_SLIDES[activeIndex];

  const goTo = (index) => {
    setActiveIndex((index + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePointerDown = (e) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (swipeStartX.current === null) return;
    const deltaX = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (deltaX > 50) goPrev();
    else if (deltaX < -50) goNext();
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") goNext();
    else if (e.key === "ArrowLeft") goPrev();
  };

  return (
    <section
      id="our-work"
      className="scroll-mt-20 border-b border-[#386FA4]/15 bg-white py-20 sm:py-24 text-[#133C55]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
              <Camera className="h-3.5 w-3.5" />
              Our Work Showcase
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl lg:text-5xl">
              Engineering &amp; Automation in Action
            </h2>
            <p className="mt-3 text-base text-[#133C55]/75 sm:text-lg">
              Explore our deployments spanning smart factory floors, custom control panels, IoT telemetry, and turnkey automation systems.
            </p>
          </div>

          {/* Slide Counter & Arrow Controls */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-mono-tech text-sm font-bold tracking-wider text-[#386FA4]">
              {String(activeIndex + 1).padStart(2, "0")}{" "}
              <span className="text-[#133C55]/30">/ {String(total).padStart(2, "0")}</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#386FA4]/25 bg-[#F7F9FB] text-[#133C55] transition-all hover:border-[#133C55] hover:bg-[#133C55] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#386FA4]/25 bg-[#F7F9FB] text-[#133C55] transition-all hover:border-[#133C55] hover:bg-[#133C55] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Cinematic Carousel Frame */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Salvin engineering and automation work showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative mt-10 h-[360px] w-full overflow-hidden rounded-3xl border border-[#386FA4]/20 bg-neutral-900 shadow-xl shadow-black/10 select-none focus:outline-none focus:ring-2 focus:ring-[#59A5D8] sm:h-[440px] lg:h-[500px]"
        >
          {/* Crossfading Slides */}
          {WORK_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  isActive ? "z-10 opacity-100 scale-100" : "z-0 opacity-0 scale-105 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-center"
                />
                {/* Subtle Neutral Bottom Scrim for Crisp Text Readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                />
              </div>
            );
          })}

          {/* Overlay Caption & Action */}
          <div className="relative z-20 flex h-full flex-col justify-between p-6 sm:p-9 lg:p-12">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#59A5D8]" />
                {current.category}
              </span>
              <div className="hidden items-center gap-2 sm:flex">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/25 bg-black/45 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Content */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl font-bold leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.5)] sm:text-3xl lg:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.55)] sm:text-base">
                  {current.description}
                </p>
              </div>

              <Link
                href={current.href}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#59A5D8] px-5 py-3 text-sm font-bold text-[#0E2D40] shadow-lg shadow-black/20 transition hover:bg-[#EAF4FF] lg:self-auto"
              >
                {current.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Left / Right Edge Quick-Tap Buttons */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous work image"
            className="hidden md:flex absolute left-4 top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/70 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next work image"
            className="hidden md:flex absolute right-4 top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/70 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Minimal Slide Dot Indicators */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {WORK_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`View slide ${idx + 1}: ${slide.title}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-7 bg-[#133C55]"
                    : "w-2 bg-[#386FA4]/30 hover:bg-[#386FA4]/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
