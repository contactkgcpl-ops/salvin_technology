"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useQuoteModal } from "./QuoteModalContext";

export default function FinalCtaBanner() {
  const { openModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden border-t border-[#386FA4]/15 bg-gradient-to-br from-white via-[#F7F9FB] to-[#EAF4FF] py-20 sm:py-24 text-[#133C55]">
      <Image
        src="/images/cta-predictive-ai.jpg"
        alt="Industrial AI predictive analytics over smart factory equipment"
        fill
        sizes="100vw"
        className="object-cover opacity-[0.06]"
      />
      <div className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-70" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-4 py-1.5 text-xs font-mono-tech font-semibold uppercase tracking-[0.2em] text-[#386FA4]">
          SALVIN INTELLIGENCE TECHNOLOGIES
        </div>

        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-5xl">
          READY TO TRANSFORM YOUR INDUSTRY?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base text-[#133C55]/75 sm:text-lg">
          Let&apos;s build a smarter, more connected and more intelligent manufacturing future together.
        </p>

        <div className="mt-4 font-mono-tech text-sm font-semibold tracking-wider text-[#386FA4]">
          Engineering Industrial Intelligence.
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() =>
              openModal({
                title: "Let's Connect — Industrial Transformation Enquiry",
                interest: "Smart Factory & Industrial Intelligence Consultation",
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#133C55] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-[#133C55]/20 hover:bg-[#386FA4] transition cursor-pointer"
          >
            Let&apos;s Connect
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
