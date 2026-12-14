const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%';

export function scrambleText(element, finalText, duration = 650) {
  if (!element) return () => {};

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    element.textContent = finalText;
    return () => {};
  }

  const start = performance.now();
  const length = finalText.length;
  let rafId = null;
  let cancelled = false;

  function frame(now) {
    if (cancelled) return;
    const progress = Math.min((now - start) / duration, 1);
    const revealedCount = Math.floor(progress * length);

    let output = '';
    for (let i = 0; i < length; i++) {
      if (finalText[i] === ' ') {
        output += ' ';
      } else if (i < revealedCount) {
        output += finalText[i];
      } else {
        output += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
    }

    element.textContent = output;
    if (progress < 1) {
      rafId = requestAnimationFrame(frame);
    } else {
      element.textContent = finalText;
    }
  }

  rafId = requestAnimationFrame(frame);

  return () => {
    cancelled = true;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }
    element.textContent = finalText;
  };
}
