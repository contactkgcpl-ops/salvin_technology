"use client";

import React, { createContext, useContext, useState } from "react";
import { X, CheckCircle2, ArrowRight, Building2, Mail, Phone, Cpu } from "lucide-react";
import { COMPANY_INFO, buildEnquiryWhatsAppUrl } from "@/data/salvinData";

const QuoteModalContext = createContext({
  openModal: () => {},
  closeModal: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}

export function QuoteModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [contextTitle, setContextTitle] = useState("Request a Demo / Get a Quote");
  const [selectedInterest, setSelectedInterest] = useState("32 Industrial Audit Modules");
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "Food & Beverage",
    notes: "",
  });

  const openModal = ({ title, interest } = {}) => {
    setContextTitle(title || "Request a Demo / Get a Quote");
    setSelectedInterest(interest || "32 Industrial Audit Modules");
    setSubmitted(false);
    setWhatsappUrl("");
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = buildEnquiryWhatsAppUrl({
      source: contextTitle,
      name: formState.name,
      company: formState.company,
      email: formState.email,
      phone: formState.phone,
      interest: selectedInterest,
      industry: formState.industry,
      notes: formState.notes,
    });
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <QuoteModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#133C55]/55 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#386FA4]/25 bg-white text-[#133C55] shadow-2xl shadow-[#133C55]/25">
            {/* Top accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#133C55] via-[#386FA4] to-[#59A5D8]" />

            <button
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg border border-[#386FA4]/25 bg-[#F7F9FB] p-2 text-[#133C55]/70 hover:border-[#386FA4] hover:bg-[#EAF4FF] hover:text-[#133C55] transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-8">
              {!submitted ? (
                <>
                  <div className="flex items-center gap-2 text-xs font-mono-tech font-semibold uppercase tracking-widest text-[#386FA4] mb-2">
                    <Cpu className="h-4 w-4" />
                    Salvin Intelligence Technologies
                  </div>
                  <h2
                    id="enquiry-modal-title"
                    className="font-display text-2xl font-bold text-[#133C55]"
                  >
                    {contextTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#133C55]/75">
                    Share your plant or automation requirement. Our engineering and software specialists will configure a live demonstration or technical proposal.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="e.g. Rajesh Patel"
                          className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Company / Plant Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="e.g. Apex Precision Industries"
                          className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Work Email *
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#386FA4]" />
                          <input
                            required
                            type="email"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            placeholder="name@company.com"
                            className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] pl-9 pr-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#386FA4]" />
                          <input
                            required
                            type="tel"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] pl-9 pr-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Solution / Module Focus
                        </label>
                        <input
                          type="text"
                          value={selectedInterest}
                          onChange={(e) => setSelectedInterest(e.target.value)}
                          className="w-full rounded-lg border border-[#59A5D8]/60 bg-[#EAF4FF] px-3.5 py-2.5 text-sm font-medium text-[#133C55] focus:border-[#386FA4] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                          Industry Sector
                        </label>
                        <div className="relative">
                          <Building2 className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#386FA4]" />
                          <select
                            value={formState.industry}
                            onChange={(e) => setFormState({ ...formState, industry: e.target.value })}
                            className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] pl-9 pr-3.5 py-2.5 text-sm text-[#133C55] focus:border-[#386FA4] focus:bg-white focus:outline-none"
                          >
                            <option>Food & Beverage</option>
                            <option>Pharmaceutical</option>
                            <option>Chemical</option>
                            <option>FMCG & Packaging</option>
                            <option>Engineering</option>
                            <option>Energy & Utilities</option>
                            <option>Other Manufacturing</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5">
                        Project Brief / Requirement
                      </label>
                      <textarea
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                        placeholder="Tell us about your production lines, machines, audit goals, or hardware needs..."
                        className="w-full rounded-lg border border-[#386FA4]/30 bg-[#F7F9FB] px-3.5 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:border-[#386FA4] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                      <span className="text-xs text-[#133C55]/65">
                        Direct response within 1 business day.
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#133C55] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#133C55]/20 hover:bg-[#386FA4] transition cursor-pointer"
                      >
                        Send Enquiry
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#133C55]">
                    Enquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#133C55]/75">
                    Thank you, <span className="font-semibold text-[#133C55]">{formState.name}</span>. Your formatted request for{" "}
                    <span className="text-[#386FA4] font-semibold">{selectedInterest}</span> ({formState.company}) is ready. Our industrial solutions team will connect with you shortly.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#133C55] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#386FA4] transition"
                      >
                        Open Message
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      onClick={closeModal}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#386FA4]/35 bg-[#F7F9FB] px-5 py-2.5 text-sm font-semibold text-[#133C55] hover:border-[#386FA4] hover:bg-[#EAF4FF] transition cursor-pointer"
                    >
                      Return to Salvin Website
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </QuoteModalContext.Provider>
  );
}
