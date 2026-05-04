import DOMPurify from 'isomorphic-dompurify';

interface PaperContentProps {
  // Pre-rendered KaTeX HTML from our own pandoc output (not user-supplied)
  html: string;
}

// Server component: sanitize the pandoc + KaTeX output via DOMPurify, then
// emit it directly into the static HTML so crawlers and no-JS users see it.
// The math-rich KaTeX markup needs to be allowed through, hence the explicit
// allowlist of MathML/SVG tags and the 'class'/'style' attributes that KaTeX
// uses to position glyphs.
export function PaperContent({ html }: PaperContentProps) {
  const clean = DOMPurify.sanitize(html, {
    ADD_TAGS: [
      'math', 'mrow', 'mi', 'mo', 'mn', 'msup', 'msub', 'mfrac', 'msqrt',
      'mtable', 'mtr', 'mtd', 'mspace', 'mover', 'munder', 'munderover',
      'annotation', 'semantics',
    ],
    ADD_ATTR: ['style', 'class'],
  });
  return (
    <div
      className="paper-content"
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}
