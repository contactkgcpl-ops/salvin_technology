"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useQuoteModal } from "./QuoteModalContext";

export function HeroActionButtons({ centered = false, className = "" }) {
  const { openModal } = useQuoteModal();

  return (
    <div
      className={`mt-6 flex flex-wrap items-center gap-3.5 ${
        centered ? "justify-center" : ""
      } ${className}`}
    >
      <Link
        href="/solutions#audit-modules"
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 transition"
      >
        <Sparkles className="h-4 w-4" />
        Explore 32 Audit Modules
        <ArrowRight className="h-4 w-4" />
      </Link>
      <button
        onClick={() =>
          openModal({
            title: "Request a Demo / Get a Quote",
            interest: "Full Salvin Industrial Technology Consultation",
          })
        }
        className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-white hover:border-cyan-400/70 hover:bg-slate-800 transition cursor-pointer"
      >
        Request a Demo / Get a Quote
      </button>
    </div>
  );
}

export function EnquiryButton({ label, title, interest, className }) {
  const { openModal } = useQuoteModal();
  return (
    <button
      onClick={() => openModal({ title, interest })}
      className={className}
    >
      {label}
    </button>
  );
}
