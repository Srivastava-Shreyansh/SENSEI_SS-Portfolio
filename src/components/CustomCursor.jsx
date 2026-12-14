import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const visibleRef = useRef(false);
  const [label, setLabel] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    document.body.classList.add('custom-cursor-active');

    const dot = dotRef.current;
    const ring = ringRef.current;

    const xToDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const yToDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const xToRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const yToRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      if (document.hidden) return;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
      xToDot(e.clientX);
      yToDot(e.clientY);
      xToRing(e.clientX);
      yToRing(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (!target) {
        setLabel('');
        gsap.to(ring, { scale: 1, duration: 0.25 });
        return;
      }
      const customLabel = target.getAttribute('data-cursor') || '';
      setLabel(customLabel);
      gsap.to(ring, {
        scale: customLabel ? 2.1 : 1.5,
        duration: 0.25,
        ease: 'power2.out',
      });
    };

    const onLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      gsap.killTweensOf([dot, ring]);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] hidden md:block transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full transition-colors duration-200"
        style={{ backgroundColor: 'var(--cursor-dot)' }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full border backdrop-blur-[1px] flex items-center justify-center transition-colors duration-200"
        style={{
          borderColor: 'var(--cursor-ring)',
          backgroundColor: 'var(--cursor-fill)',
        }}
      >
        {label && (
          <span
            className="font-mono text-[7px] font-semibold tracking-wider uppercase"
            style={{ color: 'var(--cursor-text)' }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
