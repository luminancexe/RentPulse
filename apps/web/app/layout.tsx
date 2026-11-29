import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "../components/motion/MotionProvider";
import { ScrollProgressBar } from "../components/motion/MotionPrimitives";
import { SiteFooter } from "../components/navigation/SiteFooter";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "RentPulse",
  description:
    "An intelligent multi-persona house rental discovery, cohabitation compatibility, and tenancy lifecycle management system.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-canvas text-ink-primary font-sans selection:bg-forest selection:text-canvas">
        <MotionProvider>
          <ScrollProgressBar />
          <div className="flex-1 flex flex-col min-w-0">{children}</div>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
