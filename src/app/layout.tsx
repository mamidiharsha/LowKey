import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Toast } from "@/components/Toast";
import { FloatingCommandDock } from "@/components/FuturisticUI";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LOWKEY — Futuristic Clinical Beauty & HealthCare",
    template: "%s | LOWKEY",
  },
  description:
    "Next-generation clinical skincare and wellness featuring AI Skin Diagnostic, 15% Vitamin C serums, amino-acid facewashes, and ceramide barrier creams.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#070506] text-ivory">
        <StoreProvider>
          <Navbar />
          <main className="flex-1 pb-24">{children}</main>
          <Footer />
          <FloatingCommandDock />
          <CartDrawer />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
