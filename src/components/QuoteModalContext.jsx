"use client";

import React, { createContext, useContext, useState } from "react";
import { X, CheckCircle2, ArrowRight, Building2, Mail, Phone, Cpu } from "lucide-react";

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
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "Manufacturing",
    notes: "",
  });

  const openModal = ({ title, interest } = {}) => {
    setContextTitle(title || "Request a Demo / Get a Quote");
    setSelectedInterest(interest || "32 Industrial Audit Modules");
    setSubmitted(false);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <QuoteModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <div className="relative w-full max-w-2xl rounded-2xl border border-cyan-500/30 bg-[#0B1120] text-slate-100 shadow-2xl shadow-cyan-950/50 overflow-hidden">
            {/* Top accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500" />

            <button
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-400 hover:border-cyan-400/50 hover:text-white transition"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-8">
              {!submitted ? (
                <>
                  <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-cyan-400 mb-2">
                    <Cpu className="h-4 w-4" />
                    Salvin Intelligence Technologies
                  </div>
                  <h2
                    id="enquiry-modal-title"
                    className="font-display text-2xl font-bold text-white"
                  >
                    {contextTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-400">
                    Share your plant or automation requirement. Our engineering and software specialists will configure a live demonstration or technical proposal.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="e.g. Rajesh Patel"
                          className="w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                          Company / Plant Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="e.g. Apex Precision Industries"
                          className="w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                          Work Email *
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-500" />
                          <input
                            required
                            type="email"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            placeholder="name@company.com"
                            className="w-full rounded-lg border border-slate-700 bg-slate-900/90 pl-9 pr-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-500" />
                          <input
                            required
                            type="tel"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full rounded-lg border border-slate-700 bg-slate-900/90 pl-9 pr-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                          Solution / Module Focus
                        </label>
                        <input
                          type="text"
                          value={selectedInterest}
                          onChange={(e) => setSelectedInterest(e.target.value)}
                          className="w-full rounded-lg border border-cyan-500/40 bg-cyan-950/30 px-3.5 py-2.5 text-sm text-cyan-200 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                          Industry Sector
                        </label>
                        <div className="relative">
                          <Building2 className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-500" />
                          <select
                            value={formState.industry}
                            onChange={(e) => setFormState({ ...formState, industry: e.target.value })}
                            className="w-full rounded-lg border border-slate-700 bg-slate-900/90 pl-9 pr-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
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
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                        Project Brief / Requirement
                      </label>
                      <textarea
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                        placeholder="Tell us about your production lines, machines, audit goals, or hardware needs..."
                        className="w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                      <span className="text-xs text-slate-400">
                        Direct response within 1 business day.
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition cursor-pointer"
                      >
                        Submit Enquiry
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Enquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
                    Thank you, <span className="font-semibold text-white">{formState.name}</span>. Your request for{" "}
                    <span className="text-cyan-400 font-medium">{selectedInterest}</span> has been logged for{" "}
                    <span className="font-semibold text-white">{formState.company}</span>. Our industrial solutions team will connect with you shortly.
                  </p>
                  <button
                    onClick={closeModal}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-sm font-medium text-white hover:border-cyan-400/60 transition cursor-pointer"
                  >
                    Return to Salvin Website
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </QuoteModalContext.Provider>
  );
}
