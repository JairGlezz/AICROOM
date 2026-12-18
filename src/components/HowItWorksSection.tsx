import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  ScanSearch,
  Route,
  Handshake,
  CheckCircle2,
  ArrowRight,
  Layers,
  Sparkles,
  BarChart3,
} from 'lucide-react';
import { SlideReveal } from './SlideReveal';

interface HowItWorksSectionProps {
  onOpenPilotModal: () => void;
}

type ExpressionId = 'listening' | 'scanning' | 'inspired' | 'celebrating';

interface WorkflowStep {
  id: string;
  step: string;
  expression: ExpressionId;
  expressionLabel: string;
  botStatus: string;
  botMessage: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  artifactTitle: string;
  artifactStatus: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STEPS: WorkflowStep[] = [
  {
    id: 'step-01',
    step: '01',
    expression: 'listening',
    expressionLabel: 'Atenta',
    botStatus: 'Escuchando el contexto del líder',
    botMessage: 'Evalúo escenarios prácticos de cada rol sin detener la operación del área.',
    title: 'Diagnóstico con IA disponible 24/7',
    subtitle: 'Evaluación sin fricción operativa',
    description:
      'Tus líderes actuales o perfiles candidatos a ascenso completan evaluaciones psicométricas y de escenarios prácticos desde cualquier dispositivo, sin detener la operación del área.',
    highlight: 'Tiempo promedio de evaluación: 12 a 15 minutos',
    artifactTitle: 'Evaluación Conductual Activa',
    artifactStatus: 'Disponible 24/7 · Nube Segura',
    icon: Clock,
  },
  {
    id: 'step-02',
    step: '02',
    expression: 'scanning',
    expressionLabel: 'Analizando',
    botStatus: 'Escaneando brechas conductuales',
    botMessage: 'Contrasto 6 competencias clave frente al estándar del rol para detectar prioridades.',
    title: 'Mapa de brechas y potencial real',
    subtitle: 'Visibilidad ejecutiva para dirección',
    description:
      'El motor de IA analiza la base sumergida del iceberg, contrasta resultados frente al estándar del rol y entrega una lectura cristalina sobre qué fortalezas consolidar y qué brechas generan riesgo de rotación.',
    highlight: 'Adiós a decisiones basadas solo en intuición o antigüedad',
    artifactTitle: 'Índice de Preparación por Rol',
    artifactStatus: 'Comparativa automática vs. Benchmark',
    icon: ScanSearch,
  },
  {
    id: 'step-03',
    step: '03',
    expression: 'inspired',
    expressionLabel: 'Creativa',
    botStatus: 'Diseñando “Tu sendero” a la medida',
    botMessage: '¡Listo! Conecté cada brecha con módulos y retos del programa de habilidades blandas.',
    title: 'Ruta personalizada (“Tu sendero”)',
    subtitle: 'Fábrica de Talento a la medida',
    description:
      'Cada brecha detectada se traduce automáticamente en una ruta estructurada dentro del programa de capacitación de entrenamiento en habilidades blandas para líderes: microcápsulas, prácticas guiadas con IA y herramientas aplicables en el puesto.',
    highlight: 'Capacitación exacta: cero horas perdidas en cursos genéricos',
    artifactTitle: 'Secuencia Dinámica de Módulos',
    artifactStatus: 'Progreso medible semana a semana',
    icon: Route,
  },
  {
    id: 'step-04',
    step: '04',
    expression: 'celebrating',
    expressionLabel: 'Celebrando',
    botStatus: 'Líderes estratégicos en crecimiento',
    botMessage: 'Acompañamiento humano + IA para retener talento y consolidar mejores resultados.',
    title: 'Acompañamiento',
    subtitle: 'Consultoría humana para adopción real',
    description:
      'Un agente de negocios y facilitador de AICROOM acompaña a dirección general y a tus líderes durante el despliegue, asegurando uso real de la plataforma y mejoras tangibles en clima y retención.',
    highlight: 'Transición gradual hacia autonomía total sin área de RRHH',
    artifactTitle: 'Facilitador Consultivo Asignado',
    artifactStatus: 'Sesiones de calibración con dirección',
    icon: Handshake,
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

        {/* 3 Four-point sparkles reacting dynamically to expression */}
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
        <rect x="24" y="56" width="112" height="86" rx="43" fill="url(#aiStageGrad)" />

        {/* Crisp White Inner Visor Rim */}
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

        {/* Dynamic Scanning Beam during 'scanning' */}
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
            <circle cx="57" cy="96" r="9" fill="#FFFFFF" />
            <circle cx="99" cy="96" r="9" fill="#FFFFFF" />
            <circle cx="54.5" cy="94" r="3" fill="#0038FF" />
            <circle cx="96.5" cy="94" r="3" fill="#0038FF" />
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
            <rect x="48" y="90" width="22" height="11" rx="5.5" fill="#FFFFFF" />
            <rect x="90" y="90" width="22" height="11" rx="5.5" fill="#FFFFFF" />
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
            <circle cx="60" cy="94" r="10" fill="#FFFFFF" />
            <circle cx="100" cy="94" r="10" fill="#FFFFFF" />
            <circle cx="63.5" cy="90.5" r="3" fill="#0038FF" />
            <circle cx="103.5" cy="90.5" r="3" fill="#0038FF" />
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
            <path
              d="M65 111C70 122 90 122 95 111"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="46" cy="107" r="4.5" fill="#93C5FD" fillOpacity="0.65" />
            <circle cx="114" cy="107" r="4.5" fill="#93C5FD" fillOpacity="0.65" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenPilotModal }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Continuous scroll tracking synced with the 4 workflow steps & expressive AI face
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const totalScrollable = Math.max(1, rect.height - viewportH * 0.45);
      const raw = (viewportH * 0.32 - rect.top) / totalScrollable;
      const clamped = Math.max(0, Math.min(1, raw));

      setScrollProgress(prefersReduced ? 0 : clamped);

      const nextStep = Math.min(
        STEPS.length - 1,
        Math.max(0, Math.floor(clamped * STEPS.length * 0.999)),
      );
      setActiveStepIdx(nextStep);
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

  const currentStep = STEPS[activeStepIdx];
  const scrollTiltDeg = Math.sin(scrollProgress * Math.PI * 3) * 4.5;
  const scrollFloatPx = Math.cos(scrollProgress * Math.PI * 4) * 7;

  const ringRadius = 128;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - Math.max(0.08, scrollProgress));

