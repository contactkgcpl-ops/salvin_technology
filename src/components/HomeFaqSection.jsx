"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { HOME_FAQS } from "@/data/salvinData";
import { useQuoteModal } from "./QuoteModalContext";

export default function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const { openModal } = useQuoteModal();

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-[#386FA4]/15 bg-white py-20 sm:py-24 text-[#133C55]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header — matches other homepage sections */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#59A5D8]/45 bg-[#EAF4FF] px-3.5 py-1 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4]">
            <HelpCircle className="h-3.5 w-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#133C55] sm:text-4xl lg:text-5xl">
            Clear Answers on Salvin Platforms &amp; Engineering
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#133C55]/75 sm:text-lg">
            Everything you need to know about our 32 Industrial Audit Modules, Salvin-manufactured and OEM hardware, IoT retrofits, and turnkey automation projects.
          </p>
        </div>

        {/* Aligned Two-Column Content */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Interactive Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `home-faq-panel-${idx}`;
              const buttonId = `home-faq-btn-${idx}`;

              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-all duration-300 ease-out ${
                    isOpen
                      ? "border-[#386FA4]/55 bg-[#EAF4FF]/45 shadow-sm shadow-[#133C55]/5"
                      : "border-[#386FA4]/20 bg-[#F7F9FB] hover:border-[#386FA4]/50 hover:bg-white"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(idx)}
                    className="flex w-full items-start justify-between gap-4 px-5 py-5 sm:px-6 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-6 w-7 shrink-0 items-center font-mono-tech text-xs font-bold text-[#386FA4]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-base sm:text-lg font-bold leading-6 text-[#133C55]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-out ${
                        isOpen
                          ? "border-[#133C55] bg-[#133C55] text-white"
                          : "border-[#386FA4]/25 bg-white text-[#386FA4]"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ease-out ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <span className="w-7 shrink-0" aria-hidden="true" />
                            <p className="text-sm sm:text-base leading-relaxed text-[#133C55]/80">
                              {item.answer}
                            </p>
                          </div>
                          <span className="w-7 shrink-0" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Guidance Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#386FA4]/20 bg-[#F7F9FB] p-6 sm:p-7">
              <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#386FA4]">
                Need Technical Guidance?
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#133C55]">
                Speak With Our Engineering Desk
              </h3>
              <p className="mt-2 text-sm text-[#133C55]/80 leading-relaxed">
                Have a specific plant architecture, PLC brand, or audit requirement? Our software and automation engineers can walk you through the right deployment plan.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openModal({
                      title: "Technical Enquiry — Ask Our Specialists",
                      interest: "Industrial Software, Hardware & Automation Consultation",
                    })
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#133C55] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#386FA4] transition cursor-pointer"
                >
                  Ask a Specialist
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#386FA4]/30 bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#133C55] hover:border-[#386FA4] hover:bg-[#EAF4FF] transition"
                >
                  Visit Contact Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
