/**
 * Motor de diagnóstico de AICROOM (única fuente de verdad).
 *
 * Extraído sin cambios de reglas desde `AiDiagnosticSimulator.tsx`:
 * - Puntaje por competencia = puntaje de la opción elegida (50 si no hay respuesta).
 * - Brecha = puntaje − meta del cargo (benchmark).
 * - Prioritaria: brecha ≤ −15 o puntaje < 55. En desarrollo: brecha < 0. Consolidada: brecha ≥ 0.
 * - Puntaje global = promedio redondeado.
 * - Ruta "Tu sendero": prioritarias (brecha asc.) + en desarrollo (brecha asc.), máximo 4;
 *   si no hay ninguna, las 2 competencias con menor puntaje.
 *
 * Es una herramienta demostrativa de 6 escenarios; no es una prueba psicométrica validada.
 */
import {
  COMPETENCY_RADAR_LABELS,
  COURSES,
  DIAGNOSTIC_QUESTIONS,
  LEADER_ROLES,
  type CompetencyKey,
  type CourseModule,
  type DiagnosticQuestion,
  type LeaderRole,
} from '../data/aicroomData';
import type { RadarMetric } from '../components/RadarChart';

/** Respuestas por pregunta: questionId → optionId. */
export type DiagnosticAnswers = Record<string, string>;

export type CompetencyStatus = 'priority' | 'develop' | 'consolidated';

export interface CompetencyResult {
  competency: CompetencyKey;
  label: string;
  score: number;
  target: number;
  gap: number;
  status: CompetencyStatus;
  course: CourseModule;
}

export interface DiagnosticEvaluation {
  items: CompetencyResult[];
  radarMetrics: RadarMetric[];
  overallScore: number;
  readinessLabel: string;
  priorityItems: CompetencyResult[];
  developItems: CompetencyResult[];
  consolidatedItems: CompetencyResult[];
  recommendedRoute: CompetencyResult[];
}

export const DEFAULT_UNANSWERED_SCORE = 50;
export const MAX_ROUTE_LENGTH = 4;

export const STATUS_LABELS: Record<CompetencyStatus, string> = {
  priority: 'Prioritaria',
  develop: 'En desarrollo',
  consolidated: 'Consolidada',
};

export function getRoleConfig(role: LeaderRole) {
  return LEADER_ROLES.find((r) => r.id === role) ?? LEADER_ROLES[1];
}

export function classifyCompetency(score: number, gap: number): CompetencyStatus {
  if (gap <= -15 || score < 55) return 'priority';
  if (gap < 0) return 'develop';
  return 'consolidated';
}

/** Puntaje de la opción seleccionada o `undefined` si no existe. */
export function optionScore(question: DiagnosticQuestion, optionId: string | undefined) {
  if (!optionId) return undefined;
  return question.options.find((o) => o.id === optionId)?.score;
}

/** Convierte respuestas (ids de opción) en puntajes por competencia. */
export function answersToScores(answers: DiagnosticAnswers): Record<CompetencyKey, number> {
  const scores = {} as Record<CompetencyKey, number>;
  for (const q of DIAGNOSTIC_QUESTIONS) {
    scores[q.competency] = optionScore(q, answers[q.id]) ?? DEFAULT_UNANSWERED_SCORE;
  }
  return scores;
}

export function isComplete(answers: DiagnosticAnswers): boolean {
  return DIAGNOSTIC_QUESTIONS.every((q) => optionScore(q, answers[q.id]) !== undefined);
}

/** Evalúa puntajes por competencia contra el benchmark del cargo. */
export function evaluateScores(
  scores: Record<CompetencyKey, number>,
  role: LeaderRole,
): DiagnosticEvaluation {
  const roleConfig = getRoleConfig(role);

  const items: CompetencyResult[] = DIAGNOSTIC_QUESTIONS.map((q) => {
    const score = scores[q.competency] ?? DEFAULT_UNANSWERED_SCORE;
    const target = roleConfig.benchmark[q.competency];
    const gap = score - target;
    const course = COURSES.find((c) => c.id === q.competency)!;
    return {
      competency: q.competency,
      label: q.competencyLabel,
      score,
      target,
      gap,
      status: classifyCompetency(score, gap),
      course,
    };
  });

  const radarMetrics: RadarMetric[] = items.map((i) => ({
    label: COMPETENCY_RADAR_LABELS[i.competency],
    score: i.score,
    target: i.target,
  }));

  const overallScore = Math.round(items.reduce((acc, item) => acc + item.score, 0) / items.length);
  const priorityItems = items.filter((i) => i.status === 'priority').sort((a, b) => a.gap - b.gap);
  const developItems = items.filter((i) => i.status === 'develop').sort((a, b) => a.gap - b.gap);
  const consolidatedItems = items
    .filter((i) => i.status === 'consolidated')
    .sort((a, b) => b.score - a.score);

  const recommended = [...priorityItems, ...developItems].slice(0, MAX_ROUTE_LENGTH);
  const recommendedRoute =
    recommended.length > 0 ? recommended : [...items].sort((a, b) => a.score - b.score).slice(0, 2);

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
    recommendedRoute,
  };
}

/** Punto de entrada principal: respuestas + cargo → evaluación completa. */
export function scoreDiagnostic(answers: DiagnosticAnswers, role: LeaderRole): DiagnosticEvaluation {
  return evaluateScores(answersToScores(answers), role);
}
