import { useState } from 'react';
import {
  CheckCircle2,
  Target,
  PlayCircle,
  ClipboardCheck,
  TrendingUp,
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TalentFactoryEquationSection } from './components/TalentFactoryEquationSection';
import { MarketAndIcebergSection } from './components/MarketAndIcebergSection';
import { AiCompanionScrollSection } from './components/AiCompanionScrollSection';
import { AiDiagnosticSimulator } from './components/AiDiagnosticSimulator';
import { TrainingCatalogSection } from './components/TrainingCatalogSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TrustPrivacyContactSection } from './components/TrustPrivacyContactSection';
import { Footer } from './components/Footer';
import { AccessibleDialog } from './components/AccessibleDialog';
import { AicroomBot } from './components/AicroomBot';
import { WelcomeIntro } from './components/WelcomeIntro';
import { useScrollEnhancements } from './hooks/useScrollAnimations';
import type { CourseModule } from './data/aicroomData';

const TRACKED_SECTIONS = ['propuesta', 'evidencia', 'diagnostico', 'catalogo', 'modelo'];

export function App() {
  const [selectedCourse, setSelectedCourse] = useState<CourseModule | null>(null);
  const [pilotModalOpen, setPilotModalOpen] = useState(false);
  const [botDockVisible, setBotDockVisible] = useState(true);
  const { isScrolled, activeSection } = useScrollEnhancements(TRACKED_SECTIONS);

  const handleGoToContactFromModal = () => {
    setPilotModalOpen(false);
    setSelectedCourse(null);
    window.setTimeout(() => {
      document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <WelcomeIntro />
      <Navbar
        onOpenPilotModal={() => setPilotModalOpen(true)}
        isScrolled={isScrolled}
        activeSection={activeSection}
      />

      <main>
        <HeroSection onOpenPilotModal={() => setPilotModalOpen(true)} />
        <TalentFactoryEquationSection onOpenPilotModal={() => setPilotModalOpen(true)} />
        <MarketAndIcebergSection />
        <AiCompanionScrollSection />
        <AiDiagnosticSimulator
          onSelectCourse={(course) => setSelectedCourse(course)}
          onOpenPilotModal={() => setPilotModalOpen(true)}
        />
        <TrainingCatalogSection onSelectCourse={(course) => setSelectedCourse(course)} />
        <HowItWorksSection onOpenPilotModal={() => setPilotModalOpen(true)} />
        <TrustPrivacyContactSection />
      </main>

      <Footer />

      {/* Living Floating AICROOM AI Companion (Dismissible) */}
      {botDockVisible && (
        <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2">
          <a
            href="#diagnostico"
            className="group inline-flex items-center gap-3 rounded-full border border-[#0038FF]/20 bg-white/95 py-1.5 pl-2 pr-4 shadow-xl shadow-slate-900/10 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#0038FF]/50 hover:shadow-2xl"
          >
            <AicroomBot size={30} variant="cobalt-circle" mood="idle" />
            <span className="hidden text-left sm:block">
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0038FF]">
                IA AICROOM
              </span>
              <span className="block text-xs font-bold text-[#0F172A] group-hover:text-[#0038FF]">
                Probar diagnóstico
              </span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => setBotDockVisible(false)}
            aria-label="Ocultar asistente flotante"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm transition-colors hover:bg-slate-50 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Course Preview Native Modal Dialog */}
      <AccessibleDialog
        open={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        badge={
          selectedCourse
            ? `${selectedCourse.code} · Programa de capacitación de entrenamiento en habilidades blandas para líderes`
            : undefined
        }
        title={selectedCourse?.title ?? ''}
        subtitle={
          selectedCourse ? `${selectedCourse.level} · ${selectedCourse.duration}` : undefined
        }
      >
        {selectedCourse && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0038FF]">
                <Target className="h-4 w-4" />
                Objetivo de la materia
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {selectedCourse.objective}
              </p>
            </div>

            <div className="rounded-xl border border-[#0038FF]/15 bg-[#EFF6FF]/60 p-4">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0038FF]">
                <TrendingUp className="h-4 w-4" />
                Cómo cierra la brecha del líder
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#0F172A]">
                {selectedCourse.gapSolved}
              </p>
              <p className="mt-2 text-xs font-semibold text-[#1D4ED8]">
                {selectedCourse.impactMetric}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  <PlayCircle className="h-4 w-4 text-[#0038FF]" />
                  Dinámica y formato
                </h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                  {selectedCourse.formats.map((format) => (
                    <li key={format} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0038FF]" />
                      <span>{format}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  <ClipboardCheck className="h-4 w-4 text-[#0038FF]" />
                  Entregables aplicados
                </h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                  {selectedCourse.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0038FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
              <span className="text-xs text-slate-500">
                Disponible 24/7 con seguimiento consultivo AICROOM.
              </span>
              <button
                type="button"
                onClick={handleGoToContactFromModal}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0038FF] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Incluir esta materia en un piloto
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </AccessibleDialog>

      {/* Pilot Program Overview Modal Dialog */}
      <AccessibleDialog
        open={pilotModalOpen}
        onClose={() => setPilotModalOpen(false)}
        badge="PROGRAMA PILOTO HÍBRIDO B2B"
        title="Inicia tu Fábrica de Talento en 4 pasos"
        subtitle="Tecnología con IA + acompañamiento consultivo (“Rueditas de la Bicicleta”) para MiPyMEs."
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#0038FF]/20 bg-[#EFF6FF]/65 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0038FF]">
                Intervención Piloto Inicial
              </p>
              <p className="text-2xl font-extrabold text-[#0F172A]">
                $4,500 <span className="text-xs font-semibold text-slate-500">MXN</span>
              </p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Diseñado para que dueños, directores generales y responsables de RRHH validen el
              impacto de AICROOM con sus líderes reales antes de pasar a una suscripción mensual.
            </p>
          </div>

          <ul className="space-y-3 text-sm text-slate-700">
            {[
              'Diagnóstico con IA Evaluadora para líderes clave (coordinadores, supervisores, gerentes o directores).',
              'Reporte ejecutivo de brechas de habilidades blandas y riesgo de rotación.',
              'Asignación de ruta personalizada (“Tu sendero”) en las 6 materias oficiales.',
              'Acompañamiento consultivo con agente de negocios para asegurar adopción sin fricción.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0038FF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs text-slate-600">
            <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[#0038FF]" />
            <span>
              Manejo confidencial de talento humano bajo <strong>LFPDPPP</strong> y acceso posterior
              a planes mensuales con 3 meses de prueba a bajo costo.
            </span>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setPilotModalOpen(false)}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Seguir explorando
            </button>
            <button
              type="button"
              onClick={handleGoToContactFromModal}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0038FF] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1D4ED8]"
            >
              <CalendarCheck className="h-4 w-4" />
              Ir al formulario de contacto
            </button>
          </div>
        </div>
      </AccessibleDialog>
    </div>
  );
}

export default App;
