import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <div className="space-y-2 mb-10 sm:mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-text)]">
          Recognition &amp; Credentials
        </p>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Hackathons, Ranks &amp; Certifications
        </h2>
      </div>

      {/* Hyperlinked Achievements Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {ACHIEVEMENTS.map((item) => (
          <a
            key={item.title}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="VIEW"
            className="group glass-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-end gap-2">
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                {item.tag}
              </span>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-text)] transition-colors">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">{item.org}</p>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
              <span>{item.linkLabel}</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </a>
        ))}
      </div>

      {/* Hyperlinked Certifications Strip */}
      <div className="glass-card rounded-3xl p-6 sm:p-8">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-5">
          Certifications &amp; Additional Learning
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CERT"
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--border-hover)] transition-all duration-300"
            >
              <div className="space-y-2">
                <span className="font-mono text-[11px] text-[var(--accent-text)] font-semibold">
                  {cert.year}
                </span>
                <h4 className="text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                  {cert.title}
                </h4>
                <p className="text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                {cert.linkLabel}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
