import Script from 'next/script'
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from 'next/link'
import VisitorCounter from '@/components/VisitorCounter'

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'No-Fly Regions | Real-Time Intelligence',
    template: '%s | No-Fly Regions'
  },
  description: 'Tracking active no-fly zones, airspace restrictions, and aviation safety warnings in conflict-affected areas worldwide',
  keywords: 'no-fly zone, airspace restrictions, conflict airspace, aviation safety, flight ban, airspace closure',
  openGraph: {
    type: 'website',
    siteName: 'No-Fly Regions',
    title: 'No-Fly Regions | Real-Time Intelligence',
    description: 'Tracking active no-fly zones, airspace restrictions, and aviation safety warnings in conflict-affected areas worldwide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'No-Fly Regions',
    description: 'Tracking active no-fly zones, airspace restrictions, and aviation safety warnings in conflict-affected areas worldwide',
  },
  verification: {
    google: 'WddgcbVJsL2BGHNAje5m6DK56IcR0Mw5UOqozI2Xtrc',
  },
  other: {
    'google-adsense-account': 'ca-pub-7098271335538021',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "No-Fly Regions",
              "url": "https://nofly-regions.vercel.app",
              "description": "Tracking active no-fly zones, airspace restrictions, and aviation safety warnings in conflict-affected areas",
              "publisher": { "@type": "Organization", "name": "No-Fly Regions", "url": "https://nofly-regions.vercel.app" }
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <header className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-700/50">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inset-0 rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative rounded-full h-2.5 w-2.5 bg-sky-400"></span>
              </span>
              <Link href="/" className="text-lg font-bold">NoFly Regions</Link>
              <span className="text-xs text-slate-400 border border-slate-700 rounded-full px-2 py-0.5 hidden sm:block">LIVE</span>
            </div>
            <nav className="flex gap-1">
              <Link href="/" className="text-slate-300 hover:text-white hover:bg-slate-700/50 px-3 py-2 rounded-lg text-sm">Home</Link>
              <Link href="/countries" className="text-slate-300 hover:text-white hover:bg-slate-700/50 px-3 py-2 rounded-lg text-sm">Countries</Link>
              <Link href="/closures" className="text-slate-300 hover:text-white hover:bg-slate-700/50 px-3 py-2 rounded-lg text-sm">Closures</Link>
              <Link href="/about" className="text-slate-300 hover:text-white hover:bg-slate-700/50 px-3 py-2 rounded-lg text-sm">About</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 w-full">{children}</main>
        <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-auto">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t border-slate-700 pt-6 mb-4 mt-4">
              <a href="/about" className="hover:text-white transition-colors">About Us</a>
              <a href="/faq" className="hover:text-white transition-colors">How to Use &amp; FAQ</a>
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-white font-semibold">NoFly Regions</span>
                <span className="text-slate-600">·</span>
                <span className="text-xs">For informational purposes only. Always consult official NOTAMs.</span>
              </div>
              <VisitorCounter />
            </div>
          </div>
        </footer>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7098271335538021"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
