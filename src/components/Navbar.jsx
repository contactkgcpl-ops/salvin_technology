"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/salvinData";
import { useQuoteModal } from "./QuoteModalContext";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useQuoteModal();
  const menuRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleOutsideClick(event) {
      const target = event.target;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(target)
      ) {
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#386FA4]/35 bg-[#133C55]/95 backdrop-blur-xl"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center shrink-0">
          <Image
            src="/images/salvin_logo.webp"
            alt="Salvin Intelligence Technologies"
            width={148}
            height={55}
            preload={true}
            className="h-9 w-auto object-contain brightness-0 invert transition-transform group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Nav — single-line links with subtle animated underline */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative px-2.5 xl:px-3.5 py-2 text-[13px] font-semibold tracking-wide whitespace-nowrap transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#EAF4FF]/80 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-2.5 right-2.5 xl:left-3.5 xl:right-3.5 bottom-1 h-[2px] rounded-full bg-[#59A5D8] origin-left transition-transform duration-300 ease-out ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() =>
              openModal({
                title: "Request a Demo / Get a Quote",
                interest: "Salvin Industrial Intelligence Platform",
              })
            }
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#59A5D8] px-3.5 xl:px-4 py-2.5 text-[11px] font-bold tracking-wider text-[#133C55] shadow-lg shadow-[#0E2D40]/40 hover:bg-[#EAF4FF] transition cursor-pointer"
          >
            <span className="hidden xl:inline">REQUEST A DEMO / GET A QUOTE</span>
            <span className="xl:hidden">REQUEST DEMO / QUOTE</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden rounded-lg border border-[#386FA4]/50 bg-[#0E2D40] p-2 text-[#EAF4FF] hover:border-[#59A5D8] hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          ref={menuRef}
          className="lg:hidden border-t border-[#386FA4]/40 bg-[#0E2D40] px-4 py-4 space-y-2"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center rounded-lg px-3.5 py-2.5 ${
                  active
                    ? "bg-[#386FA4]/35 border border-[#59A5D8]/50 text-[#EAF4FF]"
                    : "text-[#EAF4FF]/90 hover:bg-[#386FA4]/20"
                }`}
              >
                <span className="text-sm font-semibold">{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={() => {
              setMobileOpen(false);
              openModal({
                title: "Request a Demo / Get a Quote",
                interest: "Salvin Industrial Intelligence Platform",
              });
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#59A5D8] px-4 py-3 text-xs font-bold tracking-wider text-[#133C55] hover:bg-[#EAF4FF] transition"
          >
            REQUEST A DEMO / GET A QUOTE
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
