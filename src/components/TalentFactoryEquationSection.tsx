import React from 'react';
import {
  GraduationCap,
  Plus,
  Equal,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { AicroomBot } from './AicroomBot';
import { SlideReveal } from './SlideReveal';

interface TalentFactoryEquationSectionProps {
  onOpenPilotModal: () => void;
}

export const TalentFactoryEquationSection: React.FC<TalentFactoryEquationSectionProps> = ({
  onOpenPilotModal,
}) => {
  return (
    <section
      id="fabrica-formula"
      className="relative overflow-x-clip border-b border-slate-100 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideReveal transition="unfold-x">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-[#EFF6FF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
              <Layers className="h-3.5 w-3.5" />
              Ecuación AICROOM · Formación + Tecnología
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] text-[#0F172A] sm:text-4xl lg:text-[2.65rem]">
              Así nace nuestra <span className="text-[#0038FF]">FÁBRICA DE TALENTO</span>
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              Integramos un{' '}
              <strong className="font-bold text-[#0F172A]">
                programa de capacitación de entrenamiento en habilidades blandas para líderes
              </strong>{' '}
              con Inteligencia Artificial aplicada para diagnosticar brechas y potenciar resultados
              medibles en tu organización.
            </p>
          </div>

          {/* Visual Equation Strip: Programa + IA = Fábrica de Talento */}
          <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1.15fr] lg:gap-3">
            {/* Term 1: Programa de Capacitación de Talento */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs transition-all hover:border-[#0038FF]/35 hover:bg-white sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0038FF]">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <span className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 ring-1 ring-slate-200/80">
                    Pilar 01
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#0F172A]">
                  PROGRAMA DE CAPACITACIÓN DE TALENTO
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Entrenamiento práctico en habilidades blandas para líderes: 6 módulos esenciales,
                  cápsulas 24/7, retos aplicables al trabajo real y seguimiento consultivo.
                </p>
              </div>
              <ul className="mt-5 space-y-2 border-t border-slate-200/70 pt-4 text-xs font-semibold text-[#0F172A]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0038FF]" />
                  <span>6 habilidades clave de liderazgo humano</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0038FF]" />
                  <span>Guías prácticas y ejercicios ejecutables</span>
                </li>
              </ul>
            </div>

            {/* Plus Operator */}
            <div className="flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0038FF]/20 bg-[#EFF6FF] text-[#0038FF] shadow-xs">
                <Plus className="h-5 w-5 stroke-[2.75]" />
              </span>
            </div>

            {/* Term 2: Inteligencia Artificial */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs transition-all hover:border-[#0038FF]/35 hover:bg-white sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <AicroomBot size={34} variant="cobalt-circle" mood="idle" />
                  <span className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 ring-1 ring-slate-200/80">
                    Pilar 02
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#0F172A]">
                  INTELIGENCIA ARTIFICIAL
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Diagnóstico conductual inteligente que detecta brechas específicas por rol y
                  diseña automáticamente la ruta personalizada “Tu sendero” para cada líder.
                </p>
              </div>
              <ul className="mt-5 space-y-2 border-t border-slate-200/70 pt-4 text-xs font-semibold text-[#0F172A]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0038FF]" />
                  <span>Personalización automática por brechas</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0038FF]" />
                  <span>Monitoreo continuo del avance 24/7</span>
                </li>
              </ul>
            </div>

            {/* Equals Operator */}
            <div className="flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A] text-white shadow-sm">
                <Equal className="h-5 w-5 stroke-[2.75]" />
              </span>
            </div>

            {/* Result Card: FÁBRICA DE TALENTO */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#0038FF] p-6 text-white shadow-xl shadow-[#0038FF]/20 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" />
                    Resultado Empresarial
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-white">
                  FÁBRICA DE TALENTO
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-blue-100">
                  Un sistema continuo que forma líderes estratégicos y humanos dentro de tu propia
                  empresa para reducir rotación, mejorar el clima y acelerar el crecimiento.
                </p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-4">
                <button
                  type="button"
                  onClick={onOpenPilotModal}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-[#0038FF] transition-all hover:bg-[#EFF6FF]"
                >
                  Activar mi Fábrica de Talento
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </SlideReveal>
      </div>
    </section>
  );
};
