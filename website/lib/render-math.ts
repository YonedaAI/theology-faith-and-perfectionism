import katex from 'katex';
import fs from 'fs';
import path from 'path';

// KaTeX built-in commands that must NOT be overridden with identity mappings
// (overriding them causes infinite recursion in KaTeX's macro expander)
const KATEX_BUILTINS = new Set([
  '\\hat', '\\bar', '\\vec', '\\tilde', '\\dot', '\\ddot', '\\check', '\\acute', '\\grave',
  '\\breve', '\\ring', '\\widehat', '\\widetilde',
  '\\bigwedge', '\\bigvee', '\\bigcap', '\\bigcup', '\\sum', '\\prod', '\\int',
  '\\alpha', '\\beta', '\\gamma', '\\delta', '\\epsilon', '\\zeta', '\\eta', '\\theta',
  '\\iota', '\\kappa', '\\lambda', '\\mu', '\\nu', '\\xi', '\\pi', '\\rho', '\\sigma',
  '\\tau', '\\upsilon', '\\phi', '\\chi', '\\psi', '\\omega',
  '\\Delta', '\\Gamma', '\\Lambda', '\\Phi', '\\Pi', '\\Psi', '\\Sigma', '\\Theta',
  '\\Upsilon', '\\Xi', '\\Omega',
  '\\mathbb', '\\mathbf', '\\mathit', '\\mathsf', '\\mathtt', '\\mathrm', '\\mathcal',
  '\\mathnormal', '\\boldsymbol',
  '\\frac', '\\dfrac', '\\tfrac', '\\cfrac',
  '\\sqrt', '\\left', '\\right', '\\over', '\\text',
  '\\neg', '\\not', '\\wedge', '\\vee', '\\land', '\\lor',
  '\\forall', '\\exists', '\\in', '\\notin', '\\subset', '\\subseteq', '\\supset',
  '\\to', '\\rightarrow', '\\leftarrow', '\\Rightarrow', '\\Leftarrow',
  '\\bigl', '\\bigr', '\\Bigl', '\\Bigr',
  '\\mathrm', '\\operatorname',
  '\\cdot', '\\cdots', '\\ldots', '\\vdots', '\\ddots',
  '\\leq', '\\geq', '\\neq', '\\approx', '\\equiv', '\\sim',
  '\\pm', '\\mp', '\\times', '\\div',
  '\\pmod', '\\bmod',
  '\\color', '\\textcolor',
  '\\begin', '\\end',
]);

// Extract \newcommand macros from LaTeX source files
function extractMacrosFromLatex(latexDir: string): Record<string, string> {
  const macros: Record<string, string> = {};

  try {
    if (!fs.existsSync(latexDir)) return macros;
    const files = fs.readdirSync(latexDir).filter((f: string) => f.endsWith('.tex'));

    for (const file of files) {
      const content = fs.readFileSync(path.join(latexDir, file), 'utf-8');

      // Match \newcommand{\name}{def} and \newcommand{\name}[n]{def}
      const newcmdRegex = /\\(?:re)?newcommand\{(\\[a-zA-Z@]+)\}(?:\[(\d+)\])?\{([^}]*(?:\{[^}]*\}[^}]*)*)\}/g;
      let match;
      while ((match = newcmdRegex.exec(content)) !== null) {
        const [, cmd, , def] = match;
        if (cmd && def !== undefined && !KATEX_BUILTINS.has(cmd)) {
          macros[cmd] = def;
        }
      }
    }
  } catch {
    // silently continue if extraction fails
  }

  return macros;
}

// Render math spans produced by pandoc:
// <span class="math inline">\(...\)</span>
// <span class="math display">\[...\]</span>
export function renderMath(html: string): string {
  const latexDir = path.join(process.cwd(), '..', 'papers', 'latex');
  const macros = extractMacrosFromLatex(latexDir);

  // Handle display math: <span class="math display">\[...\]</span>
  // Using [\s\S]+? to match across newlines (ES2018 's' flag equivalent)
  html = html.replace(
    /<span class="math display">\\\[([\s\S]+?)\\\]<\/span>/g,
    (_, tex) => {
      try {
        return katex.renderToString(tex.trim(), {
          displayMode: true,
          throwOnError: false,
          trust: true,
          macros,
          strict: false,
        });
      } catch {
        return `<span class="math-error">${tex}</span>`;
      }
    }
  );

  // Handle inline math: <span class="math inline">\(...\)</span>
  html = html.replace(
    /<span class="math inline">\\\(([\s\S]+?)\\\)<\/span>/g,
    (_, tex) => {
      try {
        return katex.renderToString(tex.trim(), {
          displayMode: false,
          throwOnError: false,
          trust: true,
          macros,
          strict: false,
        });
      } catch {
        return `<span class="math-error">${tex}</span>`;
      }
    }
  );

  return html;
}
