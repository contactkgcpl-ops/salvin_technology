"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Cpu,
  Layers,
  Radio,
} from "lucide-react";

const STACK_LAYERS = [
  {
    id: "hardware",
    step: "01",
    label: "Hardware & PLCs",
    detail: "Salvin displays, controllers, control panels & OEM PLC/HMI sensors.",
    href: "/products#hardware",
    icon: Cpu,
    z: 0,
    badge: "SHOP FLOOR",
  },
  {
    id: "iot",
    step: "02",
    label: "IoT & Telemetry",
    detail: "Edge gateways streaming real-time machine, utility & energy signals.",
    href: "/services#iot",
    icon: Radio,
    z: 68,
    badge: "CONNECTIVITY",
  },
  {
    id: "software",
    step: "03",
    label: "32 Audit Modules",
    detail: "Production yield, unit costing, quality, maintenance & AI MIS CRM.",
    href: "/solutions#audit-modules",
    icon: Layers,
    z: 136,
    badge: "INTELLIGENCE",
  },
  {
    id: "automation",
    step: "04",
    label: "Automation 4.0 & 5.0",
    detail: "Adaptive control, collaborative robotics & unified plant dashboards.",
    href: "/solutions#automation-4-5",
    icon: Bot,
    z: 204,
    badge: "AUTONOMOUS",
  },
];

const DEFAULT_ROT = { x: 66, z: -34 };

