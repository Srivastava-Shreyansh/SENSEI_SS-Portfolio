import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] pt-20 sm:pt-24 pb-12 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: 'var(--bg-footer)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full blur-[130px]"
        style={{ backgroundColor: 'var(--accent-indigo)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full blur-[130px]"
        style={{ backgroundColor: 'var(--accent-amber)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-[var(--border-subtle)]">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.04]">
              Let&apos;s build something{' '}
              <span className="hero-name-gradient">incredible</span> together.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Seeking a Front-End Development Internship to contribute to real-world React.js &amp; UI engineering teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="COPY"
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105 max-w-full"
              style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-text)' }}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  Email Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  {PROFILE.email}
                </>
              )}
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="MAIL"
              aria-label="Send Email"
              className="h-12 w-12 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[var(--text-muted)] font-mono">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {PROFILE.fullName}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <FileText className="w-4 h-4" />
              Resume
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="TOP"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] hover:border-[#C46A28] hover:text-[#C46A28] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
