import { Cormorant_Garamond, Courier_Prime, DM_Sans } from "next/font/google";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-courier-prime",
});

/** Class names that expose every font family as a CSS variable. */
export const fontVariables = [cormorantGaramond, dmSans, courierPrime].map((font) => font.variable).join(" ");
