import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const MIN_DURATION_MS = 1350;
const MAX_WAIT_MS = 2800;

export default function Preloader({ theme = 'dark', onRevealStart, onComplete }) {
  const containerRef = useRef(null);
  const pathLeftRef = useRef(null);
  const pathRightRef = useRef(null);
  const dotRef = useRef(null);
  const wordmarkRef = useRef(null);
  const progressBarRef = useRef(null);
  const counterRef = useRef(null);
  const revealedRef = useRef(false);
  const [done, setDone] = useState(false);

  const isLight = theme === 'light';

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const finish = () => {
      document.body.style.overflow = previousOverflow;
      setDone(true);
      onComplete?.();
    };

    if (prefersReducedMotion) {
      onRevealStart?.();
      const quickTimer = window.setTimeout(() => {
        if (!containerRef.current) {
          finish();
          return;
        }
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.out',
          onComplete: finish,
        });
      }, 120);
      return () => {
        window.clearTimeout(quickTimer);
        document.body.style.overflow = previousOverflow;
      };
    }

    const startTime = performance.now();
    let assetsReady = false;
    let minElapsed = false;

    const triggerExit = () => {
      if (revealedRef.current || !containerRef.current) return;
      revealedRef.current = true;

      const exitTl = gsap.timeline({ onComplete: finish });
      exitTl
        .to(counterRef.current, {
          opacity: 0,
          y: -10,
          duration: 0.28,
          ease: 'power2.in',
        })
        .to(
          [wordmarkRef.current, progressBarRef.current?.parentElement],
          {
            opacity: 0,
            y: -12,
            duration: 0.3,
            ease: 'power2.in',
          },
          '<'
        )
        .call(() => {
          onRevealStart?.();
        })
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
        });
    };

    const maybeExit = () => {
      if (assetsReady && minElapsed) {
        triggerExit();
      }
    };

    const markAssetsReady = () => {
      assetsReady = true;
      maybeExit();
    };

    // Wait for fonts + avatar image (or window load) without hanging forever.
    const avatarPromise = new Promise((resolve) => {
      const img = new Image();
      img.src = '/avatar.png';
      if (img.complete) {
        resolve();
      } else {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
      }
    });

    const fontsPromise =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    Promise.all([avatarPromise, fontsPromise]).then(markAssetsReady);

    const progressState = { value: 0 };

    const ctx = gsap.context(() => {
      const leftPath = pathLeftRef.current;
      const rightPath = pathRightRef.current;

      if (leftPath && rightPath) {
        const leftLen = leftPath.getTotalLength();
        const rightLen = rightPath.getTotalLength();
        gsap.set(leftPath, { strokeDasharray: leftLen, strokeDashoffset: leftLen });
        gsap.set(rightPath, { strokeDasharray: rightLen, strokeDashoffset: rightLen });

        gsap.to(leftPath, {
          strokeDashoffset: 0,
          duration: 0.95,
          ease: 'power3.inOut',
        });
        gsap.to(rightPath, {
          strokeDashoffset: 0,
          duration: 0.95,
          delay: 0.14,
          ease: 'power3.inOut',
        });
      }

      gsap.fromTo(
        dotRef.current,
        { scale: 0, opacity: 0, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.45, delay: 0.72, ease: 'back.out(2.2)' }
      );

      gsap.fromTo(
        wordmarkRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, delay: 0.25, ease: 'power3.out' }
      );

      gsap.to(progressState, {
        value: 100,
        duration: MIN_DURATION_MS / 1000,
        ease: 'power2.inOut',
        onUpdate: () => {
          const rounded = Math.round(progressState.value);
          if (counterRef.current) {
            counterRef.current.textContent = String(rounded).padStart(2, '0');
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${progressState.value / 100})`;
          }
        },
        onComplete: () => {
          minElapsed = true;
          const elapsed = performance.now() - startTime;
          if (elapsed >= MIN_DURATION_MS) {
            maybeExit();
          }
        },
      });
    }, containerRef);

    const safetyTimer = window.setTimeout(() => {
      assetsReady = true;
      minElapsed = true;
      triggerExit();
    }, MAX_WAIT_MS);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete, onRevealStart]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-between overflow-hidden select-none px-6 py-8 sm:px-10 sm:py-10"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      {/* Matching dual-tone studio rim lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] rounded-full blur-[130px]"
        style={{ backgroundColor: 'var(--accent-indigo)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-1/4 h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] rounded-full blur-[130px]"
        style={{ backgroundColor: 'var(--accent-amber)' }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 studio-noise opacity-50" />

      {/* Top architectural registration hairline */}
      <div className="relative z-10 w-full max-w-7xl flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: 'var(--accent-text)' }}
          />
          Portfolio
        </span>
        <span>2026</span>
      </div>

      {/* Center bespoke SVG monogram draw animation (matches favicon.svg & navbar icon) */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <svg
          viewBox="0 0 64 64"
          className="h-24 w-24 sm:h-28 sm:w-28 drop-shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="preloaderMonogramGrad" x1="12" y1="14" x2="52" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isLight ? '#1e3a8a' : '#dbeafe'} />
              <stop offset="50%" stopColor={isLight ? '#111318' : '#f4f4f6'} />
              <stop offset="100%" stopColor={isLight ? '#c2410c' : '#fed7aa'} />
            </linearGradient>
          </defs>

          <rect
            x="1"
            y="1"
            width="62"
            height="62"
            rx="16"
            fill={isLight ? 'rgba(255,255,255,0.75)' : '#0b0b0e'}
            stroke={isLight ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.12)'}
            strokeWidth="1.5"
          />

          <path
            ref={pathLeftRef}
            d="M27.5 22.5C27.5 20.5 25.6 19.2 22.8 19.2C19.8 19.2 17.8 20.7 17.8 22.8C17.8 25.1 20 26.2 23.2 27.2C26.7 28.3 29.2 30.1 29.2 33.8C29.2 37.9 25.8 40.8 21.2 40.8C17.1 40.8 14.2 38.8 13.6 35.6"
            stroke="url(#preloaderMonogramGrad)"
            strokeWidth="4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={pathRightRef}
            d="M49.6 22.5C49.6 20.5 47.7 19.2 44.9 19.2C41.9 19.2 39.9 20.7 39.9 22.8C39.9 25.1 42.1 26.2 45.3 27.2C48.8 28.3 51.3 30.1 51.3 33.8C51.3 37.9 47.9 40.8 43.3 40.8C39.2 40.8 36.3 38.8 35.7 35.6"
            stroke="url(#preloaderMonogramGrad)"
            strokeWidth="4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle ref={dotRef} cx="32.4" cy="46.5" r="2.4" fill="var(--accent-text)" />
        </svg>

        <div ref={wordmarkRef} className="text-center space-y-1.5">
          <p className="text-sm sm:text-base font-bold tracking-[0.34em] uppercase text-[var(--text-primary)]">
            SENSEI_SS
          </p>
        </div>
      </div>

      {/* Bottom architectural progress rail + tabular-nums counter */}
      <div className="relative z-10 w-full max-w-7xl flex items-end justify-between gap-6">
        <div className="flex-1 max-w-xs sm:max-w-sm space-y-2">
          <div className="h-[1px] w-full overflow-hidden" style={{ backgroundColor: 'var(--border-subtle)' }}>
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left"
              style={{
                transform: 'scaleX(0)',
                background: isLight
                  ? 'linear-gradient(90deg, #1e3a8a 0%, #111318 55%, #c2410c 100%)'
                  : 'linear-gradient(90deg, #93c5fd 0%, #f4f4f6 55%, #e0823d 100%)',
              }}
            />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
            Initializing Experience
          </p>
        </div>

        <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums tracking-tight text-[var(--text-primary)] leading-none">
          <span ref={counterRef}>00</span>
          <span className="text-sm sm:text-base ml-0.5" style={{ color: 'var(--accent-text)' }}>
            %
          </span>
        </p>
      </div>
    </div>
  );
}
