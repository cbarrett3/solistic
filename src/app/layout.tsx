import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solistic Health — Therapy & Mindset Coaching",
  description:
    "Transformative therapy and ketamine-assisted psychotherapy in Saint Anthony, MN — plus elite endurance mindset coaching.",
  metadataBase: new URL("https://solistic.health"),
};

function Navbar() {
  return (
    <header className="w-full sticky top-0 z-40 bg-background/75 backdrop-blur-md border-b border-black/5">
      <div className="container h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">Solistic</Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <Link href="/therapy" className="opacity-80 hover:opacity-100 transition-opacity link-underline">Therapy</Link>
          <Link href="/about" className="opacity-80 hover:opacity-100 transition-opacity link-underline">About</Link>
          <Link href="/conditions" className="opacity-80 hover:opacity-100 transition-opacity link-underline">Conditions</Link>
          <Link href="/resources" className="opacity-80 hover:opacity-100 transition-opacity link-underline">Resources</Link>
          <Link href="/coaching" className="opacity-80 hover:opacity-100 transition-opacity link-underline">Coaching</Link>
          <Link href="/contact" className="opacity-80 hover:opacity-100 transition-opacity link-underline">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-black/5 mt-16">
      <div className="container py-10 text-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="opacity-70">© {new Date().getFullYear()} Solistic Health</p>
        <div className="flex items-center gap-3 opacity-80">
          <span className="badge">Twin Cities • Minnesota</span>
          <Link href="/legal" className="hover:opacity-80">Legal</Link>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${fraunces.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
