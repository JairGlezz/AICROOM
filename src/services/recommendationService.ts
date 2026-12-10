import type { CompetencyKey, DemoState } from '../types/domain';
import { diagnosis } from './progressService';

export const ORIGIN_LABELS = { diagnostico: 'Diagnóstico', rh: 'Asignada por RH', voluntaria: 'Voluntaria' };

export function recommendations(state: DemoState, leaderId: string) {
  const result = new Map<CompetencyKey, Set<keyof typeof ORIGIN_LABELS>>();
  const add = (id: CompetencyKey, origin: keyof typeof ORIGIN_LABELS) => {
    const origins = result.get(id) ?? new Set<keyof typeof ORIGIN_LABELS>();
    origins.add(origin);
    result.set(id, origins);
  };
  diagnosis(state, leaderId).current?.recommendedRoute.forEach(({ competency }) => add(competency, 'diagnostico'));
  const assignments = state.assignments.filter((entry) => entry.leaderId === leaderId);
  assignments.filter((entry) => entry.origin === 'rh').forEach(({ courseId }) => add(courseId, 'rh'));
  assignments.filter((entry) => entry.origin === 'voluntaria').forEach(({ courseId }) => add(courseId, 'voluntaria'));
  return Array.from(result, ([courseId, origins]) => ({ courseId, origins: [...origins] }));
}
