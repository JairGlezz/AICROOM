import React, { useEffect, useState } from 'react';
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
import { AicroomBot } from './AicroomBot';

interface HowItWorksSectionProps {
  onOpenPilotModal: () => void;
}

const STEPS = [
  {
    id: 'step-01',
    step: '01',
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
    title: 'Mapa de brechas y potencial real',
    subtitle: 'Visibilidad ejecutiva para dirección',
    description:
      'El motor de IA analiza la base sumergida del iceberg, contrasta resultados frente al estándar del rol y entrega una lectura cristalina sobre qué fortalezas consolidar y qué brechas generan riesgo de rotación.',
    highlight: 'Adiós a ascensos basados solo en intuición o antigüedad',
    artifactTitle: 'Índice de Preparación por Rol',
    artifactStatus: 'Comparativa automática vs. Benchmark',
    icon: ScanSearch,
  },
  {
    id: 'step-03',
    step: '03',
    title: 'Ruta personalizada (“Tu sendero”)',
    subtitle: 'Fábrica de Talento a la medida',
    description:
      'Cada brecha detectada se traduce automáticamente en una ruta estructurada dentro de las 6 materias oficiales: microcápsulas, prácticas guiadas con IA y herramientas aplicables en el puesto.',
    highlight: 'Capacitación exacta: cero horas perdidas en cursos genéricos',
    artifactTitle: 'Secuencia Dinámica de Módulos',
    artifactStatus: 'Progreso medible semana a semana',
    icon: Route,
  },
  {
    id: 'step-04',
    step: '04',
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

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenPilotModal }) => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Scrollytelling active milestone tracker
  useEffect(() => {
    const cards = STEPS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = STEPS.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveStepIdx(idx);
          }
        });
      },
      { rootMargin: '-32% 0px -45% 0px', threshold: 0.2 },
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="modelo"
      className="relative overflow-x-clip border-b border-slate-100 bg-white py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sticky Scrollytelling Split Layout */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Column: Narrative + Live Step Progress Rail */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SlideReveal transition="zoom-uncover">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-[#EFF6FF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
              <Layers className="h-3.5 w-3.5" />
              Modelo Híbrido · “Rueditas de la Bicicleta”
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] text-[#0F172A] sm:text-4xl">
              Tecnología 24/7 respaldada por acompañamiento humano
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              En las MiPyMEs, el software abandonado no transforma la cultura. Por eso combinamos
              inteligencia artificial evaluadora con un agente de negocios que acompaña el arranque
              hasta lograr adopción real.
            </p>

            {/* Mandatory Key Phrase Callout with Living AICROOM Bot */}
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[#0038FF]/20 bg-[#EFF6FF]/65 p-4">
              <AicroomBot size={36} variant="cobalt-circle" mood="idle" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0038FF]">
                  Filosofía AICROOM
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-[#0F172A] sm:text-base">
                  “Líderes estratégicos como apuesta del crecimiento empresarial”
                </p>
              </div>
            </div>

            {/* Live Scrollytelling Progress Rail */}
            <nav
              aria-label="Pasos del modelo operativo"
              className="mt-8 hidden space-y-2 border-l-2 border-slate-100 pl-5 lg:block"
            >
              {STEPS.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                const isPast = idx < activeStepIdx;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`group relative flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#0038FF]'
                        : isPast
                          ? 'text-slate-700 hover:bg-[#F8FAFC]'
                          : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] h-3 w-3 rounded-full border-2 transition-all ${
                        isActive
                          ? 'scale-125 border-[#0038FF] bg-[#0038FF]'
                          : isPast
                            ? 'border-[#0038FF] bg-white'
                            : 'border-slate-300 bg-white'
                      }`}
                    />
                    <span>
                      {item.step}. {item.title}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-transform ${
                        isActive ? 'translate-x-0.5 text-[#0038FF]' : 'opacity-0 group-hover:opacity-60'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>
            </SlideReveal>
          </div>

          {/* Right Scrolling Column: 4 Architectural Milestone Cards */}
          <div className="space-y-6 lg:col-span-7">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = idx === activeStepIdx;
              return (
                <SlideReveal key={item.id} transition="push-right" delayMs={idx * 65}>
                <article
                  id={item.id}
                  className={`scroll-mt-28 rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${
                    isHighlighted
                      ? 'border-[#0038FF]/35 bg-white shadow-xl shadow-slate-900/[0.06]'
                      : 'border-slate-200 bg-[#F8FAFC]/80 hover:bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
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
                </SlideReveal>
              );
            })}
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
                  <div key={point} className="flex items-start gap-2 text-xs font-semibold text-blue-100">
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
