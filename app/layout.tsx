import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./base.css";
import "./practice.css";

const sans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RNWY — VAT preparation for Irish practices",
  description:
    "See how RNWY brings WhatsApp receipts and bank payments together for your practice to review.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IE" data-scroll-behavior="smooth">
      <body id="top" className={sans.className}>
        {children}
      </body>
    </html>
  );
}
