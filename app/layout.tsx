import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

// Thai text is self-hosted (ADR-0007 design floor): the font ships with the app, not with the visitor's system.
const notoThai = Noto_Sans_Thai({ variable: "--font-thai", subsets: ["thai", "latin"], display: "swap" });

export const metadata: Metadata = {
  title: "BookPortfolio — Wealth view",
  description: "Read-only wealth view powered by the BookFinance API.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" className={notoThai.variable}>
      <body>
        <a className="skip-link" href="#main">ข้ามไปยังเนื้อหาหลัก</a>
        {children}
      </body>
    </html>
  );
}
