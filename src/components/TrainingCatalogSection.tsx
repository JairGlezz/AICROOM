import React from 'react';
import {
  Users,
  GitBranch,
  HeartHandshake,
  Network,
  Compass,
  MessageSquareText,
  ArrowUpRight,
  Clock,
  GraduationCap,
  PlayCircle,
} from 'lucide-react';
import { COURSES, type CompetencyKey, type CourseModule } from '../data/aicroomData';
import { SlideReveal } from './SlideReveal';

interface TrainingCatalogSectionProps {
  onSelectCourse: (course: CourseModule) => void;
}

const COURSE_ICONS: Record<CompetencyKey, React.ComponentType<{ className?: string }>> = {
  conoce_equipo: Users,
  delegacion: GitBranch,
  empatia: HeartHandshake,
  trabajo_equipo: Network,
  liderazgo_estrategico: Compass,
  comunicacion_asertiva: MessageSquareText,
};

export const TrainingCatalogSection: React.FC<TrainingCatalogSectionProps> = ({
  onSelectCourse,
}) => {
  return (
    <section
      id="catalogo"
      className="relative overflow-x-clip border-b border-slate-100 bg-[#F8FAFC] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <SlideReveal transition="push-left">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF] shadow-xs">
              <GraduationCap className="h-3.5 w-3.5" />
              FÁBRICA DE TALENTO · Programa de capacitación de entrenamiento en habilidades blandas para líderes
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
              6 habilidades esenciales que valoran los trabajadores en sus líderes
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              Nuestro{' '}
              <strong className="font-bold text-[#0F172A]">
                programa de capacitación de entrenamiento en habilidades blandas para líderes
              </strong>{' '}
              combina microcápsulas 24/7, simulaciones con IA, guías listas para aplicar en la
              operación y acompañamiento consultivo para cerrar brechas medibles.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 self-start rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs shadow-xs lg:self-auto">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0038FF]">
              <PlayCircle className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="font-extrabold text-[#0F172A]">Vista previa interactiva</p>
              <p className="text-slate-500">Haz clic en cada materia para explorar el programa</p>
            </div>
          </div>
        </div>
        </SlideReveal>

        {/* Architectural Numbered Editorial Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, idx) => {
            const Icon = COURSE_ICONS[course.id];
            const numberLabel = `0${idx + 1}`;

            return (
              <SlideReveal
                key={course.id}
                transition="flip-3d"
                delayMs={idx * 75}
                className="flex"
              >
              <article
                onClick={() => onSelectCourse(course)}
                className="group relative flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0038FF]/45 hover:shadow-2xl hover:shadow-slate-900/[0.07]"
              >
                {/* Animated Top Cobalt Accent Line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0038FF] to-[#3B82F6] transition-transform duration-300 group-hover:scale-x-100"
                />

                {/* Oversized Subtle Architectural Number Watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-4 select-none font-extrabold text-[5.5rem] leading-none text-slate-100 transition-colors duration-300 group-hover:text-[#EFF6FF]"
                >
                  {numberLabel}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0038FF] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0038FF] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#0038FF]/25">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <span className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-bold tracking-wider text-slate-600">
                      {course.code}
                    </span>
                  </div>

                  <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0038FF]">
                    {course.level}
                  </p>
                  <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-[#0F172A] transition-colors group-hover:text-[#0038FF]">
                    {course.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{course.summary}</p>

                  {/* Format Micro-Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {['Cápsulas 24/7', 'Práctica IA', 'Guía aplicable'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-7 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-[#0038FF]" />
                    {course.duration}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCourse(course);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 font-extrabold text-[#0038FF] transition-transform group-hover:translate-x-0.5"
                  >
                    Ver detalle
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
              </SlideReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