  const scrollToStep = (stepId: string, idx: number) => {
    setActiveStepIdx(idx);
    document.getElementById(stepId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="modelo"
      className="relative overflow-x-clip border-b border-slate-100 bg-white py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <SlideReveal transition="zoom-uncover">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-[#EFF6FF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
                <Layers className="h-3.5 w-3.5" />
                Modelo Híbrido · Tecnología + Acompañamiento Humano
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
                Tecnología 24/7 respaldada por acompañamiento humano
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                En las MiPyMEs, el software abandonado no transforma la cultura. Por eso combinamos
                inteligencia artificial con acompañamiento consultivo hasta lograr adopción real.
              </p>
            </div>

            <div className="rounded-2xl border border-[#0038FF]/20 bg-[#EFF6FF]/65 px-5 py-3.5 lg:max-w-sm">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0038FF]">
                Filosofía AICROOM
              </p>
              <p className="mt-0.5 text-sm font-extrabold text-[#0F172A]">
                “Líderes estratégicos como apuesta del crecimiento empresarial”
              </p>
            </div>
          </div>
        </SlideReveal>

        {/* Split Scrollytelling: Left Kinetic 4 Steps + Right Sticky Expressive AI Face */}
        <div ref={trackRef} className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Kinetic Scroll Milestone Cards */}
          <div className="space-y-7 lg:col-span-6">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = idx === activeStepIdx;
              const distance = idx - activeStepIdx;
              const kineticClass = isHighlighted
                ? 'translate-x-0 sm:translate-x-3 scale-100 opacity-100 border-[#0038FF]/40 bg-white shadow-2xl shadow-slate-900/[0.07]'
                : distance < 0
                  ? '-translate-x-1 scale-[0.98] opacity-65 border-slate-200/80 bg-[#F8FAFC]'
                  : 'translate-x-0 scale-[0.985] opacity-80 border-slate-200 bg-[#F8FAFC] hover:opacity-100';

