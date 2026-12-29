import type { Metadata } from "next";
import { latinFonts, notoThai, preloadFonts } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "BookPortfolio — Wealth view",
  description: "Read-only wealth view powered by the BookFinance API.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  preloadFonts(latinFonts, notoThai);
  return (
    <html lang="th" className={notoThai.variable}>
      <body>
        <a className="skip-link" href="#main">ข้ามไปยังเนื้อหาหลัก</a>
        {children}
      </body>
    </html>
  );
}
