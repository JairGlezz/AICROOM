import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AicroomBot } from './AicroomBot';
import { AicroomLogo } from './AicroomLogo';

/**
 * Executive Welcome Intro Screen featuring the living AICROOM AI robot
 * greeting the visitor alongside the AICROOM brand identity, then exiting
 * with a crisp upward curtain reveal.
 * - Auto-skips when prefers-reduced-motion: reduce is active.
 * - Allows instant dismissal via button, Esc, or Enter.
 */
export const WelcomeIntro: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'done'
      : 'visible';
  });

  useEffect(() => {
    if (phase !== 'visible') return;

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 2350);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        setPhase('exiting');
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(exitTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'exiting') return;
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 620);
    return () => window.clearTimeout(doneTimer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Bienvenida de la Inteligencia Artificial de AICROOM"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-white bg-blueprint-grid px-6 ${
        phase === 'exiting' ? 'intro-curtain-exit' : ''
      }`}
      style={{ overscrollBehavior: 'contain' }}
    >
      {/* Soft Cobalt Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-[#EFF6FF] opacity-90 blur-3xl"
      />

      {/* Skip Button */}
      <button
        type="button"
        onClick={() => setPhase('exiting')}
        className="absolute right-5 top-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-bold text-slate-600 shadow-xs transition-colors hover:border-[#0038FF]/35 hover:text-[#0038FF] sm:right-8 sm:top-7"
      >
        Entrar ahora
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      {/* Center Stage */}
      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        {/* AI Welcome Speech Bubble */}
        <div className="intro-speech-enter inline-flex items-center gap-2 rounded-full border border-[#0038FF]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#0038FF] shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#0038FF]" />
          <span>¡Hola! Soy la IA de AICROOM · Bienvenido</span>
        </div>

        {/* Living AI Robot with Expanding Ripple Ring */}
        <div className="relative mt-7 flex items-center justify-center">
          <span
            aria-hidden="true"
            className="intro-halo-ring absolute h-40 w-40 rounded-full border-2 border-[#0038FF]/25"
          />
          <span
            aria-hidden="true"
            className="intro-halo-ring-delay absolute h-40 w-40 rounded-full border border-[#0038FF]/15"
          />
          <div className="intro-bot-enter">
            <AicroomBot
              size={84}
              variant="cobalt-circle"
              mood="happy"
              label="Robot IA de bienvenida AICROOM"
            />
          </div>
        </div>

        {/* Brand Lockup Reveal */}
        <div className="intro-brand-enter mt-8">
          <AicroomLogo size="lg" />
        </div>

        <p className="intro-subtitle-enter mt-3.5 text-sm font-semibold text-slate-600 sm:text-base">
          Tu <strong className="font-extrabold text-[#0F172A]">FÁBRICA DE TALENTO</strong> con
          Inteligencia Artificial Aplicada
        </p>

        {/* Sleek Linear Progress Bar */}
        <div
          aria-hidden="true"
          className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-[#EFF6FF]"
        >
          <div className="intro-progress-fill h-full w-full origin-left rounded-full bg-[#0038FF]" />
        </div>
      </div>
    </div>
  );
};
