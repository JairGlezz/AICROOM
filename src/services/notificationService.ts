/**
 * Recordatorios internos derivados de eventos reales del prototipo.
 * Solo crea avisos dentro de la aplicación: no envía correo, WhatsApp ni notificaciones push.
 */
import { getTask } from '../data/trainingContent';
import { COURSE_CONTENT } from '../data/trainingContent';
import type { DemoState, Notification, NotificationAudience } from '../types/domain';
import { completedLessons, courseProgress } from './learningService';
import { diagnosis } from './progressService';

export const REEVALUATION_AFTER_DAYS = 30;
export const DUE_SOON_DAYS = 2;

type NoticeInput = Omit<Notification, 'id' | 'read' | 'createdAt' | 'audience'> & {
  audience?: NotificationAudience;
};

export function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate.slice(0, 10)}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(fromISO: string, toISO: string): number {
  const a = Date.UTC(+fromISO.slice(0, 4), +fromISO.slice(5, 7) - 1, +fromISO.slice(8, 10));
  const b = Date.UTC(+toISO.slice(0, 4), +toISO.slice(5, 7) - 1, +toISO.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

/** Agrega un aviso si su clave no existe todavía. Devuelve el mismo objeto si no hay cambios. */
export function addNotice(state: DemoState, notice: NoticeInput, now: string): DemoState {
  if (state.notifications.some(({ key }) => key === notice.key)) return state;
  const full: Notification = {
    ...notice,
    id: notice.key,
    audience: notice.audience ?? 'leader',
    createdAt: now,
    read: false,
  };
  return { ...state, notifications: [...state.notifications, full] };
}

/** Fecha sugerida de reevaluación: 30 días después del diagnóstico más reciente. */
export function reevaluationDate(state: DemoState, leaderId: string): string | undefined {
  const recent = diagnosis(state, leaderId).recent;
  return recent ? addDays(recent.createdAt, REEVALUATION_AFTER_DAYS) : undefined;
}

/** Genera recordatorios (vencimientos, reevaluación, solicitudes de apoyo) sin duplicarlos. */
export function syncReminders(state: DemoState, today: string, now: string): DemoState {
  let next = state;

  for (const execution of state.taskExecutions) {
    const task = getTask(execution.taskId);
    if (!task) continue;
    const active = execution.status === 'programada' || execution.status === 'en-ejecucion';
    const link = `/app/retos?reto=${task.id}`;
    if (active && execution.scheduledFor && execution.scheduledFor < today) {
      next = addNotice(next, {
        key: `vencido:${execution.id}:${execution.scheduledFor}`,
        leaderId: execution.leaderId,
        title: 'Reto práctico vencido',
        body: `«${task.name}» tenía fecha ${execution.scheduledFor}. Reprográmalo o registra su ejecución.`,
        link,
      }, now);
    } else if (active && execution.scheduledFor && daysBetween(today, execution.scheduledFor) <= DUE_SOON_DAYS) {
      next = addNotice(next, {
        key: `por-vencer:${execution.id}:${execution.scheduledFor}`,
        leaderId: execution.leaderId,
        title: 'Tu reto práctico está próximo a vencer',
        body: `«${task.name}» está programado para el ${execution.scheduledFor}.`,
        link,
      }, now);
    }
    if (execution.record?.needsSupport) {
      const leader = state.leaders.find((l) => l.id === execution.leaderId);
      next = addNotice(next, {
        key: `apoyo:${execution.id}`,
        audience: 'hr',
        leaderId: execution.leaderId,
        title: 'Un líder solicita apoyo',
        body: `${leader?.name ?? 'Un líder'} pidió apoyo en «${task.name}».`,
        link: `/rh/lideres/${execution.leaderId}`,
      }, now);
    }
  }

  for (const leader of state.leaders) {
    const { initial, recent } = diagnosis(state, leader.id);
    if (!initial || !recent) continue;
    const due = reevaluationDate(state, leader.id)!;
    const done = completedLessons(state.lessonProgress, leader.id);
    const finishedCourse = COURSE_CONTENT.some((c) => courseProgress(c, done).percent === 100);
    if (due <= today || (finishedCourse && recent.kind === 'inicial')) {
      next = addNotice(next, {
        key: `reevaluacion:${leader.id}:${recent.id}`,
        leaderId: leader.id,
        title: 'Tienes una reevaluación pendiente',
        body: 'Repite el diagnóstico para comparar tu punto de partida con tu situación actual.',
        link: '/app/diagnostico',
      }, now);
    }
  }

  return next;
}

export function noticesFor(state: DemoState, audience: NotificationAudience, leaderId: string) {
  return state.notifications
    .filter((n) => n.audience === audience && (audience === 'hr' || n.leaderId === leaderId))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
