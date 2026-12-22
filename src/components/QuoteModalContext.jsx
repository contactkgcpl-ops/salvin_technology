"use client";

import React, { createContext, useContext, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { buildEnquiryWhatsAppUrl } from "@/data/salvinData";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[a-zA-Z\s.'-]+$/;
const MAX_PHONE_DIGITS = 10;
const MAX_NOTES_LENGTH = 1000;

function validateFields(values, interest) {
  const errors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.name = "Full name must be at least 2 characters.";
  } else if (!NAME_REGEX.test(trimmedName)) {
    errors.name = "Please enter a valid name using letters only.";
  }

  const trimmedCompany = values.company.trim();
  if (!trimmedCompany) {
    errors.company = "Please enter your company or plant name.";
  } else if (trimmedCompany.length < 2) {
    errors.company = "Company name must be at least 2 characters.";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Please enter your work email address.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address (e.g. name@company.com).";
  }

  const trimmedPhone = values.phone.trim();
  if (!trimmedPhone) {
    errors.phone = "Please enter your 10-digit phone or WhatsApp number.";
  } else if (!/^\d{10}$/.test(trimmedPhone)) {
    errors.phone = "Please enter a valid 10-digit mobile number.";
  }

  const trimmedInterest = interest.trim();
  if (trimmedInterest && trimmedInterest.length < 2) {
    errors.interest = "Please enter at least 2 characters or leave blank.";
  }

  if (values.notes.length > MAX_NOTES_LENGTH) {
    errors.notes = `Project brief must be under ${MAX_NOTES_LENGTH} characters.`;
  }

  return errors;
}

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
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const nameRef = useRef(null);
  const companyRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const interestRef = useRef(null);
  const notesRef = useRef(null);

  const openModal = ({ title, interest } = {}) => {
    setContextTitle(title || "Request a Demo / Get a Quote");
    setSelectedInterest(interest || "32 Industrial Audit Modules");
    setSubmitted(false);
    setWhatsappUrl("");
    setErrors({});
    setTouched({});
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleFieldChange = (field, value) => {
    const sanitizedValue =
      field === "phone"
        ? value.replace(/\D/g, "").slice(0, MAX_PHONE_DIGITS)
        : value;
    const nextState = { ...formState, [field]: sanitizedValue };
    setFormState(nextState);
    if (touched[field]) {
      const nextErrors = validateFields(nextState, selectedInterest);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleInterestChange = (value) => {
    setSelectedInterest(value);
    if (touched.interest) {
      const nextErrors = validateFields(formState, value);
      setErrors((prev) => ({ ...prev, interest: nextErrors.interest }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateFields(formState, selectedInterest);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateFields(formState, selectedInterest);
    setErrors(validationErrors);
    setTouched({
      name: true,
      company: true,
      email: true,
      phone: true,
      interest: true,
      notes: true,
    });

    const firstErrorField = ["name", "company", "email", "phone", "interest", "notes"].find(
      (key) => validationErrors[key]
    );
    if (firstErrorField) {
      const refMap = {
        name: nameRef,
        company: companyRef,
        email: emailRef,
        phone: phoneRef,
        interest: interestRef,
        notes: notesRef,
      };
      refMap[firstErrorField]?.current?.focus();
      return;
    }

    const cleanedName = formState.name.trim();
    const cleanedCompany = formState.company.trim();
    const cleanedEmail = formState.email.trim();
    const cleanedPhone = formState.phone.trim();
    const cleanedInterest = selectedInterest.trim() || "General Consultation";
    const cleanedNotes = formState.notes.trim();

    setFormState((prev) => ({
      ...prev,
      name: cleanedName,
      company: cleanedCompany,
      email: cleanedEmail,
      phone: cleanedPhone,
      notes: cleanedNotes,
    }));
    setSelectedInterest(cleanedInterest);

    const url = buildEnquiryWhatsAppUrl({
      source: contextTitle,
      name: cleanedName,
      company: cleanedCompany,
      email: cleanedEmail,
      phone: `+91 ${cleanedPhone}`,
      interest: cleanedInterest,
      industry: formState.industry,
      notes: cleanedNotes,
    });
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass = (field, hasLeftIcon = false) =>
    `w-full rounded-lg border ${hasLeftIcon ? "pl-9 pr-3.5" : "px-3.5"} py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 transition-colors focus:outline-none ${
      errors[field]
        ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:bg-white"
        : "border-[#386FA4]/30 bg-[#F7F9FB] focus:border-[#386FA4] focus:bg-white"
    }`;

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

                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          ref={nameRef}
                          id="quote-name"
                          type="text"
                          autoComplete="name"
                          value={formState.name}
                          onChange={(e) => handleFieldChange("name", e.target.value)}
                          onBlur={() => handleBlur("name")}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "quote-name-error" : undefined}
                          placeholder="e.g. Rajesh Patel"
                          className={inputClass("name")}
                        />
                        {errors.name && (
                          <p
                            id="quote-name-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="quote-company"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5"
                        >
                          Company / Plant Name *
                        </label>
                        <input
                          ref={companyRef}
                          id="quote-company"
                          type="text"
                          autoComplete="organization"
                          value={formState.company}
                          onChange={(e) => handleFieldChange("company", e.target.value)}
                          onBlur={() => handleBlur("company")}
                          aria-invalid={Boolean(errors.company)}
                          aria-describedby={errors.company ? "quote-company-error" : undefined}
                          placeholder="e.g. Apex Precision Industries"
                          className={inputClass("company")}
                        />
                        {errors.company && (
                          <p
                            id="quote-company-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.company}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5"
                        >
                          Work Email *
                        </label>
                        <div className="relative">
                          <Mail
                            className={`pointer-events-none absolute left-3 top-3 h-4 w-4 ${
                              errors.email ? "text-red-500" : "text-[#386FA4]"
                            }`}
                          />
                          <input
                            ref={emailRef}
                            id="quote-email"
                            type="email"
                            autoComplete="email"
                            value={formState.email}
                            onChange={(e) => handleFieldChange("email", e.target.value)}
                            onBlur={() => handleBlur("email")}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "quote-email-error" : undefined}
                            placeholder="name@company.com"
                            className={inputClass("email", true)}
                          />
                        </div>
                        {errors.email && (
                          <p
                            id="quote-email-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5"
                        >
                          Phone / WhatsApp *
                        </label>
                        <div
                          className={`flex w-full items-center overflow-hidden rounded-lg border transition-colors focus-within:bg-white ${
                            errors.phone
                              ? "border-red-400 bg-red-50/40 focus-within:border-red-500"
                              : "border-[#386FA4]/30 bg-[#F7F9FB] focus-within:border-[#386FA4]"
                          }`}
                        >
                          <div
                            aria-hidden="true"
                            className={`flex shrink-0 items-center gap-1.5 border-r px-3 py-2.5 text-sm font-semibold select-none ${
                              errors.phone
                                ? "border-red-300 bg-red-50/70 text-red-700"
                                : "border-[#386FA4]/20 bg-[#EAF4FF]/60 text-[#133C55]"
                            }`}
                          >
                            <Phone
                              className={`h-4 w-4 ${
                                errors.phone ? "text-red-500" : "text-[#386FA4]"
                              }`}
                            />
                            <span>+91</span>
                          </div>
                          <input
                            ref={phoneRef}
                            id="quote-phone"
                            type="tel"
                            inputMode="numeric"
                            maxLength={MAX_PHONE_DIGITS}
                            autoComplete="tel-national"
                            value={formState.phone}
                            onChange={(e) => handleFieldChange("phone", e.target.value)}
                            onBlur={() => handleBlur("phone")}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
                            placeholder="98XXXXXXXX"
                            className="w-full bg-transparent px-3 py-2.5 text-sm text-[#133C55] placeholder-[#133C55]/45 focus:outline-none"
                          />
                        </div>
                        {errors.phone && (
                          <p
                            id="quote-phone-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="quote-interest"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5"
                        >
                          Solution / Module Focus
                        </label>
                        <input
                          ref={interestRef}
                          id="quote-interest"
                          type="text"
                          value={selectedInterest}
                          onChange={(e) => handleInterestChange(e.target.value)}
                          onBlur={() => handleBlur("interest")}
                          aria-invalid={Boolean(errors.interest)}
                          aria-describedby={errors.interest ? "quote-interest-error" : undefined}
                          className={`w-full rounded-lg border px-3.5 py-2.5 text-sm font-medium text-[#133C55] transition-colors focus:outline-none ${
                            errors.interest
                              ? "border-red-400 bg-red-50/40 focus:border-red-500"
                              : "border-[#59A5D8]/60 bg-[#EAF4FF] focus:border-[#386FA4]"
                          }`}
                        />
                        {errors.interest && (
                          <p
                            id="quote-interest-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.interest}</span>
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="quote-industry"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85 mb-1.5"
                        >
                          Industry Sector
                        </label>
                        <div className="relative">
                          <Building2 className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#386FA4]" />
                          <select
                            id="quote-industry"
                            value={formState.industry}
                            onChange={(e) => handleFieldChange("industry", e.target.value)}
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
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="quote-notes"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#133C55]/85"
                        >
                          Project Brief / Requirement
                        </label>
                        {formState.notes.length > 0 && (
                          <span
                            className={`text-[11px] font-mono-tech ${
                              formState.notes.length > MAX_NOTES_LENGTH
                                ? "font-semibold text-red-600"
                                : "text-[#133C55]/50"
                            }`}
                          >
                            {formState.notes.length} / {MAX_NOTES_LENGTH}
                          </span>
                        )}
                      </div>
                      <textarea
                        ref={notesRef}
                        id="quote-notes"
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => handleFieldChange("notes", e.target.value)}
                        onBlur={() => handleBlur("notes")}
                        aria-invalid={Boolean(errors.notes)}
                        aria-describedby={errors.notes ? "quote-notes-error" : undefined}
                        placeholder="Tell us about your production lines, machines, audit goals, or hardware needs..."
                        className={inputClass("notes")}
                      />
                      {errors.notes && (
                        <p
                          id="quote-notes-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.notes}</span>
                        </p>
                      )}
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
