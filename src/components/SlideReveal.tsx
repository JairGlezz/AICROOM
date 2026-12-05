import React, { useEffect, useRef, useState } from 'react';

export type SlideTransitionType =
  | 'wipe-right'
  | 'split-vertical'
  | 'push-right'
  | 'push-left'
  | 'flip-3d'
  | 'zoom-uncover'
  | 'diagonal-glide'
  | 'unfold-x';

interface SlideRevealProps {
  transition: SlideTransitionType;
  delayMs?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Presentation-style section entrance wrapper inspired by PowerPoint/Keynote slide transitions.
 * - Triggers a distinct CSS keyframe transition when entering the viewport.
 * - Clears animation/transform/clip-path upon completion (onAnimationEnd) so focus rings
 *   and nested position:sticky elements work without interference.
 * - Respects prefers-reduced-motion by settling immediately to the visible state.
 */
export const SlideReveal: React.FC<SlideRevealProps> = ({
  transition,
  delayMs = 0,
  className = '',
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'hidden' | 'entering' | 'settled'>(() => {
    if (typeof window === 'undefined') return 'settled';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'settled'
      : 'hidden';
  });

  useEffect(() => {
    if (phase !== 'entering') return;
    const el = innerRef.current;
    if (!el || typeof el.getAnimations !== 'function') return;
    if (el.getAnimations().length === 0) {
      setPhase('settled');
    }
  }, [phase]);

  useEffect(() => {
    if (phase !== 'hidden') return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase('entering');
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -48px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [phase]);

  const wrapperClass =
    transition === 'flip-3d' && phase !== 'settled'
      ? 'slide-perspective-stage'
      : '';

  const innerClass =
    phase === 'settled'
      ? ''
      : phase === 'entering'
        ? `ppt-slide-enter ppt-${transition}`
        : `ppt-slide-hidden ppt-pre-${transition}`;

  return (
    <div ref={ref} className={`${wrapperClass} ${className}`}>
      <div
        ref={innerRef}
        className={innerClass}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && phase === 'entering') {
            setPhase('settled');
          }
        }}
        style={
          phase === 'entering' && delayMs > 0
            ? ({ animationDelay: `${delayMs}ms` } as React.CSSProperties)
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
};
