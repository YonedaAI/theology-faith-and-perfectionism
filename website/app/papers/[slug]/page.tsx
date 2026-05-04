import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import { renderMath } from '../../../lib/render-math';
import { PaperContent } from '../../components/PaperContent';
import { TableOfContents } from '../../components/TableOfContents';
import papersData from '../../../papers.json';

interface Paper {
  slug: string;
  title: string;
  part: string;
  pages: number;
  abstract: string;
  category: string;
  hasCode: boolean;
}

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return papersData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const paper = papersData.find((p) => p.slug === params.slug) as Paper | undefined;
  if (!paper) return {};

  const description = paper.abstract.substring(0, 160);

  return {
    title: paper.title,
    description,
    openGraph: {
      title: paper.title,
      description,
      type: 'article',
      url: `/papers/${paper.slug}/`,
      images: [{ url: `/og/${paper.slug}.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: paper.title,
      description,
      images: [`/og/${paper.slug}.png`],
    },
  };
}

// Strip math markup (raw \(...\) and pandoc math spans) from heading text so
// the TOC reads cleanly. We don't want KaTeX rendered into the TOC anyway —
// just plain prose.
function stripMath(text: string): string {
  return text
    .replace(/<span class="math[^"]*">[\s\S]*?<\/span>/g, '')
    .replace(/\\\([\s\S]*?\\\)/g, '')
    .replace(/\\\[[\s\S]*?\\\]/g, '');
}

// Demote every h1/h2/h3 in the pandoc HTML by one level so the page-level
// <h1 className="paper-title"> stays the document's only h1.
function demoteHeadings(html: string): string {
  return html
    .replace(/<h3(\s[^>]*)?>([\s\S]*?)<\/h3>/gi, '<h4$1>$2</h4>')
    .replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, '<h3$1>$2</h3>')
    .replace(/<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/gi, '<h2$1>$2</h2>');
}

// Extract h1/h2 headings from the original (pandoc) HTML, stripping any
// math markup so raw LaTeX never reaches the TOC.
function extractHeadings(html: string): { id: string; text: string; level: number }[] {
  const headings: { id: string; text: string; level: number }[] = [];
  const regex = /<h([12])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h[12]>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1], 10);
    const id = match[2];
    const text = stripMath(match[3])
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (
      id &&
      text &&
      !id.startsWith('prop:') &&
      !id.startsWith('def:') &&
      !id.startsWith('rem:') &&
      !id.startsWith('thesis:')
    ) {
      // Pandoc h1 → TOC level 2, h2 → TOC level 3
      headings.push({ id, text, level: level + 1 });
    }
  }
  return headings;
}

export default function PaperPage({ params }: PageProps) {
  const paper = papersData.find((p) => p.slug === params.slug) as Paper | undefined;

  if (!paper) {
    return (
      <div style={{ padding: '4rem 1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)', marginBottom: '1rem' }}>
          Paper Not Found
        </h1>
        <a href="/" style={{ color: 'var(--accent)' }}>Return Home</a>
      </div>
    );
  }

  // Read pandoc-generated HTML from paper-source/ (kept outside public/
  // so Vercel doesn't ship the raw, unstyled HTML alongside the rendered
  // Next.js routes).
  const htmlPath = path.join(process.cwd(), 'paper-source', `${params.slug}.html`);
  let rawHtml = '';
  try {
    rawHtml = fs.readFileSync(htmlPath, 'utf-8');
  } catch {
    rawHtml = '<p>Paper content could not be loaded.</p>';
  }

  // Demote every pandoc heading so the page <h1 className="paper-title">
  // stays the single document h1; then render math server-side.
  const demoted = demoteHeadings(rawHtml);
  const renderedHtml = renderMath(demoted);

  // Extract TOC headings from the *original* (pre-demotion) HTML so the
  // structure (h1 → top-level section, h2 → sub-section) is preserved.
  // stripMath() inside extractHeadings keeps raw LaTeX out of the TOC.
  const headings = extractHeadings(rawHtml);

  // Prev/next navigation
  const currentIndex = papersData.findIndex((p) => p.slug === params.slug);
  const prevPaper = currentIndex > 0 ? (papersData[currentIndex - 1] as Paper) : null;
  const nextPaper = currentIndex < papersData.length - 1 ? (papersData[currentIndex + 1] as Paper) : null;

  return (
    <>
      <div className="paper-page">
        <aside className="paper-sidebar">
          <TableOfContents headings={headings} />
        </aside>

        <div>
          <article className="paper-article">
            <header className="paper-header">
              <div className="paper-part-label">{paper.part}</div>
              <h1 className="paper-title">{paper.title}</h1>
              <p className="paper-abstract">{paper.abstract}</p>
              <div className="paper-actions">
                <a href={`/pdf/${paper.slug}.pdf`} className="btn btn-primary" download>
                  Download PDF
                </a>
                <a
                  href="https://github.com/YonedaAI/theology-faith-and-perfectionism"
                  className="btn btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginLeft: '0.5rem' }}>
                  {paper.pages} pages
                </span>
              </div>
            </header>

            <PaperContent html={renderedHtml} />

            <nav className="paper-nav" aria-label="Paper navigation">
              {prevPaper ? (
                <a href={`/papers/${prevPaper.slug}/`} className="paper-nav-link nav-prev">
                  <span className="paper-nav-label">&#8592; Previous</span>
                  <span className="paper-nav-title">{prevPaper.title}</span>
                </a>
              ) : (
                <div />
              )}
              {nextPaper ? (
                <a href={`/papers/${nextPaper.slug}/`} className="paper-nav-link nav-next">
                  <span className="paper-nav-label">Next &#8594;</span>
                  <span className="paper-nav-title">{nextPaper.title}</span>
                </a>
              ) : (
                <div />
              )}
            </nav>
          </article>
        </div>
      </div>

      <div className="pdf-download-fixed">
        <a href={`/pdf/${paper.slug}.pdf`} className="pdf-download-btn" download aria-label="Download PDF">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          PDF
        </a>
      </div>
    </>
  );
}
