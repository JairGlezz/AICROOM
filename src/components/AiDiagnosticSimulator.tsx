import React, { useMemo, useState } from 'react';
import {
  BrainCircuit,
  CheckCircle2,
  AlertTriangle,
  Route,
  RotateCcw,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
  BookOpen,
  User,
} from 'lucide-react';
import {
  COURSES,
  DIAGNOSTIC_QUESTIONS,
  LEADER_ROLES,
  type CompetencyKey,
  type CourseModule,
  type LeaderRole,
} from '../data/aicroomData';
import { RadarChart, type RadarMetric } from './RadarChart';
import { SlideReveal } from './SlideReveal';
import { AicroomBot } from './AicroomBot';

interface AiDiagnosticSimulatorProps {
  onSelectCourse: (course: CourseModule) => void;
  onOpenPilotModal: () => void;
}

type Stage = 'input' | 'analyzing' | 'results';

const ANALYSIS_STEPS = [
  'Contrastando respuestas conductuales bajo el modelo del Iceberg...',
  'Calculando brechas frente al estándar de competencias del rol...',
  'Priorizando materias críticas y diseñando “Tu sendero” personalizado...',
];

const SHORT_RADAR_LABELS: Record<CompetencyKey, string> = {
  conoce_equipo: 'Equipo',
  delegacion: 'Delegación',
  empatia: 'Empatía',
  trabajo_equipo: 'Colaboración',
  liderazgo_estrategico: 'Estrategia',
  comunicacion_asertiva: 'Asertividad',
};

