"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useQuoteModal } from "./QuoteModalContext";

export default function FinalCtaBanner() {
  const { openModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden bg-[#050912] py-20 sm:py-24 text-white">
      <Image
        src="/images/cta-predictive-ai.jpg"
        alt="Industrial AI predictive analytics over smart factory equipment"
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050912] via-[#050912]/85 to-[#050912]/65" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 text-xs font-mono-tech uppercase tracking-[0.2em] text-cyan-300">
          SALVIN INTELLIGENCE TECHNOLOGIES
        </div>

        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          READY TO TRANSFORM YOUR INDUSTRY?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
          Let&apos;s build a smarter, more connected and more intelligent manufacturing future together.
        </p>

        <div className="mt-4 font-mono-tech text-sm font-semibold tracking-wider text-cyan-400">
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
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 transition cursor-pointer"
          >
            Let&apos;s Connect
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
