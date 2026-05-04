'use client';

import { useState, useEffect } from 'react';

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  headings: Heading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 120; // offset for sticky header
      let current = '';
      for (const { id } of headings) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // set initial state
    return () => window.removeEventListener('scroll', onScroll);
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="toc-mobile-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close table of contents' : 'Open table of contents'}
      >
        <span className="toc-toggle-icon">{isOpen ? '✕' : '☰'}</span>
        <span className="toc-toggle-label">Contents</span>
      </button>

      {/* TOC nav */}
      <nav className={`toc-nav ${isOpen ? 'toc-nav-open' : ''}`} aria-label="Table of contents">
        <div className="toc-header">Contents</div>
        <ul className="toc-list">
          {headings.map(({ id, text, level }) => (
            <li key={id} className={`toc-item-li ${level === 3 ? 'toc-sub-li' : ''}`}>
              <a
                href={`#${id}`}
                onClick={() => setIsOpen(false)}
                className={`toc-item ${level === 3 ? 'toc-sub' : ''} ${activeId === id ? 'toc-active' : ''}`}
              >
                {text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
