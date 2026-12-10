/**
 * Agregaciones del panel de Recursos Humanos. Funciones puras sobre DemoState:
 * todos los indicadores, gráficas, mapas de calor y reportes usan esta misma fuente.
 */
import { COMPETENCY_KEYS, getCourse } from '../data/aicroomData';
import { COURSE_CONTENT, getCourseContent } from '../data/trainingContent';
import type { CompetencyKey, DemoState, LeaderProfile, LeaderRole } from '../types/domain';
import { scoreDiagnostic, type CompetencyStatus, type DiagnosticEvaluation } from './diagnosticService';
import { completedLessons, courseProgress } from './learningService';
import { diagnosticHistory, isExecuted } from './progressService';
import { recommendations } from './recommendationService';

export type Period = 'todo' | '90' | '30';

export interface HrFilters {
  leaderId: string;
  role: LeaderRole | '';
  department: string;
  competency: CompetencyKey | '';
  status: CompetencyStatus | '';
  period: Period;
}

export const EMPTY_FILTERS: HrFilters = { leaderId: '', role: '', department: '', competency: '', status: '', period: 'todo' };

export interface LeaderSummary {
  leader: LeaderProfile;
  baseline?: DiagnosticEvaluation;
  current?: DiagnosticEvaluation;
  diagnosticsInPeriod: number;
  /** Tiene al menos una reevaluación dentro del periodo. */
  hasReevaluation: boolean;
  learningPercent: number;
  lessonsDone: number;
  pathCourses: CompetencyKey[];
  coursesCompleted: number;
  tasksCommitted: number;
  tasksExecuted: number;
  supportRequests: number;
}

const TOTAL_LESSONS = COURSE_CONTENT.reduce((n, c) => n + c.modules.reduce((m, mod) => m + mod.lessons.length, 0), 0);

export function periodStart(period: Period, today: string): string {
  if (period === 'todo') return '0000-01-01';
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - Number(period));
  return d.toISOString().slice(0, 10);
}

export function summarizeLeader(state: DemoState, leader: LeaderProfile, period: Period, today: string): LeaderSummary {
  const start = periodStart(period, today);
  const history = diagnosticHistory(state, leader.id);
  const inPeriod = history.filter((h) => h.createdAt.slice(0, 10) >= start);
  const initial = history.find((h) => h.kind === 'inicial');
  const recent = inPeriod.at(-1);
  const done = completedLessons(state.lessonProgress, leader.id);
  const tasks = state.taskExecutions.filter((e) => e.leaderId === leader.id);
  return {
    leader,
    baseline: initial && scoreDiagnostic(initial.answers, initial.role),
    current: recent && scoreDiagnostic(recent.answers, recent.role),
    diagnosticsInPeriod: inPeriod.length,
    hasReevaluation: inPeriod.some((h) => h.kind === 'reevaluacion'),
    learningPercent: Math.round((done.size / TOTAL_LESSONS) * 100),
    lessonsDone: done.size,
    pathCourses: recommendations(state, leader.id).map((r) => r.courseId),
    coursesCompleted: COURSE_CONTENT.filter((c) => courseProgress(c, done).percent === 100).length,
    tasksCommitted: tasks.filter((t) => t.status !== 'pendiente').length,
    tasksExecuted: tasks.filter((t) => isExecuted(t.status)).length,
    supportRequests: tasks.filter((t) => t.record?.needsSupport).length,
  };
}

/** Aplica filtros de líder, cargo, departamento, competencia+estado y periodo. */
export function filteredSummaries(state: DemoState, filters: HrFilters, today: string): LeaderSummary[] {
  return state.leaders
    .filter((l) => !filters.leaderId || l.id === filters.leaderId)
    .filter((l) => !filters.role || l.role === filters.role)
    .filter((l) => !filters.department || l.department === filters.department)
    .map((l) => summarizeLeader(state, l, filters.period, today))
    .filter((s) => {
      if (!filters.status) return true;
      if (!s.current) return false;
      return s.current.items.some((i) => (!filters.competency || i.competency === filters.competency) && i.status === filters.status);
    });
}

