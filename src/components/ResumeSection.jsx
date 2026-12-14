import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Eye, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeSection() {
  const [showPdfModal, setShowPdfModal] = useState(false);
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!showPdfModal) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowPdfModal(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [showPdfModal]);

  return (
    <section
      id="resume"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-text)]">
            Curriculum Vitae
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Master Resume
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setShowPdfModal(true)}
            data-cursor="PREVIEW"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
          >
            <Eye className="w-4 h-4 text-[var(--accent-text)]" />
            View PDF
          </button>

          <a
            href={PROFILE.resumePdfPath}
            download="Shreyansh_Srivastava_Resume.pdf"
            data-cursor="SAVE"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-text)' }}
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>
      </div>

      {/* PDF Modal Preview */}
      {showPdfModal && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowPdfModal(false);
          }}
        >
          <div className="relative w-full max-w-4xl h-[82vh] rounded-3xl border border-white/15 bg-[#111318] text-white flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10">
              <div id="resume-modal-title" className="flex items-center gap-2 text-sm font-bold min-w-0">
                <FileText className="w-4 h-4 text-[#e0823d] shrink-0" />
                <span className="truncate">Shreyansh_Srivastava_Resume.pdf</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={PROFILE.resumePdfPath}
                  download="Shreyansh_Srivastava_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B0B0E] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setShowPdfModal(false)}
                  aria-label="Close PDF preview"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-zinc-950 relative">
              <object
                data={PROFILE.resumePdfPath}
                type="application/pdf"
                className="w-full h-full"
              >
                <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <FileText className="w-12 h-12 text-[#e0823d]" />
                  <p className="text-base font-bold text-white">
                    Inline PDF preview isn&apos;t supported in this browser.
                  </p>
                  <p className="text-sm text-zinc-400 max-w-md">
                    You can open the resume in a new tab or download a copy directly.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={PROFILE.resumePdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
                    >
                      Open PDF
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PROFILE.resumePdfPath}
                      download="Shreyansh_Srivastava_Resume.pdf"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B0B0E] px-4 py-2 text-xs font-bold uppercase tracking-wider"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </a>
                  </div>
                </div>
              </object>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
