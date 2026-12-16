import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  BrainCircuit,
  ScanSearch,
  Route,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

type ExpressionId = 'listening' | 'scanning' | 'inspired' | 'celebrating';

interface ScrollChapter {
  id: string;
  step: string;
  expression: ExpressionId;
  expressionLabel: string;
  botStatus: string;
  botMessage: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CHAPTERS: ScrollChapter[] = [
  {
    id: 'ai-story-01',
    step: '01',
    expression: 'listening',
    expressionLabel: 'Atenta',
    botStatus: 'Escuchando el contexto del líder',
    botMessage: 'Analizo el rol y los retos diarios del área sin frenar la operación.',
    eyebrow: 'Comprensión Contextual 24/7',
    title: 'Escucha el día a día de cada líder de área',
    description:
      'La IA de AICROOM comienza entendiendo la realidad operativa de coordinadores, supervisores, gerentes y directores mediante escenarios prácticos adaptados al tamaño de tu empresa.',
    highlights: [
      'Evaluación ágil de 12 a 15 minutos desde cualquier navegador',
      'Benchmark ajustado automáticamente al nivel jerárquico',
    ],
    metricLabel: 'Disponibilidad',
    metricValue: '24/7',
    icon: BrainCircuit,
  },
  {
    id: 'ai-story-02',
    step: '02',
    expression: 'scanning',
    expressionLabel: 'Analizando',
    botStatus: 'Escaneando brechas conductuales',
    botMessage: 'Identifico con precisión qué habilidades sostienen la permanencia del equipo.',
    eyebrow: 'Lectura Profunda del Iceberg',
    title: 'Detecta brechas invisibles antes de perder talento',
    description:
      'Más allá de los resultados técnicos, la IA contrasta 6 competencias esenciales —empatía, delegación, comunicación asertiva, trabajo en equipo, conocimiento del equipo y liderazgo estratégico— para señalar prioridades reales.',
    highlights: [
      'Clasificación inmediata entre brechas prioritarias y fortalezas',
      'Visibilidad clara para dueños, directores y administradores de progreso',
    ],
    metricLabel: 'Dimensiones clave',
    metricValue: '6 pilares',
    icon: ScanSearch,
  },
  {
    id: 'ai-story-03',
    step: '03',
    expression: 'inspired',
    expressionLabel: 'Creativa',
    botStatus: 'Diseñando “Tu sendero” a la medida',
    botMessage: '¡Listo! Conecté cada brecha con módulos prácticos y retos ejecutables.',
    eyebrow: 'Programa de Capacitación de Entrenamiento en Habilidades Blandas',
    title: 'Convierte cada brecha en una ruta personalizada',
    description:
      'En lugar de cursos genéricos, la IA ensambla un programa de capacitación de entrenamiento en habilidades blandas para líderes con microcápsulas, guías descargables y retos prácticos aplicables esa misma semana.',
    highlights: [
      'Programa de capacitación de talento + Inteligencia Artificial = Fábrica de Talento',
      'Aprendizaje práctico sin desconectar al líder de sus metas',
    ],
    metricLabel: 'Módulos activos',
    metricValue: '24 módulos',
    icon: Route,
  },
  {
    id: 'ai-story-04',
    step: '04',
    expression: 'celebrating',
    expressionLabel: 'Celebrando',
    botStatus: 'Líderes estratégicos en crecimiento',
    botMessage: 'Mejor clima, menor rotación y equipos alineados al crecimiento empresarial.',
    eyebrow: 'Evolución y Monitoreo Continuo',
    title: 'Mide el avance real y consolida líderes de alto impacto',
    description:
      'Conforme el líder completa cápsulas y ejecuta retos con su equipo, la IA actualiza su radar de competencias y entrega reportes claros de evolución para sostener la retención del talento.',
    highlights: [
      'Seguimiento continuo del progreso individual y por departamento',
      'Acompañamiento consultivo para asegurar adopción duradera',
    ],
    metricLabel: 'Foco en retención',
    metricValue: '+Impacto',
    icon: TrendingUp,
  },
];

interface ExpressiveFaceProps {
  expression: ExpressionId;
  scrollTiltDeg: number;
  scrollFloatPx: number;
}

const ExpressiveAicroomFace: React.FC<ExpressiveFaceProps> = ({
  expression,
  scrollTiltDeg,
  scrollFloatPx,
}) => {
  const headTransform =
    expression === 'listening'
      ? `translateY(${scrollFloatPx}px) rotate(${scrollTiltDeg - 3.5}deg)`
      : expression === 'scanning'
        ? `translateY(${scrollFloatPx}px) rotate(${scrollTiltDeg * 0.4}deg) scale(1.02)`
        : expression === 'inspired'
          ? `translateY(${scrollFloatPx - 4}px) rotate(${scrollTiltDeg + 3}deg) scale(1.04)`
          : `translateY(${scrollFloatPx - 6}px) rotate(${scrollTiltDeg}deg) scale(1.06)`;

  return (
    <div
      className="relative flex items-center justify-center transition-transform duration-500 ease-out"
      style={{ transform: headTransform }}
    >
      <svg
        width="230"
        height="210"
        viewBox="0 0 180 165"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible drop-shadow-[0_18px_28px_rgba(0,56,255,0.22)]"
        role="img"
        aria-label={`Rostro animado de la IA AICROOM con expresión ${expression}`}
      >
        <defs>
          <linearGradient id="aiStageGrad" x1="25" y1="55" x2="145" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0038FF" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <clipPath id="visorClip">
            <rect x="33" y="65" width="94" height="68" rx="34" />
          </clipPath>
        </defs>

        {/* 3 Four-point sparkles that react dynamically to expression */}
        <g
          className={`ai-expr-sparkle-1 transition-transform duration-500 ${
            expression === 'inspired' || expression === 'celebrating' ? 'scale-110' : 'scale-95'
          }`}
          style={{ transformOrigin: '144px 44px' }}
        >
          <path
            d="M144 26C146 37 151 42 162 44C151 46 146 51 144 62C142 51 137 46 126 44C137 42 142 37 144 26Z"
            fill="#0038FF"
          />
        </g>
        <g className="ai-expr-sparkle-2" style={{ transformOrigin: '162px 26px' }}>
          <path
            d="M162 18C163 23 165 25 170 26C165 27 163 29 162 34C161 29 159 27 154 26C159 25 161 23 162 18Z"
            fill="#1D4ED8"
          />
        </g>
        <g className="ai-expr-sparkle-3" style={{ transformOrigin: '162px 66px' }}>
          <path
            d="M162 54C163.5 61 167 64.5 174 66C167 67.5 163.5 71 162 78C160.5 71 157 67.5 150 66C157 64.5 160.5 61 162 54Z"
            fill={expression === 'celebrating' ? '#0038FF' : '#3B82F6'}
          />
        </g>

        {/* Broadcast Signal Arcs */}
        <path
          className={expression === 'scanning' ? 'ai-expr-wave-fast' : 'ai-expr-wave'}
          d="M57 38C57 25.3 67.3 15 80 15C92.7 15 103 25.3 103 38"
          stroke="#0038FF"
          strokeWidth="6.5"
          strokeLinecap="round"
          style={{ transformOrigin: '80px 38px' }}
        />
        {(expression === 'inspired' || expression === 'celebrating') && (
          <path
            className="ai-expr-wave-outer"
            d="M46 38C46 19.2 61.2 4 80 4C98.8 4 114 19.2 114 38"
            stroke="#0038FF"
            strokeOpacity="0.32"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ transformOrigin: '80px 38px' }}
          />
        )}

