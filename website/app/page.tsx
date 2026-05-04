import type { Metadata } from 'next';
import Image from 'next/image';
import papersData from '../papers.json';

export const metadata: Metadata = {
  title: 'Faith, Perfectionism & the Quiet War Within',
  description:
    'A theological inquiry into how expectations, perfectionism, and pride become enemies of grace — and how faith and gratitude untie the knot.',
  openGraph: {
    title: 'Faith, Perfectionism & the Quiet War Within',
    description:
      'A theological inquiry into how expectations, perfectionism, and pride become enemies of grace — and how faith and gratitude untie the knot.',
    type: 'website',
    url: '/',
    images: [{ url: '/og/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Faith, Perfectionism & the Quiet War Within',
    description:
      'A theological inquiry into how expectations, perfectionism, and pride become enemies of grace — and how faith and gratitude untie the knot.',
    images: ['/og/og-default.png'],
  },
};

// Gold cross-spark SVG ornament
function CrossOrnament() {
  return (
    <svg
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Central cross */}
      <line x1="30" y1="10" x2="30" y2="50" stroke="#D4AF6A" strokeWidth="1.5" opacity="0.7" />
      <line x1="10" y1="30" x2="50" y2="30" stroke="#D4AF6A" strokeWidth="1.5" opacity="0.7" />
      {/* Diagonal sparks */}
      <line x1="18" y1="18" x2="22" y2="22" stroke="#D4AF6A" strokeWidth="1" opacity="0.4" />
      <line x1="38" y1="18" x2="42" y2="22" stroke="#D4AF6A" strokeWidth="1" opacity="0.4" />
      <line x1="18" y1="42" x2="22" y2="38" stroke="#D4AF6A" strokeWidth="1" opacity="0.4" />
      <line x1="38" y1="42" x2="42" y2="38" stroke="#D4AF6A" strokeWidth="1" opacity="0.4" />
      {/* Center glow dot */}
      <circle cx="30" cy="30" r="2.5" fill="#D4AF6A" opacity="0.6" />
      <circle cx="30" cy="30" r="5" fill="#D4AF6A" opacity="0.1" />
    </svg>
  );
}

interface Paper {
  slug: string;
  title: string;
  part: string;
  pages: number;
  abstract: string;
  category: string;
  hasCode: boolean;
}

function PaperCard({ paper, featured = false }: { paper: Paper; featured?: boolean }) {
  const abstractExcerpt = paper.abstract.substring(0, 185) + (paper.abstract.length > 185 ? '...' : '');

  return (
    <article className={`paper-card ${featured ? 'paper-card-featured' : ''}`}>
      <div className="paper-card-cover">
        <Image
          src={`/images/${paper.slug}.png`}
          alt={`Cover image for ${paper.title}`}
          width={400}
          height={533}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div className="paper-card-body">
        <div className="paper-card-part">{paper.part}</div>
        <h2 className="paper-card-title">{paper.title}</h2>
        <p className="paper-card-abstract">{abstractExcerpt}</p>
        <div className="paper-card-footer">
          <a href={`/papers/${paper.slug}/`} className="btn btn-primary">
            Read
          </a>
          <a href={`/pdf/${paper.slug}.pdf`} className="btn btn-outline" download>
            PDF
          </a>
          <a
            href="https://github.com/YonedaAI/theology-faith-and-perfectionism"
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <span className="paper-card-meta">{paper.pages} pp.</span>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const regularPapers = papersData.filter((p) => p.slug !== 'synthesis');
  const synthesis = papersData.find((p) => p.slug === 'synthesis');

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-ornament">
          <CrossOrnament />
        </div>
        <h1 className="hero-title">
          <span className="hero-title-gold">Faith</span>,{' '}
          Perfectionism<br />
          &amp; the Quiet War Within
        </h1>
        <p className="hero-subtitle">
          Why expectations — especially perfectionism — can be the enemy of a happy life,
          and how faith and gratitude untie the knot.
        </p>
        <div className="hero-meta">
          <div className="hero-meta-item">
            <strong>4</strong> papers
          </div>
          <div className="hero-meta-item">
            <strong>86</strong> pages
          </div>
          <div className="hero-meta-item">
            <strong>Matthew Long</strong>
          </div>
          <div className="hero-meta-item">
            <strong>May 2026</strong>
          </div>
        </div>
        <p className="hero-perspective">
          From a Christian perspective, unmet expectations may reflect a lack of faith and
          gratitude and can harm our relationship with God. These papers trace the roots of
          perfectionism, pride, and demand-expectation — and show how the gospel is their
          structural cure.
        </p>
      </section>

      {/* Papers grid */}
      <section className="papers-section">
        <h2 className="papers-section-title">Papers in This Series</h2>

        {/* Three part papers */}
        <div className="papers-grid" style={{ marginBottom: '1.5rem' }}>
          {regularPapers.map((paper) => (
            <PaperCard key={paper.slug} paper={paper} />
          ))}
        </div>

        {/* Synthesis paper as featured row */}
        {synthesis && (
          <div className="papers-grid">
            <PaperCard paper={synthesis} featured={true} />
          </div>
        )}
      </section>
    </>
  );
}