export function overview(summaries: LeaderSummary[]) {
  const evaluated = summaries.filter((s) => s.current);
  const inTraining = summaries.filter((s) => s.lessonsDone > 0);
  const assigned = summaries.reduce((n, s) => n + s.pathCourses.length, 0);
  const completed = summaries.reduce((n, s) => n + s.coursesCompleted, 0);
  const committed = summaries.reduce((n, s) => n + s.tasksCommitted, 0);
  const executed = summaries.reduce((n, s) => n + s.tasksExecuted, 0);
  return {
    total: summaries.length,
    evaluated: evaluated.length,
    inTraining: inTraining.length,
    assigned,
    completed,
    executed,
    compliance: committed ? Math.round((executed / committed) * 100) : 0,
    avgLearning: summaries.length ? Math.round(summaries.reduce((n, s) => n + s.learningPercent, 0) / summaries.length) : 0,
  };
}

export interface CompetencyNeed {
  competency: CompetencyKey;
  name: string;
  avgScore: number;
  avgTarget: number;
  avgGap: number;
  leadersNeeding: number;
  evaluated: number;
}

/** Ranking de necesidades: mayor brecha promedio primero. */
export function competencyRanking(summaries: LeaderSummary[], competency?: CompetencyKey | ''): CompetencyNeed[] {
  const keys = competency ? [competency] : COMPETENCY_KEYS;
  return keys
    .map((key) => {
      const items = summaries.flatMap((s) => (s.current ? s.current.items.filter((i) => i.competency === key) : []));
      const n = items.length || 1;
      return {
        competency: key,
        name: getCourse(key).name,
        avgScore: Math.round(items.reduce((a, i) => a + i.score, 0) / n),
        avgTarget: Math.round(items.reduce((a, i) => a + i.target, 0) / n),
        avgGap: Math.round(items.reduce((a, i) => a + i.gap, 0) / n),
        leadersNeeding: items.filter((i) => i.status !== 'consolidated').length,
        evaluated: items.length,
      };
    })
    .sort((a, b) => a.avgGap - b.avgGap);
}

/** Promedio por competencia: diagnóstico inicial vs más reciente (solo líderes con reevaluación). */
export function groupEvolution(summaries: LeaderSummary[]) {
  const withBoth = summaries.filter((s) => s.baseline && s.current && s.hasReevaluation);
  return COMPETENCY_KEYS.map((key) => {
    const avg = (pick: (s: LeaderSummary) => number | undefined) => {
      const vals = withBoth.map(pick).filter((v): v is number => v !== undefined);
      return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
    };
    return {
      competency: key,
      name: getCourse(key).name,
      initial: avg((s) => s.baseline!.items.find((i) => i.competency === key)?.score),
      current: avg((s) => s.current!.items.find((i) => i.competency === key)?.score),
      target: avg((s) => s.current!.items.find((i) => i.competency === key)?.target),
      leaders: withBoth.length,
    };
  });
}

export function courseStats(state: DemoState, summaries: LeaderSummary[]) {
  return COURSE_CONTENT.map((course) => {
    const inPath = summaries.filter((s) => s.pathCourses.includes(course.id));
    const progressOf = (leaderId: string) => courseProgress(getCourseContent(course.id)!, completedLessons(state.lessonProgress, leaderId)).percent;
    return {
      courseId: course.id,
      name: getCourse(course.id).name,
      assigned: inPath.length,
      inProgress: summaries.filter((s) => { const p = progressOf(s.leader.id); return p > 0 && p < 100; }).length,
      completed: summaries.filter((s) => progressOf(s.leader.id) === 100).length,
      rhAssignments: state.assignments.filter((a) => a.courseId === course.id && a.origin === 'rh').length,
    };
  });
}