              return (
                <article
                  key={item.id}
                  id={item.id}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`relative cursor-pointer scroll-mt-28 rounded-3xl border p-6 transition-all duration-500 ease-out sm:p-8 ${kineticClass}`}
                >
                  {/* Animated Vertical Cobalt Indicator Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute bottom-6 left-0 top-6 w-1 rounded-r-full transition-all duration-500 ${
                      isHighlighted ? 'bg-[#0038FF] opacity-100' : 'bg-slate-200 opacity-0'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                          isHighlighted
                            ? 'bg-[#0038FF] text-white shadow-md shadow-[#0038FF]/25'
                            : 'bg-[#EFF6FF] text-[#0038FF]'
                        }`}
                      >
                        <Icon className="h-5.5 w-5.5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0038FF]">
                          Paso {item.step} · {item.subtitle}
                        </p>
                        <h3 className="mt-0.5 text-xl font-extrabold text-[#0F172A]">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {item.description}
                  </p>

                  {/* Mini UI Artifact Strip inside each Step */}
                  <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3.5 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2.5">
                      {idx % 2 === 0 ? (
                        <Sparkles className="h-4 w-4 shrink-0 text-[#0038FF]" />
                      ) : (
                        <BarChart3 className="h-4 w-4 shrink-0 text-[#0038FF]" />
                      )}
                      <div>
                        <p className="text-xs font-extrabold text-[#0F172A]">{item.artifactTitle}</p>
                        <p className="text-[11px] text-slate-500">{item.highlight}</p>
                      </div>
                    </div>
                    <span className="inline-flex self-start rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#0038FF] ring-1 ring-[#0038FF]/15 sm:self-center">
                      {item.artifactStatus}
                    </span>
                  </div>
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
                  IA AICROOM · {currentStep.expressionLabel}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Paso {currentStep.step} / 0{STEPS.length}
                </span>
              </div>

              {/* Dynamic Speech Bubble */}
              <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm transition-all duration-300">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0038FF]">
                  {currentStep.botStatus}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  “{currentStep.botMessage}”
                </p>
              </div>

              {/* Central Circular Stage with Scroll Progress Ring + Expressive AI Face */}
              <div className="relative mx-auto my-6 flex h-[286px] w-[286px] items-center justify-center sm:h-[310px] sm:w-[310px]">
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

                <ExpressiveAicroomFace
                  expression={currentStep.expression}
                  scrollTiltDeg={scrollTiltDeg}
                  scrollFloatPx={scrollFloatPx}
                />
              </div>

              {/* Interactive Step / Expression Pills */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {STEPS.map((st, idx) => {
                  const selected = idx === activeStepIdx;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => scrollToStep(st.id, idx)}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-center text-xs font-bold transition-all ${
                        selected
                          ? 'border-[#0038FF] bg-[#0038FF] text-white shadow-sm shadow-[#0038FF]/25'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-[#0038FF]/30 hover:text-[#0038FF]'
                      }`}
                    >
                      {st.step} · {st.expressionLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* High-Impact Pilot Offer Banner */}
        <SlideReveal transition="unfold-x">
          <div className="mt-16 overflow-hidden rounded-[32px] bg-[#0F172A] p-7 text-white shadow-2xl shadow-slate-900/15 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full bg-[#0038FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Intervención Piloto Híbrida B2B
                </span>
                <h3 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
                  Valida AICROOM con tus líderes antes de escalar a suscripción mensual
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Diseñado para dueños, directores generales y responsables de RRHH en MiPyMEs que
                  quieren resultados verificables desde la primera intervención, sin fricción técnica.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    'Sin departamento interno de RRHH requerido',
                    'Diagnóstico IA + reporte ejecutivo de brechas',
                    'Ruta personalizada “Tu sendero” en Fábrica de Talento',
                    'Acompañamiento presencial/remoto con agente de negocios',
                  ].map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2 text-xs font-semibold text-blue-100"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white p-6 text-[#0F172A] shadow-lg sm:p-7 lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Inversión de Piloto Inicial
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-[#0F172A]">
                    $4,500
                  </span>
                  <span className="text-sm font-bold text-slate-500">MXN</span>
                </div>
                <p className="mt-1 text-xs font-bold text-[#0038FF]">
                  Escalable a planes mensuales con 3 meses de prueba a bajo costo
                </p>
                <div className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
                  Incluye facturación empresarial, soporte técnico dedicado y opción de talleres
                  complementarios o evaluaciones adicionales con IA.
                </div>
                <button
                  type="button"
                  onClick={onOpenPilotModal}
                  className="group mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0038FF] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0038FF]/25 transition-all hover:bg-[#1D4ED8]"
                >
                  Iniciar programa piloto
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </SlideReveal>
      </div>
    </section>
  );
};
