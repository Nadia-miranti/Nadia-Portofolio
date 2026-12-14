import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { BackToTopButton } from "@/components/BackToTopButton";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { WhimsicalCursor } from "@/components/WhimsicalCursor";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fraunces",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: `${PROFILE.fullName} — ${PROFILE.role}`,
  description: PROFILE.bio,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`scroll-smooth ${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body id="top" className="bg-storybook-paper min-h-dvh font-sans text-espresso antialiased">
        <noscript>
          <style>{".scroll-reveal-pending{opacity:1!important;transform:none!important;}"}</style>
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border focus:border-espresso focus:bg-butter focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-espresso focus:shadow-paper"
        >
          Langsung ke konten utama
        </a>
        <ReadingProgressBar />
        <WhimsicalCursor />
        {children}
        <BackToTopButton />
      </body>
    </html>
  );
}
