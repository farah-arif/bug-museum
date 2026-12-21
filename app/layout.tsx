import type { Metadata } from "next";
import Link from "next/link";
import { STUDENT } from "@/lib/student";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Bug Museum",
  description: "Diagnose famous software failures and learn what they teach.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="brand">The Bug Museum</Link>
          <nav>
            <Link href="/">Entrance</Link>
            <Link href="/exhibits">Exhibits</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>Built by {STUDENT.name}, registration number {STUDENT.reg}</footer>
      </body>
    </html>
  );
}
