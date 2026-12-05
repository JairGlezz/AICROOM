import { useEffect, useState } from 'react';

/**
 * Progressive-enhancement scroll utilities adhering to Modern Web Guidance:
 * - Native CSS Scroll-Driven Animations run in Chrome/Edge/Safari 26/Firefox 159.
 * - JS fallbacks ONLY activate when CSS.supports(...) returns false and reduced motion is off.
 * - Provides lightweight active-section tracking and compact header state.
 */
export function useScrollEnhancements(sectionIds: string[]) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? 'propuesta');

  useEffect(() => {
    const onScrollHeader = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScrollHeader();
    window.addEventListener('scroll', onScrollHeader, { passive: true });
    return () => window.removeEventListener('scroll', onScrollHeader);
  }, []);

  // Active navigation section observer
  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  // Fallback for browsers without native scroll-progress-indicator support
  useEffect(() => {
    if (
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline', 'scroll()')
    ) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const bar = document.querySelector<HTMLElement>('.scroll-progress-bar');
    if (!bar) return;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  // Fallback for browsers without native view-timeline scroll reveals
  useEffect(() => {
    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    if (
      supportsViewTimeline ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.sda-reveal-up, .sda-reveal-up-delay, .sda-reveal-scale, .sda-reveal-left, .sda-reveal-right',
      ),
    );

    targets.forEach((el) => el.classList.add('js-reveal-pending'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('js-reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return { isScrolled, activeSection };
}
