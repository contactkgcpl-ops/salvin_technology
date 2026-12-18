"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";
import { NAV_ITEMS } from "@/data/salvinData";
import { useQuoteModal } from "./QuoteModalContext";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useQuoteModal();

  return (
    <header
      className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060A13]/95 backdrop-blur-xl"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3 shrink-0">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-slate-900 shadow-lg shadow-cyan-950/50">
            <Cpu className="h-5 w-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <div className="leading-tight whitespace-nowrap">
            <div className="font-display text-base font-bold tracking-wider text-white">
              SALVIN
            </div>
            <div className="font-mono-tech text-[10px] tracking-[0.16em] text-cyan-400">
              INTELLIGENCE TECHNOLOGIES
            </div>
          </div>
        </Link>

        {/* Desktop Nav — single-line links with clean hover subtitle popover */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative rounded-lg px-2.5 xl:px-3.5 py-2 text-[13px] font-semibold tracking-wide whitespace-nowrap transition-colors ${
                  active
                    ? "bg-cyan-500/12 text-cyan-300 border-b-2 border-cyan-400 rounded-b-none"
                    : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                <span>{item.label}</span>

                {/* Hover subtitle tooltip */}
                <span className="pointer-events-none absolute left-1/2 top-full z-50 mt-2.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700/90 bg-[#0B1221] px-2.5 py-1 text-[10px] font-mono-tech text-cyan-300 opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100">
                  {item.subtitle}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() =>
              openModal({
                title: "Request a Demo / Get a Quote",
                interest: "Salvin Industrial Intelligence Platform",
              })
            }
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 xl:px-4 py-2.5 text-[11px] font-bold tracking-wider text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition cursor-pointer"
          >
            <span className="hidden xl:inline">REQUEST A DEMO / GET A QUOTE</span>
            <span className="xl:hidden">REQUEST DEMO / QUOTE</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:border-cyan-500/40 hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#080E1A] px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 ${
                  active
                    ? "bg-cyan-500/15 border border-cyan-500/30 text-cyan-300"
                    : "text-slate-200 hover:bg-slate-800/70"
                }`}
              >
                <span className="text-sm font-semibold">{item.label}</span>
                <span className="text-xs text-slate-400">{item.subtitle}</span>
              </Link>
            );
          })}
          <button
            onClick={() => {
              setMobileOpen(false);
              openModal({
                title: "Request a Demo / Get a Quote",
                interest: "Salvin Industrial Intelligence Platform",
              });
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-xs font-bold tracking-wider text-white"
          >
            REQUEST A DEMO / GET A QUOTE
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