        {/* Antenna Ball & Stem */}
        <circle cx="80" cy="39" r="9.5" fill="#0038FF" />
        <rect x="76" y="46" width="8" height="15" rx="3" fill="#0038FF" />

        {/* Left & Right Ear Nubs */}
        <path d="M24 85C16.5 85 11 91.5 11 99.5C11 107.5 16.5 114 24 114" fill="#0038FF" />
        <path d="M136 85C143.5 85 149 91.5 149 99.5C149 107.5 143.5 114 136 114" fill="#0038FF" />

        {/* Outer Capsule Head Shell */}
        <rect
          x="24"
          y="56"
          width="112"
          height="86"
          rx="43"
          fill="url(#aiStageGrad)"
        />
        {/* Crisp White Inner Rim */}
        <rect
          x="32"
          y="64"
          width="96"
          height="70"
          rx="35"
          fill="#0F172A"
          fillOpacity="0.16"
          stroke="#FFFFFF"
          strokeWidth="5"
        />

        {/* Dynamic Scanning Beam (Visible during 'scanning') */}
        {expression === 'scanning' && (
          <g clipPath="url(#visorClip)">
            <rect
              className="ai-expr-scanline"
              x="32"
              y="66"
              width="96"
              height="10"
              fill="#FFFFFF"
              fillOpacity="0.28"
            />
          </g>
        )}

