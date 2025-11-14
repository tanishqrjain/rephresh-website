import type { Metadata } from "next";
// 1. IMPORT INTER FONT
import { Inter } from "next/font/google";
import "./globals.css";

// 2. INITIALIZE INTER FONT
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rephresh Green Solutions",
  description: "Redefining Waste. Restoring Value.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 3. APPLY INTER FONT CLASS */}
      <body className={inter.className}>{children}</body>
    </html>
  );
}