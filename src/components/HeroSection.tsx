import React, { useState } from 'react';
import {
  ArrowRight,
  AlertTriangle,
  TrendingUp,
  Route,
  ShieldCheck,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { RadarChart, type RadarMetric } from './RadarChart';
import { AicroomBot } from './AicroomBot';
import { COMPETENCY_RADAR_LABELS, courseTitle } from '../data/aicroomData';
import { Link } from '../routes/router';

interface HeroSectionProps {
  onOpenPilotModal: () => void;
}

interface HeroPreviewProfile {
  tabLabel: string;
  name: string;
  role: string;
  area: string;
  readiness: number;
  criticalGapTitle: string;
  criticalGapDelta: string;
  retentionLift: string;
  metrics: RadarMetric[];
  path: string[];
}

const PREVIEW_PROFILES: HeroPreviewProfile[] = [
  {
    tabLabel: 'Gerente',
    name: 'Carlos M.',
    role: 'Gerente Operativo',
    area: 'Manufactura · 28 colaboradores',
    readiness: 68,
    criticalGapTitle: 'Liderazgo estratégico',
    criticalGapDelta: '-28 pts',
    retentionLift: '3 módulos prioritarios',
    metrics: [
      { label: COMPETENCY_RADAR_LABELS.conoce_equipo, score: 74, target: 82 },
      { label: COMPETENCY_RADAR_LABELS.delegacion, score: 58, target: 84 },
      { label: COMPETENCY_RADAR_LABELS.empatia, score: 66, target: 78 },
      { label: COMPETENCY_RADAR_LABELS.trabajo_equipo, score: 82, target: 82 },
      { label: COMPETENCY_RADAR_LABELS.liderazgo_estrategico, score: 54, target: 82 },
      { label: COMPETENCY_RADAR_LABELS.comunicacion_asertiva, score: 74, target: 84 },
    ],
    path: [
      courseTitle('liderazgo_estrategico'),
      courseTitle('delegacion'),
      courseTitle('empatia'),
    ],
  },
  {
    tabLabel: 'Coordinador',
    name: 'Mariana R.',
    role: 'Coordinadora de Área',
    area: 'Servicios Profesionales · 12 personas',
    readiness: 74,
    criticalGapTitle: 'Empatizar y escucha',
    criticalGapDelta: '-19 pts',
    retentionLift: '2 módulos prioritarios',
    metrics: [
      { label: COMPETENCY_RADAR_LABELS.conoce_equipo, score: 64, target: 78 },
      { label: COMPETENCY_RADAR_LABELS.delegacion, score: 78, target: 76 },
      { label: COMPETENCY_RADAR_LABELS.empatia, score: 56, target: 75 },
      { label: COMPETENCY_RADAR_LABELS.trabajo_equipo, score: 84, target: 82 },
      { label: COMPETENCY_RADAR_LABELS.liderazgo_estrategico, score: 76, target: 70 },
      { label: COMPETENCY_RADAR_LABELS.comunicacion_asertiva, score: 82, target: 80 },
    ],
    path: [
      courseTitle('empatia'),
      courseTitle('conoce_equipo'),
      courseTitle('trabajo_equipo'),
    ],
  },
  {
    tabLabel: 'Director',
    name: 'Andrés V.',
    role: 'Director Comercial',
    area: 'Comercio B2B · 64 colaboradores',
    readiness: 79,
    criticalGapTitle: 'Delegación clara',
    criticalGapDelta: '-18 pts',
    retentionLift: '2 módulos de escala',
    metrics: [
      { label: COMPETENCY_RADAR_LABELS.conoce_equipo, score: 80, target: 80 },
      { label: COMPETENCY_RADAR_LABELS.delegacion, score: 68, target: 86 },
      { label: COMPETENCY_RADAR_LABELS.empatia, score: 76, target: 80 },
      { label: COMPETENCY_RADAR_LABELS.trabajo_equipo, score: 82, target: 80 },
      { label: COMPETENCY_RADAR_LABELS.liderazgo_estrategico, score: 86, target: 90 },
      { label: COMPETENCY_RADAR_LABELS.comunicacion_asertiva, score: 84, target: 88 },
    ],
    path: [
      courseTitle('delegacion'),
      courseTitle('liderazgo_estrategico'),
      courseTitle('comunicacion_asertiva'),
    ],
  },
];

const KINETIC_ROW_ONE = [
  'PROGRAMA DE CAPACITACIÓN DE TALENTO + IA = FÁBRICA DE TALENTO',
  'ENTRENAMIENTO EN HABILIDADES BLANDAS PARA LÍDERES',
  'LÍDERES ESTRATÉGICOS',
  'DIAGNÓSTICO IA 24/7',
  'MODELO DEL ICEBERG',
  'RETENCIÓN DE TALENTO',
];

const KINETIC_ROW_TWO = [
  courseTitle('conoce_equipo'),
  courseTitle('delegacion'),
  courseTitle('empatia'),
  courseTitle('trabajo_equipo'),
  courseTitle('liderazgo_estrategico'),
  courseTitle('comunicacion_asertiva'),
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenPilotModal }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const profile = PREVIEW_PROFILES[activeIdx];

  return (
    <>
      <section
        id="propuesta"
        className="parallax-scene relative overflow-x-clip border-b border-slate-100 bg-white bg-blueprint-grid"
      >
        {/* Architectural Parallax Background Geometric Marks */}
        <div
          aria-hidden="true"
          className="parallax-layer pointer-events-none absolute -right-24 top-10 hidden select-none lg:block"
          style={
            {
              '--parallax-from': '-18px',
              '--parallax-to': '64px',
            } as React.CSSProperties
          }
        >
          <svg width="560" height="560" viewBox="0 0 560 560" fill="none">
            <path
              d="M310 20L520 490H400L310 280L225 490H105L310 20Z"
              stroke="#0038FF"
              strokeOpacity="0.06"
              strokeWidth="2"
              fill="#EFF6FF"
              fillOpacity="0.4"
            />
            <circle cx="310" cy="280" r="210" stroke="#0038FF" strokeOpacity="0.06" strokeDasharray="6 8" />
          </svg>
        </div>

        {/* Soft architectural gradient wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#EFF6FF]/65 to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Editorial B2B Narrative */}
            <div className="lg:col-span-6">
              <div className="hero-stagger-1 inline-flex items-center gap-2.5 rounded-full border border-[#0038FF]/20 bg-white/95 px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#0038FF] shadow-xs">
                <span className="flex h-2 w-2 rounded-full bg-[#0038FF]" />
                <span>FÁBRICA DE TALENTO · INTELIGENCIA ARTIFICIAL APLICADA</span>
              </div>

              <h1 className="hero-stagger-2 mt-7 text-[2.65rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#0F172A] sm:text-5xl lg:text-[3.75rem]">
                Construye y potencia{' '}
                <span className="relative inline-block text-[#0038FF]">
                  líderes de alto impacto
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 14"
                    fill="none"
                    className="absolute -bottom-2 left-0 w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 10.5C78 3.5 224 2.5 318 9.5"
                      stroke="#0038FF"
                      strokeOpacity="0.28"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="hero-stagger-3 mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                <strong className="font-bold text-[#0F172A]">
                  Programa de capacitación de entrenamiento en habilidades blandas para líderes
                </strong>{' '}
                impulsado con Inteligencia Artificial. Diagnostica brechas, reduce la rotación de
                personal y fortalece el liderazgo en MiPyMEs sin necesidad de un departamento de
                RRHH especializado.
              </p>

              {/* Editorial Left-Bar Thesis Statement */}
              <div className="hero-stagger-3 mt-7 border-l-[3px] border-[#0038FF] bg-gradient-to-r from-[#EFF6FF]/85 via-[#F8FAFC] to-transparent py-3.5 pl-5 pr-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
                  Propósito Estratégico
                </p>
                <p className="mt-1 text-base font-extrabold text-[#0F172A] sm:text-lg">
                  Líderes estratégicos como apuesta del crecimiento empresarial
                </p>
              </div>

              {/* Action Buttons */}
              <div className="hero-stagger-4 mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#diagnostico"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0038FF] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0038FF]/25 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0038FF]"
                >
                  <Sparkles className="h-4 w-4" />
                  Evaluar un líder con IA (Demo)
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <button
                  type="button"
                  onClick={onOpenPilotModal}
                  className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-[#0F172A] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0038FF]/40 hover:bg-[#F8FAFC] hover:text-[#0038FF]"
                >
                  Conocer el programa piloto
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#0038FF]" />
                </button>
              </div>

              <Link
                to="/acceso"
                className="hero-stagger-4 mt-4 inline-flex items-center gap-2 rounded font-bold text-[#0038FF] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Explorar plataforma <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>

              {/* Clean Architectural Key Facts Bar */}
              <div className="hero-stagger-4 mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-7">
                <div>
                  <p className="text-2xl font-extrabold text-[#0F172A]">43%</p>
                  <p className="mt-0.5 text-xs leading-snug text-slate-500">
                    renuncias ligadas a mal liderazgo
                  </p>
                </div>
                <div className="border-l border-slate-200 pl-4">
                  <p className="text-2xl font-extrabold text-[#0038FF]">24/7</p>
                  <p className="mt-0.5 text-xs leading-snug text-slate-500">
                    diagnóstico IA y rutas activas
                  </p>
                </div>
                <div className="border-l border-slate-200 pl-4">
                  <p className="flex items-center gap-1 text-2xl font-extrabold text-[#0F172A]">
                    <ShieldCheck className="h-5 w-5 text-[#0038FF]" />
                    <span>ARCO</span>
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-slate-500">
                    ética y blindaje LFPDPPP
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Layered Executive Console (Zero-Overlap Architecture) */}
            <div className="relative space-y-3.5 lg:col-span-6">
              {/* Top Non-Overlapping Status Row: Alert Pill + Living AI Companion */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-amber-200/90 bg-white px-4 py-2.5 shadow-md shadow-slate-900/[0.05]">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                      Brecha prioritaria IA
                    </p>
                    <p className="text-xs font-extrabold text-[#0F172A]">
                      {profile.criticalGapTitle}{' '}
                      <span className="text-amber-700">{profile.criticalGapDelta}</span>
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#0038FF]/15 bg-[#EFF6FF]/90 px-3.5 py-2 shadow-xs">
                  <AicroomBot size={24} variant="cobalt-circle" mood="idle" />
                  <div className="pr-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0038FF]">
                      IA AICROOM Activa
                    </p>
                    <p className="text-[11px] font-semibold text-[#0F172A]">
                      Evaluando habilidades blandas
                    </p>
                  </div>
                </div>
              </div>

              {/* Primary Executive Workspace Card */}
              <div
                className="parallax-layer relative z-10 rounded-[26px] border border-slate-200/90 bg-white p-5 shadow-2xl shadow-slate-900/[0.08] sm:p-7"
                style={
                  {
                    '--parallax-from': '6px',
                    '--parallax-to': '-12px',
                  } as React.CSSProperties
                }
              >
                {/* Console Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <AicroomBot size={26} variant="cobalt-circle" mood="idle" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
                        AICROOM AI ENGINE
                      </p>
                      <p className="text-xs font-bold text-[#0F172A]">
                        Radiografía de Liderazgo
                      </p>
                    </div>
                  </div>

                  {/* Interactive Role Tabs */}
                  <div className="inline-flex rounded-xl bg-[#F1F5F9] p-1 text-xs font-semibold">
                    {PREVIEW_PROFILES.map((item, idx) => (
                      <button
                        key={item.role}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`cursor-pointer rounded-lg px-2.5 py-1 transition-all ${
                          activeIdx === idx
                            ? 'bg-white text-[#0038FF] shadow-xs'
                            : 'text-slate-600 hover:text-[#0F172A]'
                        }`}
                      >
                        {item.tabLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Leader Profile Strip + Readiness Gauge */}
                <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl bg-[#F8FAFC] px-4 py-3.5">
                  <div>
                    <p className="text-[11px] font-medium text-slate-500">{profile.area}</p>
                    <h2 className="mt-0.5 text-base font-extrabold text-[#0F172A] sm:text-lg">
                      {profile.name} · {profile.role}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-[#0038FF]/15 bg-white px-3.5 py-2">
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Preparación
                      </p>
                      <p className="text-xl font-extrabold leading-none text-[#0038FF]">
                        {profile.readiness}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Live Hexagonal Radar Chart */}
                <div className="mt-4 rounded-2xl border border-slate-100 bg-white px-3 py-4">
                  <div className="mb-2 flex items-center justify-between px-2 text-[11px]">
                    <span className="font-bold text-slate-600">Perfil actual vs. meta del rol</span>
                    <span className="inline-flex items-center gap-3 text-[10px] font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-[#0038FF]" />
                        Actual
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full border border-dashed border-slate-500" />
                        Meta
                      </span>
                    </span>
                  </div>
                  <RadarChart metrics={profile.metrics} size={275} compact />
                </div>

                {/* Suggested Path ("Tu sendero") */}
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0038FF]">
                      <Route className="h-3.5 w-3.5" />
                      Ruta sugerida · “Tu sendero”
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Clock className="h-3 w-3 text-[#0038FF]" />
                      Acceso 24/7
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {profile.path.map((mod, idx) => (
                      <span
                        key={mod}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold ${
                          idx === 0
                            ? 'border-[#0038FF]/30 bg-[#EFF6FF] text-[#0038FF]'
                            : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A]'
                        }`}
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-current/15 text-[10px]">
                          {idx + 1}
                        </span>
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Status Card (Cleanly Docked Below — Zero Overlap) */}
              <div className="relative z-20 flex items-center justify-between gap-4 rounded-2xl border border-[#0038FF]/20 bg-[#0F172A] px-5 py-3.5 text-white shadow-xl shadow-slate-900/15">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0038FF] text-white">
                    <TrendingUp className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-300">
                      Fábrica de Talento Activa
                    </p>
                    <p className="text-xs font-bold text-white">
                      {profile.retentionLift} · Seguimiento consultivo
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-blue-300" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Kinetic Typographic Band (100% driven by user scroll, zero auto-play) */}
      <div
        aria-hidden="true"
        className="kinetic-strip-wrapper overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] py-5 select-none"
      >
        <div className="kinetic-rail-left flex w-max items-center gap-6 whitespace-nowrap">
          {[...KINETIC_ROW_ONE, ...KINETIC_ROW_ONE].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-6 text-xs font-extrabold tracking-[0.2em] text-[#0F172A]/85 sm:text-sm"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#0038FF]" />
            </span>
          ))}
        </div>
        <div className="kinetic-rail-right mt-2.5 flex w-max items-center gap-6 whitespace-nowrap">
          {[...KINETIC_ROW_TWO, ...KINETIC_ROW_TWO].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-6 text-[11px] font-bold tracking-[0.16em] text-[#0038FF]/75 sm:text-xs"
            >
              <span>{item}</span>
              <span className="h-px w-6 bg-slate-300" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
};