        {/* FACIAL EXPRESSIONS */}
        {expression === 'listening' && (
          <g className="ai-expr-blink" style={{ transformOrigin: '80px 97px' }}>
            {/* Curious attentive eyes looking slightly left toward the text */}
            <circle cx="57" cy="96" r="9" fill="#FFFFFF" />
            <circle cx="99" cy="96" r="9" fill="#FFFFFF" />
            <circle cx="54.5" cy="94" r="3" fill="#0038FF" />
            <circle cx="96.5" cy="94" r="3" fill="#0038FF" />
            {/* Subtle attentive small mouth dot/curve */}
            <path
              d="M73 114C76 116.5 82 116.5 85 114"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        )}

        {expression === 'scanning' && (
          <g>
            {/* Focused analytical eyes */}
            <rect x="48" y="90" width="22" height="11" rx="5.5" fill="#FFFFFF" />
            <rect x="90" y="90" width="22" height="11" rx="5.5" fill="#FFFFFF" />
            {/* Thinking straight-focused mouth */}
            <line
              x1="69"
              y1="114"
              x2="91"
              y2="114"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        )}

        {expression === 'inspired' && (
          <g className="ai-expr-blink" style={{ transformOrigin: '80px 94px' }}>
            {/* Bright wide eyes with sparkle glint */}
            <circle cx="60" cy="94" r="10" fill="#FFFFFF" />
            <circle cx="100" cy="94" r="10" fill="#FFFFFF" />
            <circle cx="63.5" cy="90.5" r="3" fill="#0038FF" />
            <circle cx="103.5" cy="90.5" r="3" fill="#0038FF" />
            {/* Warm confident smile */}
            <path
              d="M66 112C70.5 119.5 89.5 119.5 94 112"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {expression === 'celebrating' && (
          <g>
            {/* Joyful curved smiling eyes (^ ^) */}
            <path
              d="M49 98C53 87 65 87 69 98"
              stroke="#FFFFFF"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d="M91 98C95 87 107 87 111 98"
              stroke="#FFFFFF"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            {/* Big joyful open smile */}
            <path
              d="M65 111C70 122 90 122 95 111"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Subtle rosy-light blue cheeks */}
            <circle cx="46" cy="107" r="4.5" fill="#93C5FD" fillOpacity="0.65" />
            <circle cx="114" cy="107" r="4.5" fill="#93C5FD" fillOpacity="0.65" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const AiCompanionScrollSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Continuous scroll tracking for smooth face tilt, progress ring, and chapter transitions
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const totalScrollable = Math.max(1, rect.height - viewportH * 0.55);
      const raw = (viewportH * 0.32 - rect.top) / totalScrollable;
      const clamped = Math.max(0, Math.min(1, raw));

      setScrollProgress(prefersReduced ? 0 : clamped);

      const nextChapter = Math.min(
        CHAPTERS.length - 1,
        Math.max(0, Math.floor(clamped * CHAPTERS.length * 0.999)),
      );
      setActiveIdx(nextChapter);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const currentChapter = CHAPTERS[activeIdx];
  // Smooth micro-tilt & float tied continuously to scroll progress
  const scrollTiltDeg = Math.sin(scrollProgress * Math.PI * 3) * 4.5;
  const scrollFloatPx = Math.cos(scrollProgress * Math.PI * 4) * 7;

  const ringRadius = 128;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - Math.max(0.08, scrollProgress));

  const scrollToChapter = (chapterId: string, idx: number) => {
    setActiveIdx(idx);
    document.getElementById(chapterId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      ref={sectionRef}
      id="experiencia-ia"
      className="relative overflow-x-clip border-b border-slate-100 bg-white py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-[#EFF6FF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
            <Sparkles className="h-3.5 w-3.5" />
            Experiencia Interactiva con Scroll · IA AICROOM
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
            Una Inteligencia Artificial viva que acompaña cada paso del líder
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600">
            Desplázate hacia abajo y observa cómo la IA de AICROOM reacciona en cada etapa del
            desarrollo de talento humano dentro de tu empresa.
          </p>
        </div>

        {/* Split Scrollytelling Grid: Left Kinetic Cards + Right Sticky Expressive AI Face */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Kinetic Scroll Information Cards */}
          <div className="space-y-8 lg:col-span-6">
            {CHAPTERS.map((chapter, idx) => {
              const Icon = chapter.icon;
              const isActive = idx === activeIdx;
              const distance = idx - activeIdx;
              const shiftClass = isActive
                ? 'translate-x-0 sm:translate-x-3 scale-100 opacity-100 border-[#0038FF]/40 bg-white shadow-2xl shadow-slate-900/[0.07]'
                : distance < 0
                  ? '-translate-x-1 scale-[0.98] opacity-65 border-slate-200/80 bg-[#F8FAFC]'
                  : 'translate-x-0 scale-[0.985] opacity-75 border-slate-200 bg-[#F8FAFC] hover:opacity-100';

              return (
                <article
                  key={chapter.id}
                  id={chapter.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative cursor-pointer rounded-3xl border p-6 transition-all duration-500 ease-out sm:p-8 ${shiftClass}`}
                >
                  {/* Animated Vertical Cobalt Indicator Bar on Left */}
                  <div
                    aria-hidden="true"
                    className={`absolute bottom-6 left-0 top-6 w-1 rounded-r-full transition-all duration-500 ${
                      isActive ? 'bg-[#0038FF] opacity-100' : 'bg-slate-200 opacity-0'
                    }`}
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#0038FF] text-white shadow-md shadow-[#0038FF]/25'
                            : 'bg-[#EFF6FF] text-[#0038FF]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0038FF]">
                          Etapa {chapter.step} · {chapter.eyebrow}
                        </span>
                      </div>
                    </div>

                    <div className="hidden rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-1.5 text-right sm:block">
                      <p className="text-[10px] font-bold uppercase text-slate-400">
                        {chapter.metricLabel}
                      </p>
                      <p className="text-xs font-extrabold text-[#0038FF]">{chapter.metricValue}</p>
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#0F172A] sm:text-2xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {chapter.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {chapter.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-semibold text-[#0F172A]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0038FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Sticky Expressive Living AI Face Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative overflow-hidden rounded-[32px] border border-[#0038FF]/15 bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF] p-6 shadow-2xl shadow-slate-900/[0.06] sm:p-8">
              {/* Top Stage Bar */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0038FF] shadow-xs ring-1 ring-[#0038FF]/15">
                  <span className="h-2 w-2 rounded-full bg-[#0038FF]" />
                  Expresión: {currentChapter.expressionLabel}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Etapa {currentChapter.step} / 0{CHAPTERS.length}
                </span>
              </div>

              {/* Dynamic Speech Bubble */}
              <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm transition-all duration-300">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0038FF]">
                  {currentChapter.botStatus}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  “{currentChapter.botMessage}”
                </p>
              </div>

              {/* Central Circular Stage with Scroll Progress Ring + Expressive AI Face */}
              <div className="relative mx-auto my-6 flex h-[286px] w-[286px] items-center justify-center sm:h-[310px] sm:w-[310px]">
                {/* Soft Aura Behind Face */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-[#0038FF]/[0.07] blur-2xl"
                />

                {/* Continuous Scroll Progress Ring */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  viewBox="0 0 280 280"
                  aria-hidden="true"
                >
                  <circle
                    cx="140"
                    cy="140"
                    r={ringRadius}
                    fill="none"
                    stroke="#DBEAFE"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="140"
                    cy="140"
                    r={ringRadius}
                    fill="none"
                    stroke="#0038FF"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-[stroke-dashoffset] duration-150 ease-out"
                  />
                </svg>

                {/* Expressive Living AI Face */}
                <ExpressiveAicroomFace
                  expression={currentChapter.expression}
                  scrollTiltDeg={scrollTiltDeg}
                  scrollFloatPx={scrollFloatPx}
                />
              </div>

              {/* Interactive Expression Switcher Pills */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {CHAPTERS.map((ch, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => scrollToChapter(ch.id, idx)}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-center text-xs font-bold transition-all ${
                        selected
                          ? 'border-[#0038FF] bg-[#0038FF] text-white shadow-sm shadow-[#0038FF]/25'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-[#0038FF]/30 hover:text-[#0038FF]'
                      }`}
                    >
                      {ch.step} · {ch.expressionLabel}
                    </button>
                  );
                })}
              </div>

              {/* Bottom CTA Link to Live Simulator */}
              <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs">
                <span className="font-medium text-slate-600">
                  ¿Quieres probarla con un caso real?
                </span>
                <a
                  href="#diagnostico"
                  className="inline-flex items-center gap-1 font-extrabold text-[#0038FF] hover:text-[#1D4ED8]"
                >
                  Ir al diagnóstico IA
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
