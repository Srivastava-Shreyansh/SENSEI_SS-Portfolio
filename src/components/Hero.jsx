import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import StatsMarquee from './StatsMarquee';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready = true }) {
  const heroRef = useRef(null);
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const backdropParallaxRef = useRef(null);
  const avatarScrollRef = useRef(null);
  const avatarParallaxRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !ready || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        [firstNameRef.current, lastNameRef.current],
        { y: 48, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.95, stagger: 0.08 }
      ).fromTo(
        avatarScrollRef.current,
        { y: 36, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 1.0 },
        '-=0.72'
      );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      // Scroll parallax stays on separate wrappers so it never fights pointer parallax.
      gsap.to(firstNameRef.current, {
        x: -28,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to(lastNameRef.current, {
        x: 28,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to(avatarScrollRef.current, {
        y: 25,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);

    // Subtle bounded x/y depth parallax only (no fake 3D tilting of a flat PNG).
    const onMouseMove = (e) => {
      if (!isFinePointer || document.hidden) return;
      const { innerWidth, innerHeight } = window;
      const nx = Math.max(-1, Math.min(1, (e.clientX / innerWidth - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (e.clientY / innerHeight - 0.5) * 2));

      if (avatarParallaxRef.current) {
        gsap.to(avatarParallaxRef.current, {
          x: nx * 10,
          y: ny * 5,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      if (backdropParallaxRef.current) {
        gsap.to(backdropParallaxRef.current, {
          x: -nx * 6,
          y: -ny * 3,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const onMouseLeave = () => {
      if (avatarParallaxRef.current) {
        gsap.to(avatarParallaxRef.current, { x: 0, y: 0, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
      }
      if (backdropParallaxRef.current) {
        gsap.to(backdropParallaxRef.current, { x: 0, y: 0, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
      }
    };

    if (isFinePointer) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
    }

    return () => {
      ctx.revert();
      if (isFinePointer) {
        window.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseleave', onMouseLeave);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden flex flex-col justify-between pt-16 sm:pt-20"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      {/* Dual-tone studio rim lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-[360px] w-[360px] sm:h-[500px] sm:w-[500px] rounded-full blur-[130px] sm:blur-[140px]"
        style={{ backgroundColor: 'var(--accent-indigo)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 h-[360px] w-[360px] sm:h-[520px] sm:w-[520px] rounded-full blur-[130px] sm:blur-[150px]"
        style={{ backgroundColor: 'var(--accent-amber)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-noise opacity-50"
      />

      {/* Main Hero Stage (Backdrop Text + Centered Waist-Up Avatar) */}
      <div className="relative flex-1 min-h-0 flex flex-col justify-end items-center w-full overflow-hidden">
        {/* Monumental Backdrop Typography (Layer 1) */}
        <div
          ref={backdropParallaxRef}
          className="pointer-events-none absolute inset-x-0 top-[6%] sm:top-[5%] md:top-[4%] z-10 flex flex-col items-center justify-center px-3 overflow-hidden"
        >
          <h1 className="flex flex-col items-center">
            <span
              ref={firstNameRef}
              className="hero-name-text hero-name-gradient text-[13vw] sm:text-[13.2vw] md:text-[13vw] tracking-[-0.045em] whitespace-nowrap"
            >
              {PROFILE.firstName}
            </span>
            <span
              ref={lastNameRef}
              className="hero-name-text hero-name-gradient text-[12vw] sm:text-[12.2vw] md:text-[12vw] tracking-[-0.045em] whitespace-nowrap mt-1 sm:mt-2"
            >
              {PROFILE.lastName}
            </span>
          </h1>
        </div>

        {/* Avatar Foreground (Layer 2 — centered & scaled up to waist) */}
        <div
          ref={avatarScrollRef}
          className="relative z-20 mx-auto flex items-end justify-center w-full h-full pointer-events-none"
        >
          <div
            ref={avatarParallaxRef}
            className="relative flex h-full justify-center items-end"
          >
            <img
              src="/avatar.png"
              alt="Illustrated avatar of Shreyansh Srivastava waving while holding a tablet"
              width="576"
              height="971"
              decoding="async"
              fetchPriority="high"
              className="h-[114%] sm:h-[116%] w-auto max-w-none object-contain translate-y-[13%] sm:translate-y-[14%] drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)] select-none"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-12 sm:h-16"
          style={{
            background:
              'linear-gradient(to top, var(--bg-canvas) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Scroll cue + Kinetic Marquee inside first-fold */}
      <div className="relative z-30 w-full">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-4 flex items-center justify-end">
          <a
            href="#about"
            data-cursor="SCROLL"
            aria-label="Scroll to About section"
            className="h-10 w-10 shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] backdrop-blur-md flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all duration-300"
          >
            <ArrowDown className="w-4 h-4 motion-safe:animate-bounce" />
          </a>
        </div>

        <StatsMarquee />
      </div>
    </section>
  );
}
