"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useQuoteModal } from "./QuoteModalContext";

export function HeroActionButtons({ centered = false, className = "", variant = "light" }) {
  const { openModal } = useQuoteModal();
  const isDark = variant === "dark";

  return (
    <div
      className={`mt-6 flex flex-wrap items-center gap-3.5 ${
        centered ? "justify-center" : ""
      } ${className}`}
    >
      <Link
        href="/solutions#audit-modules"
        className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-lg transition ${
          isDark
            ? "bg-[#59A5D8] text-[#0E2D40] shadow-black/25 hover:bg-[#EAF4FF]"
            : "bg-[#133C55] text-white shadow-[#133C55]/20 hover:bg-[#386FA4]"
        }`}
      >
        <Sparkles className={`h-4 w-4 ${isDark ? "text-[#0E2D40]" : "text-[#59A5D8]"}`} />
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
        className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition cursor-pointer ${
          isDark
            ? "border-[#EAF4FF]/30 bg-[#133C55]/70 text-white backdrop-blur-md hover:border-[#59A5D8] hover:bg-[#133C55]"
            : "border-[#386FA4]/35 bg-white text-[#133C55] shadow-xs hover:border-[#386FA4] hover:bg-[#EAF4FF]"
        }`}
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
