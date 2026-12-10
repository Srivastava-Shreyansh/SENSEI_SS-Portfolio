import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { scrambleText } from '../utils/textScramble';
import StatsMarquee from './StatsMarquee';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const avatarWrapRef = useRef(null);
  const roleRef = useRef(null);
  const statusRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        [firstNameRef.current, lastNameRef.current],
        { y: 60, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 1.0, stagger: 0.1 }
      ).fromTo(
        avatarWrapRef.current,
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1.05 },
        '-=0.75'
      );

      setTimeout(() => {
        scrambleText(roleRef.current, PROFILE.role, 750);
        scrambleText(statusRef.current, PROFILE.status, 750);
      }, 300);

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
      gsap.to(avatarWrapRef.current, {
        y: 25,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const onMouseMove = (e) => {
      if (!isFinePointer) return;
      const { innerWidth, innerHeight } = window;
      const nx = (e.clientX / innerWidth - 0.5) * 2;
      const ny = (e.clientY / innerHeight - 0.5) * 2;

      if (avatarWrapRef.current) {
        gsap.to(avatarWrapRef.current, {
          x: nx * 12,
          y: ny * 7,
          rotateY: nx * 3.5,
          rotateX: -ny * 2.5,
          duration: 0.7,
          ease: 'power2.out',
        });
      }
      if (firstNameRef.current && lastNameRef.current) {
        gsap.to([firstNameRef.current, lastNameRef.current], {
          x: -nx * 7,
          y: -ny * 4,
          duration: 0.9,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', onMouseMove);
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
        <div className="pointer-events-none absolute inset-x-0 top-[6%] sm:top-[5%] md:top-[4%] z-10 flex flex-col items-center justify-center px-3 overflow-hidden">
          <h1
            ref={firstNameRef}
            className="hero-name-text hero-name-gradient text-[13vw] sm:text-[13.2vw] md:text-[13vw] tracking-[-0.045em] whitespace-nowrap"
          >
            {PROFILE.firstName}
          </h1>
          <p
            ref={lastNameRef}
            className="hero-name-text hero-name-gradient text-[12vw] sm:text-[12.2vw] md:text-[12vw] tracking-[-0.045em] whitespace-nowrap mt-1 sm:mt-2"
            aria-hidden="true"
          >
            {PROFILE.lastName}
          </p>
        </div>

        {/* 3D Avatar Foreground (Layer 2 — centered & scaled up to waist) */}
        <div className="relative z-20 mx-auto flex items-end justify-center w-full h-full pointer-events-none">
          <div
            ref={avatarWrapRef}
            className="relative flex h-full justify-center items-end will-change-transform"
            style={{ perspective: '1000px' }}
          >
            <img
              src="/avatar.png"
              alt="Shreyansh Srivastava 3D Avatar"
              className="h-[114%] sm:h-[116%] w-auto max-w-none object-contain translate-y-[13%] sm:translate-y-[14%] drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)] select-none"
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

      {/* Bottom Metadata + Kinetic Marquee inside first-fold */}
      <div className="relative z-30 w-full">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 sm:gap-4 border-t lg:border-t-0 border-[var(--border-subtle)]">
          <div className="space-y-1">
            <p
              ref={roleRef}
              className="font-mono text-xs sm:text-sm font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase"
            >
              {PROFILE.role}
            </p>
            <p className="text-[11px] sm:text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase">
              {PROFILE.tagline}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
            <div className="sm:text-right space-y-1">
              <p className="inline-flex items-center font-mono text-xs font-semibold tracking-[0.14em] text-[#C46A28] uppercase">
                <span ref={statusRef}>{PROFILE.status}</span>
              </p>
              <p className="text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                {PROFILE.location}
              </p>
            </div>

            <a
              href="#about"
              data-cursor="SCROLL"
              aria-label="Scroll to About section"
              className="h-10 w-10 shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] backdrop-blur-md flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all duration-300"
            >
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </div>

        <StatsMarquee />
      </div>
    </section>
  );
}
