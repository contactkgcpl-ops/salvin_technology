"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import {
  COMPANY_INFO,
  FOOTER_LINKS,
  PRODUCT_DIVISIONS,
} from "@/data/salvinData";
import { useQuoteModal } from "./QuoteModalContext";

export default function Footer() {
  const { openModal } = useQuoteModal();

  return (
    <footer className="border-t border-slate-800/90 bg-[#050810] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/10">
                <Cpu className="h-5 w-5 text-cyan-400" />
              </div>
              <div>
                <div className="font-display text-lg font-bold tracking-wider text-white">
                  {COMPANY_INFO.brandFull}
                </div>
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-cyan-400">
                  {COMPANY_INFO.tagline}
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Integrating Industrial Software, Hardware Engineering, IoT Connectivity, and Automation 4.0 &amp; 5.0 to help modern factories measure, monitor, analyse, and intelligently control every operation.
            </p>
            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-cyan-400" />
                <span>{COMPANY_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-cyan-400" />
                <span>{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                <span>{COMPANY_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Footer Navigation Links */}
          <div className="lg:col-span-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-cyan-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Four Divisions */}
          <div className="lg:col-span-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-4">
              Four Technology Divisions
            </h3>
            <div className="space-y-2.5">
              {PRODUCT_DIVISIONS.map((div) => (
                <Link
                  key={div.number}
                  href={div.href}
                  className="flex items-start justify-between rounded-lg border border-slate-800/80 bg-slate-900/40 px-3.5 py-2.5 hover:border-cyan-500/40 transition"
                >
                  <div>
                    <div className="text-xs font-semibold text-white">
                      <span className="font-mono-tech text-cyan-400 mr-1.5">
                        {div.number}
                      </span>
                      {div.title}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {div.subtitle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 shrink-0 mt-0.5" />
                </Link>
              ))}
            </div>
            <button
              onClick={() =>
                openModal({
                  title: "Schedule a Technology Consultation",
                  interest: "Integrated Smart Factory Ecosystem",
                })
              }
              className="mt-4 w-full rounded-lg border border-cyan-500/40 bg-cyan-500/10 py-2.5 text-xs font-semibold uppercase tracking-wider text-cyan-300 hover:bg-cyan-500/20 transition cursor-pointer"
            >
              Let&apos;s Connect — Request a Demo
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500">
          <div>
            © 2026 Salvin Intelligence Technologies. All rights reserved.
          </div>
          <div className="font-mono-tech text-slate-400">
            {COMPANY_INFO.subTagline}
          </div>
        </div>
      </div>
    </footer>
  );
}
