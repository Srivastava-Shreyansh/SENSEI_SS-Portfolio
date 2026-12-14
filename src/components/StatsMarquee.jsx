const SKILLS_LABELS = [
  'REACT.JS',
  'JAVASCRIPT ES6+',
  'TYPESCRIPT',
  'REDUX TOOLKIT',
  'TAILWIND CSS',
  'GSAP ANIMATIONS',
  'NEXT.JS',
  'PWA ENGINEERING',
];

const MARQUEE_ITEMS = SKILLS_LABELS.flatMap((label) => [label, '•']);

export default function StatsMarquee() {
  return (
    <div
      className="relative z-30 border-y border-[var(--border-subtle)]"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <p className="sr-only">Core technologies: {SKILLS_LABELS.join(', ')}</p>
      <div className="overflow-hidden py-3.5" aria-hidden="true">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className={`font-mono text-xs sm:text-sm tracking-[0.22em] uppercase whitespace-nowrap ${
                item === '•' ? 'text-[var(--accent-text)]' : 'text-[var(--text-secondary)]'
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
