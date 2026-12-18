"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function NavigationProgress() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const visibleRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const startProgress = () => {
      clearTimers();
      visibleRef.current = true;
      setVisible(true);
      setProgress(24);

      timersRef.current.push(
        setTimeout(() => setProgress(62), 120),
        setTimeout(() => setProgress(84), 380),
        setTimeout(() => {
          setProgress(100);
          timersRef.current.push(
            setTimeout(() => {
              visibleRef.current = false;
              setVisible(false);
              setProgress(0);
            }, 240)
          );
        }, 3000)
      );
    };

    const handleDocumentClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.target.closest("a[href]");
      if (!anchor) return;

      const target = anchor.getAttribute("target");
      if (target && target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#")) return;

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        if (
          nextUrl.pathname === window.location.pathname &&
          nextUrl.search === window.location.search
        ) {
          return;
        }
        startProgress();
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (!visibleRef.current) return;
    clearTimers();

    const finishId = setTimeout(() => {
      setProgress(100);
      const hideId = setTimeout(() => {
        visibleRef.current = false;
        setVisible(false);
        setProgress(0);
      }, 220);
      timersRef.current.push(hideId);
    }, 40);
    timersRef.current.push(finishId);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] overflow-hidden bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#386FA4] via-[#59A5D8] to-[#EAF4FF] shadow-[0_0_12px_rgba(89,165,216,0.85)] transition-[width,opacity] duration-200 ease-out"
        style={{
          width: `${progress}%`,
          opacity: progress >= 100 ? 0 : 1,
        }}
      />
    </div>
  );
}
