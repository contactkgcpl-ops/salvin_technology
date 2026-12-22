"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import {
  COMPANY_INFO,
  FOOTER_LINKS,
  PRODUCT_DIVISIONS,
} from "@/data/salvinData";
import { useQuoteModal } from "./QuoteModalContext";
import LinkedInIcon from "./LinkedInIcon";

export default function Footer() {
  const { openModal } = useQuoteModal();

  return (
    <footer className="border-t border-[#386FA4]/35 bg-[#0E2D40] text-[#EAF4FF]/85">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex flex-col items-start gap-2">
              <Link href="/" className="inline-flex items-center">
                <Image
                  src="/images/salvin_logo.webp"
                  alt={COMPANY_INFO.brandFull}
                  width={156}
                  height={58}
                  className="h-9 w-auto object-contain brightness-0 invert"
                />
              </Link>
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#59A5D8]">
                {COMPANY_INFO.tagline}
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#EAF4FF]/75">
              Integrating Industrial Software, Hardware Engineering, IoT Connectivity, and Automation 4.0 &amp; 5.0 to help modern factories measure, monitor, analyse, and intelligently control every operation.
            </p>
            <div className="space-y-1.5 pt-1 text-xs text-[#EAF4FF]/80">
              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-center gap-2 hover:text-[#59A5D8] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#59A5D8] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={COMPANY_INFO.telHref}
                className="flex items-center gap-2 hover:text-[#59A5D8] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#59A5D8] shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={COMPANY_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-[#59A5D8] transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-[#59A5D8] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </a>
              <a
                href={COMPANY_INFO.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#59A5D8] transition-colors"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[#59A5D8] shrink-0" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Footer Link Columns */}
          <div className="lg:col-span-4 lg:px-4 grid grid-cols-2 gap-8 content-start">
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#59A5D8] mb-3">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.company.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group relative inline-block pb-0.5 text-[#EAF4FF]/80 hover:text-white transition-colors"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-[#59A5D8] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#59A5D8] mb-3">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.offerings.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group relative inline-block pb-0.5 text-[#EAF4FF]/80 hover:text-white transition-colors"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-[#59A5D8] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Four Divisions */}
          <div className="lg:col-span-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#59A5D8] mb-3">
              Four Technology Divisions
            </h3>
            <div className="space-y-1.5">
              {PRODUCT_DIVISIONS.map((div) => (
                <Link
                  key={div.number}
                  href={div.href}
                  className="flex items-center justify-between rounded-lg border border-[#386FA4]/35 bg-[#133C55]/85 px-3.5 py-2 hover:border-[#59A5D8]/60 hover:bg-[#133C55] transition"
                >
                  <div className="text-xs font-semibold text-white truncate pr-2">
                    <span className="font-mono-tech text-[#59A5D8] mr-1.5">
                      {div.number}
                    </span>
                    {div.title}
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#59A5D8]/70 shrink-0" />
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
              className="mt-2.5 w-full rounded-lg border border-[#59A5D8]/50 bg-[#386FA4]/30 py-2 text-xs font-semibold uppercase tracking-wider text-[#EAF4FF] hover:bg-[#59A5D8] hover:text-[#133C55] transition cursor-pointer"
            >
              Let&apos;s Connect — Request a Demo
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#386FA4]/25 pt-4 text-xs text-[#EAF4FF]/60">
          <div>
            © 2026 Salvin Intelligence Technologies. All rights reserved.
          </div>
          <div className="font-mono-tech text-[#EAF4FF]/75">
            {COMPANY_INFO.subTagline}
          </div>
        </div>
      </div>
    </footer>
  );
}