export const AiDiagnosticSimulator: React.FC<AiDiagnosticSimulatorProps> = ({
  onSelectCourse,
  onOpenPilotModal,
}) => {
  const [selectedRole, setSelectedRole] = useState<LeaderRole>('Gerente Operativo');
  const [leaderName, setLeaderName] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({
    q1: 62,
    q2: 36,
    q3: 64,
    q4: 91,
    q5: 35,
    q6: 63,
  });
  const [stage, setStage] = useState<Stage>('input');
  const [analysisStepIndex, setAnalysisStepIndex] = useState(0);

  const roleConfig = useMemo(
    () => LEADER_ROLES.find((r) => r.id === selectedRole) ?? LEADER_ROLES[1],
    [selectedRole],
  );

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === DIAGNOSTIC_QUESTIONS.length;

  const handleSelectOption = (questionId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleApplyPreset = (preset: 'tecnico_promovido' | 'lider_consolidado') => {
    if (preset === 'tecnico_promovido') {
      setSelectedRole('Gerente Operativo');
      setLeaderName('Roberto Sánchez');
      setAnswers({
        q1: 38,
        q2: 36,
        q3: 64,
        q4: 62,
        q5: 35,
        q6: 63,
      });
    } else {
      setSelectedRole('Coordinador de Área');
      setLeaderName('Laura Mendoza');
      setAnswers({
        q1: 92,
        q2: 60,
        q3: 93,
        q4: 91,
        q5: 61,
        q6: 94,
      });
    }
  };

  const handleRunAnalysis = () => {
    if (!allAnswered) return;
    setStage('analyzing');
    setAnalysisStepIndex(0);

    window.setTimeout(() => setAnalysisStepIndex(1), 500);
    window.setTimeout(() => setAnalysisStepIndex(2), 1050);
    window.setTimeout(() => setStage('results'), 1650);
  };

  const handleReset = () => {
    setStage('input');
  };

  const evaluationResults = useMemo(() => {
    const items = DIAGNOSTIC_QUESTIONS.map((q) => {
      const score = answers[q.id] ?? 50;
      const target = roleConfig.benchmark[q.competency];
      const gap = score - target;
      const course = COURSES.find((c) => c.id === q.competency)!;

      let status: 'priority' | 'develop' | 'consolidated';
      if (gap <= -15 || score < 55) {
        status = 'priority';
      } else if (gap < 0) {
        status = 'develop';
      } else {
        status = 'consolidated';
      }

      return {
        competency: q.competency as CompetencyKey,
        label: q.competencyLabel,
        score,
        target,
        gap,
        status,
        course,
      };
    });

    const radarMetrics: RadarMetric[] = items.map((i) => ({
      label: SHORT_RADAR_LABELS[i.competency],
      score: i.score,
      target: i.target,
    }));

    const overallScore = Math.round(
      items.reduce((acc, item) => acc + item.score, 0) / items.length,
    );
    const priorityItems = items
      .filter((i) => i.status === 'priority')
      .sort((a, b) => a.gap - b.gap);
    const developItems = items
      .filter((i) => i.status === 'develop')
      .sort((a, b) => a.gap - b.gap);
    const consolidatedItems = items
      .filter((i) => i.status === 'consolidated')
      .sort((a, b) => b.score - a.score);

    const recommendedRoute = [...priorityItems, ...developItems].slice(0, 4);
    const finalRoute =
      recommendedRoute.length > 0
        ? recommendedRoute
        : [...items].sort((a, b) => a.score - b.score).slice(0, 2);

    let readinessLabel = 'En desarrollo estratégico';
    if (overallScore >= 82) {
      readinessLabel = 'Liderazgo consolidado con oportunidades de refinamiento';
    } else if (overallScore < 58) {
      readinessLabel = 'Riesgo operativo y de rotación · Intervención prioritaria';
    }

    return {
      items,
      radarMetrics,
      overallScore,
      readinessLabel,
      priorityItems,
      developItems,
      consolidatedItems,
      recommendedRoute: finalRoute,
    };
  }, [answers, roleConfig]);

  return (
    <section
      id="diagnostico"
      className="relative overflow-x-clip border-b border-slate-100 bg-white bg-dot-matrix py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SlideReveal transition="push-right">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-[#EFF6FF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
              <BrainCircuit className="h-3.5 w-3.5" />
              Laboratorio Interactivo · IA Evaluadora AICROOM
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
              Diagnostica a un líder en tiempo real
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              Prueba cómo la IA evaluadora detecta brechas conductuales según el rol y construye
              automáticamente su ruta personalizada en la{' '}
              <strong className="font-bold text-[#0F172A]">FÁBRICA DE TALENTO</strong>.
            </p>
          </div>

          {/* Step Status Indicator */}
          <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
            <span
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                stage === 'input'
                  ? 'bg-[#0038FF] text-white'
                  : 'bg-[#EFF6FF] text-[#0038FF]'
              }`}
            >
              <span>01</span>
              Perfil y Escenarios
            </span>
            <span
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                stage === 'results'
                  ? 'bg-[#0038FF] text-white'
                  : stage === 'analyzing'
                    ? 'bg-[#EFF6FF] text-[#0038FF]'
                    : 'text-slate-400'
              }`}
            >
              <span>02</span>
              Radar IA y “Tu sendero”
            </span>
          </div>
        </div>
        </SlideReveal>

        {/* Interactive Workbench */}
        <div className="mt-10">
          {stage === 'input' && (
            <div className="grid items-start gap-8 lg:grid-cols-12">
              {/* Sticky Left Configuration Dock */}
              <div className="lg:sticky lg:top-24 lg:col-span-4">
              <SlideReveal transition="push-left" delayMs={80}>
              <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/[0.04]">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <AicroomBot size={26} variant="cobalt-circle" mood="idle" />
                    <div>
                      <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#0F172A]">
                        <SlidersHorizontal className="h-3.5 w-3.5 text-[#0038FF]" />
                        Configuración del Evaluado
                      </h3>
                      <p className="text-[11px] font-medium text-slate-500">
                        IA Evaluadora lista
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold text-[#0038FF]">
                    {answeredCount}/{DIAGNOSTIC_QUESTIONS.length}
                  </span>
                </div>

                {/* Role Selector */}
                <div className="mt-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    1. Rol del líder
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2">
                    {LEADER_ROLES.map((role) => {
                      const isSelected = role.id === selectedRole;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => setSelectedRole(role.id)}
                          className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all ${
                            isSelected
                              ? 'border-[#0038FF] bg-[#EFF6FF]/75 shadow-xs'
                              : 'border-slate-200 bg-[#F8FAFC] hover:bg-white'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-extrabold text-[#0F172A]">{role.id}</p>
                            <p className="text-[11px] text-slate-500">{role.teamRange}</p>
                          </div>
                          <span
                            className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                              isSelected
                                ? 'border-[#0038FF] bg-[#0038FF]'
                                : 'border-slate-300 bg-white'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Name */}
                <div className="mt-5">
                  <label
                    htmlFor="sim-leader-name"
                    className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500"
                  >
                    <User className="h-3.5 w-3.5 text-[#0038FF]" />
                    Referencia (opcional)
                  </label>
                  <input
                    id="sim-leader-name"
                    type="text"
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    placeholder="Ej. Andrea Torres · Operaciones"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-medium text-[#0F172A] placeholder:text-slate-400 focus:border-[#0038FF] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Quick Demo Presets */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Cargar perfil de prueba rápido
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleApplyPreset('tecnico_promovido')}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-[#F8FAFC] px-2.5 py-2 text-[11px] font-bold text-slate-700 transition-colors hover:border-[#0038FF]/40 hover:bg-[#EFF6FF] hover:text-[#0038FF]"
                    >
                      Técnico ascendido
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyPreset('lider_consolidado')}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-[#F8FAFC] px-2.5 py-2 text-[11px] font-bold text-slate-700 transition-colors hover:border-[#0038FF]/40 hover:bg-[#EFF6FF] hover:text-[#0038FF]"
                    >
                      Líder en escala
                    </button>
                  </div>
                </div>

                {/* Sticky Primary CTA */}
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleRunAnalysis}
                  className="group mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0038FF] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0038FF]/25 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Sparkles className="h-4 w-4" />
                  Analizar perfil con IA AICROOM
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <p className="mt-2.5 text-center text-[11px] text-slate-400">
                  Simulación local · Sin envío de datos a terceros
                </p>
              </aside>
              </SlideReveal>
              </div>

              {/* Right Column: 6 Crisp Situational Scenario Cards */}
              <div className="space-y-4 lg:col-span-8">
                {DIAGNOSTIC_QUESTIONS.map((q, qIdx) => (
                  <SlideReveal key={q.id} transition="push-right" delayMs={qIdx * 65}>
                  <fieldset
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md hover:shadow-slate-900/[0.04]"
                  >
                    <legend className="sr-only">{q.competencyLabel}</legend>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#0038FF]">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EFF6FF]">
                          0{qIdx + 1}
                        </span>
                        {q.competencyLabel}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        Indicador conductual
                      </span>
                    </div>

                    <p className="mt-3.5 text-base font-bold leading-snug text-[#0F172A]">
                      {q.scenario}
                    </p>

                    <div className="mt-4 grid gap-2.5">
                      {q.options.map((opt) => {
                        const isChecked = answers[q.id] === opt.score;
                        return (
                          <label
                            key={opt.label}
                            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                              isChecked
                                ? 'border-[#0038FF] bg-[#EFF6FF]/65 ring-1 ring-[#0038FF]/15'
                                : 'border-slate-200/80 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={isChecked}
                              onChange={() => handleSelectOption(q.id, opt.score)}
                              className="mt-1 h-4 w-4 accent-[#0038FF]"
                            />
                            <span className="block">
                              <span className="block text-xs font-bold text-[#0F172A] sm:text-sm">
                                {opt.label}
                              </span>
                              <span className="mt-0.5 block text-xs text-slate-500">
                                {opt.description}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                  </SlideReveal>
                ))}
              </div>
            </div>
          )}

          {stage === 'analyzing' && (
            <div
              className="mx-auto flex max-w-2xl flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-20 text-center shadow-lg shadow-slate-900/[0.04]"
              aria-live="polite"
            >
              <AicroomBot
                size={60}
                variant="cobalt-circle"
                mood="thinking"
                label="IA AICROOM analizando perfil"
              />
              <h3 className="mt-6 text-2xl font-extrabold text-[#0F172A]">
                Analizando perfil de {selectedRole}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {ANALYSIS_STEPS[analysisStepIndex]}
              </p>

              <div className="mt-8 w-full max-w-md space-y-2.5">
                {ANALYSIS_STEPS.map((label, idx) => (
                  <div
                    key={label}
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-all ${
                      idx <= analysisStepIndex
                        ? 'border-[#0038FF]/25 bg-[#EFF6FF]/60 text-[#0F172A]'
                        : 'border-slate-200 bg-[#F8FAFC] text-slate-400'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        idx < analysisStepIndex
                          ? 'text-emerald-600'
                          : idx === analysisStepIndex
                            ? 'animate-pulse-bar text-[#0038FF]'
                            : 'text-slate-300'
                      }`}
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {stage === 'results' && (
            <div className="space-y-6">
              {/* Executive Result Banner */}
              <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#0F172A] p-6 text-white shadow-xl shadow-slate-900/15 sm:p-8 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4">
                  <AicroomBot
                    size={42}
                    variant="cobalt-circle"
                    mood="happy"
                    className="hidden sm:inline-flex"
                  />
                  <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0038FF] px-3 py-1 text-xs font-bold">
                      Diagnóstico IA Completado
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-200">
                      Rol: {selectedRole}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                    {leaderName.trim()
                      ? `Reporte Ejecutivo · ${leaderName.trim()}`
                      : `Reporte Ejecutivo · ${selectedRole}`}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{evaluationResults.readinessLabel}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-2xl bg-white/10 px-5 py-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                      Preparación Global
                    </p>
                    <p className="mt-0.5 text-3xl font-extrabold">
                      {evaluationResults.overallScore}%
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#0038FF] px-5 py-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-100">
                      Brechas Críticas
                    </p>
                    <p className="mt-0.5 text-3xl font-extrabold">
                      {evaluationResults.priorityItems.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-white/15"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reevaluar
                  </button>
                </div>
              </div>

              {/* Main Results Bento Grid */}
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Left: SVG Radar + Competency Bars */}
                <div className="space-y-6 lg:col-span-7">
                  <div className="grid items-center gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0038FF]">
                        Perfil Radar IA
                      </p>
                      <h4 className="mt-1 text-lg font-extrabold text-[#0F172A]">
                        Balance de 6 dimensiones
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                        Área azul: desempeño actual. Línea punteada: estándar esperado para{' '}
                        {selectedRole}.
                      </p>
                      <div className="mt-4 space-y-2 text-xs">
                        <div className="flex items-center justify-between rounded-xl bg-amber-50 px-3 py-2 font-bold text-amber-800">
                          <span className="inline-flex items-center gap-1.5">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Atención Prioritaria
                          </span>
                          <span>
                            {evaluationResults.priorityItems.length +
                              evaluationResults.developItems.length}
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 font-bold text-emerald-800">
                          <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Consolidadas
                          </span>
                          <span>{evaluationResults.consolidatedItems.length}</span>
                        </div>
                      </div>
                    </div>
                    <div className="sm:col-span-7">
                      <RadarChart metrics={evaluationResults.radarMetrics} size={295} />
                    </div>
                  </div>

                  {/* Detailed Bars Table */}
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                    <h4 className="text-base font-extrabold text-[#0F172A]">
                      Desglose de competencias y brechas detectadas
                    </h4>
                    <div className="mt-5 space-y-4">
                      {evaluationResults.items.map((item) => (
                        <div key={item.competency} className="space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-[#0F172A]">{item.course.title}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400">Meta: {item.target}%</span>
                              <span
                                className={`rounded-md px-2 py-0.5 font-bold ${
                                  item.status === 'priority'
                                    ? 'bg-amber-50 text-amber-700'
                                    : item.status === 'develop'
                                      ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                                      : 'bg-emerald-50 text-emerald-700'
                                }`}
                              >
                                {item.score}% ({item.gap >= 0 ? `+${item.gap}` : item.gap} pts)
                              </span>
                            </div>
                          </div>
                          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                            <div
                              className={`h-full rounded-full transition-all duration-700 ${
                                item.status === 'priority'
                                  ? 'bg-amber-500'
                                  : item.status === 'develop'
                                    ? 'bg-[#1D4ED8]'
                                    : 'bg-[#0038FF]'
                              }`}
                              style={{ width: `${item.score}%` }}
                            />
                            <div
                              className="absolute bottom-0 top-0 w-0.5 bg-[#0F172A]"
                              style={{ left: `${item.target}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Vertical Timeline "Tu sendero" */}
                <div className="flex flex-col justify-between rounded-3xl border border-[#0038FF]/20 bg-white p-6 shadow-sm lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0038FF]">
                        <Route className="h-4 w-4" />
                        Ruta Personalizada · “Tu sendero”
                      </span>
                      <span className="rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#0038FF]">
                        Fábrica de Talento
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      Secuencia priorizada de capacitación conectada directamente a las brechas de
                      este líder:
                    </p>

                    <ol className="relative mt-6 space-y-4 before:absolute before:bottom-4 before:left-3.5 before:top-4 before:w-px before:bg-slate-200">
                      {evaluationResults.recommendedRoute.map((item, idx) => (
                        <li key={item.competency} className="relative pl-10">
                          <span
                            className={`absolute left-0 top-3 flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold text-white shadow-xs ${
                              item.status === 'priority' ? 'bg-[#0038FF]' : 'bg-[#1D4ED8]'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 transition-all hover:border-[#0038FF]/40 hover:bg-[#EFF6FF]/40">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-xs font-extrabold text-[#0F172A]">
                                  {item.course.title}
                                </p>
                                <p className="text-[11px] text-slate-500">{item.course.duration}</p>
                              </div>
                              <span
                                className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                                  item.status === 'priority'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-[#EFF6FF] text-[#0038FF]'
                                }`}
                              >
                                {item.status === 'priority' ? 'Prioritario' : 'Refuerzo'}
                              </span>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-slate-600">
                              {item.course.summary}
                            </p>
                            <button
                              type="button"
                              onClick={() => onSelectCourse(item.course)}
                              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#0038FF] hover:text-[#1D4ED8]"
                            >
                              <BookOpen className="h-3.5 w-3.5" />
                              Abrir ficha del módulo
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-6 rounded-2xl bg-[#EFF6FF] p-5">
                    <p className="text-xs font-extrabold text-[#0F172A]">
                      Activa este diagnóstico con tus líderes reales
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      El piloto híbrido AICROOM incluye evaluación IA, mapa de brechas y sesión
                      consultiva con dirección.
                    </p>
                    <button
                      type="button"
                      onClick={onOpenPilotModal}
                      className="mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0038FF] px-4 py-3 text-xs font-bold text-white shadow-sm shadow-[#0038FF]/20 transition-colors hover:bg-[#1D4ED8]"
                    >
                      Agendar diagnóstico piloto
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
