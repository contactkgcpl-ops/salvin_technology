import "./globals.css";
import Script from "next/script";
import { QuoteModalProvider } from "@/components/QuoteModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import NavigationProgress from "@/components/NavigationProgress";

export const metadata = {
  title: "Salvin Intelligence Technologies | Engineering Industrial Intelligence",
  description:
    "Salvin Intelligence Technologies delivers Industrial Software, 32 Industrial Audit Modules CRM, Industrial Hardware & Electronics, IoT Connectivity, and Automation 4.0 & 5.0.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#133C55] selection:bg-[#59A5D8]/30 selection:text-[#133C55]">
        <Script id="scroll-restoration-manual" strategy="beforeInteractive">
          {`try {
            if ("scrollRestoration" in window.history) {
              window.history.scrollRestoration = "manual";
            }
            var navEntry = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
            if (navEntry && navEntry.type === "reload" && window.location.hash) {
              window.history.replaceState(null, "", window.location.pathname + window.location.search);
            }
            if (!window.location.hash) {
              window.scrollTo(0, 0);
            }
          } catch (e) {}`}
        </Script>
        <QuoteModalProvider>
          <ScrollToTop />
          <NavigationProgress />
          <Navbar />
          <main className="flex-1 page-initial-load">{children}</main>
          <Footer />
        </QuoteModalProvider>
      </body>
    </html>
  );
}
