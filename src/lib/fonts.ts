import localFont from "next/font/local";

/** Manrope (SIL Open Font License), self-hosted: the typeface shared by the product family. */
export const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});
