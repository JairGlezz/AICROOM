import type { PracticalTaskExecution, TaskExecutionRecord, TaskStatus } from '../types/domain';

export const TASK_STATUS: Record<TaskStatus, string> = {
  pendiente: 'Pendiente', programada: 'Programada', 'en-ejecucion': 'En ejecución',
  ejecutada: 'Ejecutada', 'en-seguimiento': 'En seguimiento', completada: 'Completada',
};
const transitions: Record<TaskStatus, TaskStatus[]> = {
  pendiente: ['programada'], programada: ['programada', 'en-ejecucion'], 'en-ejecucion': ['ejecutada'],
  ejecutada: ['en-seguimiento', 'completada'], 'en-seguimiento': ['completada'], completada: [],
};

export function newExecution(leaderId: string, taskId: string, now: string): PracticalTaskExecution {
  return { id: `${leaderId}:${taskId}`, leaderId, taskId, status: 'pendiente', history: [{ status: 'pendiente', at: now }] };
}

export function overdue(execution: PracticalTaskExecution, today: string) {
  return ['programada', 'en-ejecucion'].includes(execution.status) && Boolean(execution.scheduledFor && execution.scheduledFor < today);
}

export function transitionTask(execution: PracticalTaskExecution, status: TaskStatus, now: string, details: {
  scheduledFor?: string; followUpDate?: string; record?: TaskExecutionRecord; reflection?: string;
} = {}): PracticalTaskExecution | undefined {
  if (!transitions[execution.status].includes(status)) return;
  if (status === 'programada' && !validDate(details.scheduledFor)) return;
  if (status === 'ejecutada' && (!details.record?.result.trim() || !details.reflection?.trim())) return;
  if (status === 'en-seguimiento' && !validDate(details.followUpDate)) return;
  return { ...execution, ...details, status, history: [...execution.history, { status, at: now, note: details.scheduledFor ?? details.followUpDate }] };
}

function validDate(value: string | undefined) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
