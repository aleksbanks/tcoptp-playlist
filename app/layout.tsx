import type { Metadata } from "next";
import type { ReactNode } from "react";
import { sleeveIntroScript } from "@/utils/sleeveIntro";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Records of Cadence",
  description: "A musical archive for The Cadence of Part-Time Poets.",
};

type RootLayoutProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    // The script below may add an attribute to <html> before React starts.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: sleeveIntroScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