export default function Hero3DStack() {
  const [activeId, setActiveId] = useState("automation");
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState(DEFAULT_ROT);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startRotX: DEFAULT_ROT.x,
    startRotZ: DEFAULT_ROT.z,
    moved: false,
  });

  const activeLayer = STACK_LAYERS.find((l) => l.id === activeId) ?? STACK_LAYERS[3];
  const ActiveIcon = activeLayer.icon;

  // Continuous smooth 360° auto-orbit loop (pauses only while user drags)
  useEffect(() => {
    if (isDragging) return;
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setRotation((prev) => ({ ...prev, z: prev.z + dt * 20 }));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isDragging]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startRotX: rotation.x,
      startRotZ: rotation.z,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }

    const nextZ = dragRef.current.startRotZ - dx * 0.55;
    const nextX = Math.max(12, Math.min(86, dragRef.current.startRotX - dy * 0.4));
    setRotation({ x: nextX, z: nextZ });
  };

  const handlePointerUp = (e) => {
    if (dragRef.current.active) {
      dragRef.current.active = false;
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleLayerSelect = (id) => {
    if (dragRef.current.moved) return;
    setActiveId(id);
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Subtle Cool Ambient Glow Behind Dark Stack on White Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#386FA4]/15 blur-[80px] sm:h-80 sm:w-80"
      />

      {/* Interactive 360° Drag Perspective Stage */}
      <div
        role="application"
        aria-label="Interactive 360 degree Salvin 3D technology stack. Drag to rotate."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex h-[290px] w-full items-center justify-center touch-none sm:h-[325px] lg:h-[340px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ perspective: "1300px" }}
      >
        <div className={`${isDragging ? "" : "hero-3d-float"} relative scale-[0.7] sm:scale-[0.82] lg:scale-[0.88]`}>
          {/* Isometric / Full-Orbit World */}
          <div
            className="relative h-[220px] w-[220px]"
            style={{
              transformStyle: "preserve-3d",
              transform: `translateY(72px) rotateX(${rotation.x}deg) rotateZ(${rotation.z}deg)`,
              transition: "none",
            }}
          >
            {/* Single Clean Circular Base Pedestal with Soft Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-16 rounded-full border border-[#133C55]/20"
              style={{
                transform: "translateZ(-14px)",
                background:
                  "radial-gradient(circle, rgba(14, 45, 64, 0.22) 0%, rgba(19, 60, 85, 0.12) 55%, rgba(234, 244, 255, 0.25) 100%)",
                boxShadow:
                  "0 18px 42px rgba(6, 20, 30, 0.34), 0 6px 16px rgba(14, 45, 64, 0.22)",
              }}
            />

            {/* Rich Realistic Multi-Layer Floor Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-20 rounded-full"
              style={{
                transform: "translateZ(-44px)",
                background:
                  "radial-gradient(ellipse at center, rgba(6, 20, 30, 0.42) 0%, rgba(14, 45, 64, 0.24) 38%, rgba(14, 45, 64, 0.08) 62%, rgba(14, 45, 64, 0) 80%)",
                filter: "blur(24px)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-[42px]"
              style={{
                transform: "translateZ(-32px)",
                background:
                  "radial-gradient(ellipse at center, rgba(4, 14, 22, 0.58) 0%, rgba(10, 30, 44, 0.34) 46%, rgba(14, 45, 64, 0.08) 74%, rgba(14, 45, 64, 0) 88%)",
                filter: "blur(14px)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 rounded-[28px]"
              style={{
                transform: "translateZ(-22px)",
                background:
                  "radial-gradient(ellipse at center, rgba(2, 10, 16, 0.62) 0%, rgba(6, 20, 30, 0.34) 58%, rgba(6, 20, 30, 0) 85%)",
                filter: "blur(8px)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-[22px] bg-[#04101A]/55 blur-md"
              style={{ transform: "translateZ(-16px)" }}
            />

            {/* 4 Vertical 3D Data Conduit Pillars connecting all layers */}
            {[
              "top-3 left-3",
              "top-3 right-3",
              "bottom-3 left-3",
              "bottom-3 right-3",
            ].map((pos, idx) => (
              <div
                key={pos}
                aria-hidden="true"
                className={`pointer-events-none absolute ${pos} h-1.5 w-1.5 rounded-full bg-[#59A5D8]`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className="h-px origin-left bg-gradient-to-r from-[#59A5D8]/90 via-[#EAF4FF]/55 to-[#59A5D8]/90"
                  style={{
                    width: "204px",
                    transform: "rotateY(-90deg)",
                    boxShadow: "0 0 8px rgba(89, 165, 216, 0.6)",
                  }}
                />
                {/* Traveling data node dot */}
                <span
                  className="hero-3d-pulse-dot absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#EAF4FF] shadow-[0_0_10px_#59A5D8]"
                  style={{ animationDelay: `${idx * 0.55}s` }}
                />
              </div>
            ))}

            {/* Stacked Dark 3D Glass Slabs */}
            {STACK_LAYERS.map((layer, idx) => {
              const Icon = layer.icon;
              const isSelected = activeId === layer.id;
              const extraLift = isSelected ? 10 : 0;
              const isTop = idx === STACK_LAYERS.length - 1;

              return (
                <button
                  key={layer.id}
                  type="button"
                  onMouseEnter={() => {
                    if (!isDragging) setActiveId(layer.id);
                  }}
                  onFocus={() => setActiveId(layer.id)}
                  onClick={() => handleLayerSelect(layer.id)}
                  aria-label={`${layer.label}: ${layer.detail}`}
                  className={`group absolute inset-0 rounded-[26px] border text-left transition-all duration-500 ease-out ${
                    isDragging ? "cursor-grabbing" : "cursor-grab"
                  } ${
                    isSelected
                      ? "border-[#59A5D8] bg-gradient-to-br from-[#1B4F70]/96 via-[#133C55]/95 to-[#0E2D40]/96 shadow-[0_0_32px_rgba(89,165,216,0.38)]"
                      : "border-[#59A5D8]/40 bg-gradient-to-br from-[#133C55]/88 via-[#0E2D40]/88 to-[#081C28]/92 hover:border-[#59A5D8]/80"
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `translateZ(${layer.z + extraLift}px)`,
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {/* Multi-Plane Extruded 3D Thickness (Crisp from all 360° angles) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[26px] border ${
                      isSelected
                        ? "border-[#59A5D8]/60 bg-[#0A2231]/95"
                        : "border-[#386FA4]/50 bg-[#071924]/92"
                    }`}
                    style={{ transform: "translateZ(-5px)" }}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[26px] border ${
                      isSelected
                        ? "border-[#59A5D8]/35 bg-[#05141F]/95"
                        : "border-[#386FA4]/30 bg-[#04101A]/92"
                    }`}
                    style={{ transform: "translateZ(-10px)" }}
                  />

                  {/* Subtle Inner Engineering Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[26px] opacity-35"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(234,244,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(234,244,255,0.16) 1px, transparent 1px)",
                      backgroundSize: "22px 22px",
                    }}
                  />

                  {/* Layer Surface Details */}
                  <div className="relative flex h-full w-full flex-col justify-between p-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono-tech text-[9px] font-bold tracking-widest ${
                          isSelected
                            ? "bg-[#59A5D8] text-[#0E2D40]"
                            : "border border-[#59A5D8]/35 bg-[#0E2D40]/90 text-[#59A5D8]"
                        }`}
                      >
                        {layer.step}
                      </span>
                      <span className="font-mono-tech text-[8px] font-semibold uppercase tracking-[0.2em] text-[#EAF4FF]/70">
                        {layer.badge}
                      </span>
                    </div>

                    {/* Visual Center Accent per Layer */}
                    {isTop ? (
                      <div className="flex flex-1 items-center justify-center">
                        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#59A5D8]/75 bg-[#59A5D8]/18 shadow-[0_0_24px_rgba(89,165,216,0.35)]">
                          <span
                            aria-hidden="true"
                            className="absolute -inset-2 rounded-3xl border border-[#59A5D8]/35"
                          />
                          <Icon className="h-7 w-7 text-[#EAF4FF]" />
                        </div>
                      </div>
                    ) : idx === 2 ? (
                      <div className="my-auto flex items-end gap-1.5 px-1">
                        {[38, 62, 50, 84, 70, 94, 78].map((h, barIdx) => (
                          <span
                            key={barIdx}
                            className={`flex-1 rounded-t-sm transition-all ${
                              isSelected ? "bg-[#59A5D8]" : "bg-[#59A5D8]/55"
                            }`}
                            style={{ height: `${Math.round(h * 0.56)}px` }}
                          />
                        ))}
                      </div>
                    ) : idx === 1 ? (
                      <div className="my-auto flex items-center justify-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#59A5D8]/55 bg-[#59A5D8]/12">
                          <Icon className="h-4 w-4 text-[#59A5D8]" />
                        </span>
                        <div className="flex-1 space-y-1.5">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#59A5D8]/25">
                            <div className="h-full w-4/5 rounded-full bg-[#59A5D8]" />
                          </div>
                          <div className="h-1.5 w-3/4 overflow-hidden rounded-full bg-[#59A5D8]/25">
                            <div className="h-full w-3/5 rounded-full bg-[#EAF4FF]/75" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="my-auto grid grid-cols-4 gap-1.5">
                        {Array.from({ length: 8 }).map((_, cellIdx) => (
                          <span
                            key={cellIdx}
                            className={`h-5 rounded border ${
                              cellIdx % 3 === 0
                                ? "border-[#59A5D8]/75 bg-[#59A5D8]/30"
                                : "border-[#386FA4]/55 bg-[#0E2D40]/80"
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-display text-xs font-bold tracking-wide text-white">
                        {layer.label}
                      </span>
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          isSelected
                            ? "bg-[#59A5D8] shadow-[0_0_8px_#59A5D8]"
                            : "bg-[#59A5D8]/45"
                        }`}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dark Theme Layer Readout Card */}
      <div className="relative z-10 mt-2 w-full max-w-md rounded-2xl border border-[#386FA4]/45 bg-[#0E2D40] p-3.5 sm:p-4 shadow-2xl shadow-[#0E2D40]/25">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#59A5D8]/40 bg-[#133C55] text-[#59A5D8]">
              <ActiveIcon className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#59A5D8]">
                  LAYER {activeLayer.step}
                </span>
                <span className="text-[10px] text-[#EAF4FF]/35">•</span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#EAF4FF]/65">
                  {activeLayer.badge}
                </span>
              </div>
              <div className="mt-0.5 font-display text-sm font-bold text-white sm:text-base">
                {activeLayer.label}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#EAF4FF]/75">
                {activeLayer.detail}
              </p>
            </div>
          </div>
          <Link
            href={activeLayer.href}
            aria-label={`Explore ${activeLayer.label}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#59A5D8]/40 bg-[#133C55] text-[#59A5D8] transition-colors hover:bg-[#59A5D8] hover:text-[#0E2D40]"
          >
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mini Dark Layer Selector Pills */}
        <div className="mt-3 flex items-center gap-1.5 border-t border-[#386FA4]/35 pt-3">
          {STACK_LAYERS.map((layer) => {
            const active = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={`flex-1 rounded-md px-2 py-1 font-mono-tech text-[10px] font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#59A5D8] text-[#0E2D40]"
                    : "bg-[#133C55]/80 text-[#EAF4FF]/70 hover:bg-[#1B4F70] hover:text-white"
                }`}
              >
                {layer.step}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
