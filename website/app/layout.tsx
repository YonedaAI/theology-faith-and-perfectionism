import type { Metadata } from 'next';
import { Crimson_Pro, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google';
import 'katex/dist/katex.min.css';
import './globals.css';

const crimsonPro = Crimson_Pro({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '600'],
  style: ['normal', 'italic'],
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Faith, Perfectionism & the Quiet War Within',
    template: '%s | Faith & Perfectionism',
  },
  description:
    'A theological inquiry into how expectations, perfectionism, and pride can become enemies of grace — and how faith and gratitude untie the knot.',
  openGraph: {
    type: 'website',
    siteName: 'Faith, Perfectionism & the Quiet War Within',
    url: '/',
    images: [{ url: '/og/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/og-default.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${crimsonPro.variable} ${cormorantGaramond.variable} ${jetbrainsMono.variable}`}>
      <body>
        <header className="site-header">
          <div className="site-header-inner">
            <a href="/" className="site-title">
              <span className="site-title-ornament">✦</span>
              Faith &amp; Perfectionism
            </a>
            <nav className="site-nav" aria-label="Site navigation">
              <a href="/" className="nav-link">Papers</a>
              <a href="https://github.com/YonedaAI/theology-faith-and-perfectionism" className="nav-link" target="_blank" rel="noopener noreferrer">GitHub</a>
            </nav>
          </div>
        </header>

        <main className="site-main">
          {children}
        </main>

        <footer className="site-footer">
          <div className="site-footer-inner">
            <div className="footer-author">
              <span>Matthew Long</span>
              <span className="footer-sep">·</span>
              <span>YonedaAI Research Collective</span>
              <span className="footer-sep">·</span>
              <a href="mailto:matthew@yonedaai.com" className="footer-link">matthew@yonedaai.com</a>
            </div>
            <div className="footer-links">
              <a href="https://yonedaai.com" className="footer-link" target="_blank" rel="noopener noreferrer">yonedaai.com</a>
              <span className="footer-sep">·</span>
              <a href="https://github.com/YonedaAI/theology-faith-and-perfectionism" className="footer-link" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
            <div className="footer-copy">
              &copy; 2026 Matthew Long. Research published under academic fair use.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
