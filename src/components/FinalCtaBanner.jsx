"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { useQuoteModal } from "./QuoteModalContext";

export default function FinalCtaBanner() {
  const { openModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden border-t border-[#386FA4]/30 bg-[#0E2D40] py-20 sm:py-24 text-white">
      <Image
        src="/images/cta-predictive-ai.jpg"
        alt="Industrial AI predictive analytics over smart factory equipment"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-[0.14]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0E2D40]/95 via-[#133C55]/85 to-[#0E2D40]/95" />
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#59A5D8]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#133C55]/90 px-4 py-1.5 text-xs font-mono-tech font-semibold uppercase tracking-[0.2em] text-[#59A5D8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#59A5D8]" />
          SALVIN INTELLIGENCE TECHNOLOGIES
        </div>

        <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
          Ready to Transform Your Manufacturing Operations?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#EAF4FF]/80 sm:text-lg">
          Let&apos;s build a smarter, more connected, and more profitable factory—backed by integrated software, hardware, IoT, and Automation 4.0 &amp; 5.0.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              openModal({
                title: "Let's Connect — Industrial Transformation Enquiry",
                interest: "Smart Factory & Industrial Intelligence Consultation",
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#59A5D8] px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#0E2D40] shadow-xl shadow-black/25 hover:bg-[#EAF4FF] transition cursor-pointer"
          >
            Request a Demo / Quote
            <ArrowRight className="h-4 w-4" />
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-[#59A5D8]/45 bg-[#133C55]/75 px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#EAF4FF] hover:border-[#EAF4FF] hover:bg-[#133C55] transition"
          >
            <PhoneCall className="h-4 w-4 text-[#59A5D8]" />
            Contact Engineering Desk
          </Link>
        </div>

        <div className="mt-7 font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#59A5D8]/90">
          Engineering Industrial Intelligence.
        </div>
      </div>
    </section>
  );
}
