const MARQUEE_ITEMS = [
  'REACT.JS',
  '•',
  'JAVASCRIPT ES6+',
  '•',
  'TYPESCRIPT',
  '•',
  'REDUX TOOLKIT',
  '•',
  'TAILWIND CSS',
  '•',
  'GSAP ANIMATIONS',
  '•',
  'NEXT.JS',
  '•',
  'PWA ENGINEERING',
  '•',
];

export default function StatsMarquee() {
  return (
    <section
      className="relative z-30 border-y border-[var(--border-subtle)]"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div className="overflow-hidden py-3.5">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className={`font-mono text-xs sm:text-sm tracking-[0.22em] uppercase whitespace-nowrap ${
                item === '•' ? 'text-[#C46A28]' : 'text-[var(--text-secondary)]'
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
