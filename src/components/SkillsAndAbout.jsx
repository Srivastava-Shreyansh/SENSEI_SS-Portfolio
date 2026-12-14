import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsAndAbout() {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full blur-[130px]"
        style={{ backgroundColor: 'var(--accent-indigo)' }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Summary & Education */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-text)]">
              About &amp; Education
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Engineering UI with Precision &amp; Motion
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {PROFILE.summary}
          </p>

          <div className="glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
                Education
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                {PROFILE.education.graduation}
              </span>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {PROFILE.education.institution}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Technical Arsenal */}
        <div id="skills" className="lg:col-span-7 space-y-5 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)]">
              Technical Skills Arsenal
            </p>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Languages: {PROFILE.languages.join(' · ')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="glass-card rounded-3xl p-6 space-y-4"
              >
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{group.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] hover:bg-[#C46A28] hover:text-white hover:border-[#C46A28] transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
