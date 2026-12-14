import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Resume', href: '#resume' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const onResize = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    mediaQuery.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      mediaQuery.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 backdrop-blur-xl border-b border-[var(--border-subtle)]'
          : 'py-4 sm:py-5 bg-transparent'
      }`}
      style={scrolled ? { backgroundColor: 'var(--nav-scrolled)' } : undefined}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:rounded-full focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:shadow-lg"
        style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-text)' }}
      >
        Skip to content
      </a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-sm font-bold tracking-wide text-[var(--text-primary)] whitespace-nowrap shrink-0"
        >
          <img
            src="/favicon.svg"
            alt=""
            aria-hidden="true"
            width="36"
            height="36"
            className="h-9 w-9 rounded-xl object-cover shadow-md group-hover:scale-105 transition-transform duration-300"
          />
          <span className="text-xs sm:text-sm font-bold tracking-wider uppercase">
            SENSEI_SS
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-700" />}
          </button>

          <a
            href="#contact"
            data-cursor="HIRE"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 whitespace-nowrap"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-text)' }}
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--text-primary)]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="lg:hidden mt-3 mx-4 sm:mx-6 rounded-2xl border border-[var(--border-hover)] backdrop-blur-2xl p-5 flex flex-col gap-4 shadow-2xl"
          style={{ backgroundColor: 'var(--menu-bg)' }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-text)' }}
          >
            Let&apos;s Talk <ArrowUpRight className="w-4 h-4" />
          </a>
        </nav>
      )}
    </header>
  );
}
