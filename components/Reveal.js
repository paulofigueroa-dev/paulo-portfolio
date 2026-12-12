'use client';

import { useEffect } from 'react';

// Adds `is-visible` to [data-reveal] elements as they scroll into view.
export default function Reveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observe = () => {
      const els = document.querySelectorAll('[data-reveal]:not(.is-visible), .project:not(.is-visible)');
      if (reduce || !('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'));
        return null;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible');
              io.unobserve(e.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      els.forEach((el) => io.observe(el));
      return io;
    };

    let io = observe();
    // Re-observe newly rendered elements (e.g. after filtering projects)
    const mo = new MutationObserver(() => {
      io?.disconnect();
      io = observe();
    });
    mo.observe(document.getElementById('main') || document.body, { childList: true, subtree: true });
    return () => {
      io?.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
