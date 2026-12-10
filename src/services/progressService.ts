import type { DemoState } from '../types/domain';
import { scoreDiagnostic } from './diagnosticService';

export function diagnosticHistory(state: DemoState, leaderId: string) {
  return state.diagnostics.filter((entry) => entry.leaderId === leaderId).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export function diagnosis(state: DemoState, leaderId: string) {
  const history = diagnosticHistory(state, leaderId);
  const initial = history.find((entry) => entry.kind === 'inicial');
  const recent = history.at(-1);
  return {
    history, initial, recent,
    baseline: initial && scoreDiagnostic(initial.answers, initial.role),
    current: recent && scoreDiagnostic(recent.answers, recent.role),
  };
}

export const isExecuted = (status: string) => ['ejecutada', 'en-seguimiento', 'completada'].includes(status);
