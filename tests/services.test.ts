import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createDemoState, demoAnswers } from '../src/data/demoData';
import { COURSE_CONTENT, getModule } from '../src/data/trainingContent';
import { completedLessons, courseProgress, moduleProgress, resumeLesson } from '../src/services/learningService';
import { newExecution, overdue, transitionTask } from '../src/services/practicalTaskService';
import { recommendations } from '../src/services/recommendationService';
import { addNotice, syncReminders } from '../src/services/notificationService';
import { competencyRanking, EMPTY_FILTERS, filteredSummaries, overview } from '../src/services/hrService';
import { detectIntent, ruleBasedReply } from '../src/services/assistant/assistant';
import { validateState } from '../src/services/storageService';
import type { DemoState } from '../src/types/domain';

const NOW = '2026-12-10T15:00:00.000Z';
const TODAY = '2026-12-10';

test('el progreso se calcula solo con temas completados', () => {
  const module = getModule('delegacion-m1')!;
  const done = new Set([module.lessons[0].id, module.lessons[1].id, 'tema-inexistente']);
  assert.deepEqual(moduleProgress(module, done), { count: 2, total: 4, percent: 50 });
  const course = COURSE_CONTENT.find((c) => c.id === 'delegacion')!;
  assert.equal(courseProgress(course, done).percent, Math.round((2 / 16) * 100));
  assert.equal(resumeLesson(course, done).lesson.id, module.lessons[2].id);
  assert.equal(resumeLesson(course, done, module.lessons[3].id).lesson.id, module.lessons[3].id);
});

test('completedLessons filtra por líder', () => {
  const set = completedLessons([
    { leaderId: 'a', lessonId: 'x', completedAt: NOW },
    { leaderId: 'b', lessonId: 'y', completedAt: NOW },
  ], 'a');
  assert.deepEqual([...set], ['x']);
});

test('los retos respetan el flujo de estados y exigen datos mínimos', () => {
  let e = newExecution('lider-1', 'reto-delegacion-m2', NOW);
  assert.equal(transitionTask(e, 'en-ejecucion', NOW), undefined, 'no puede iniciar sin programar');
  assert.equal(transitionTask(e, 'programada', NOW, { scheduledFor: '2026-02-30' }), undefined, 'fecha inválida');
  e = transitionTask(e, 'programada', NOW, { scheduledFor: '2026-12-08' })!;
  assert.equal(e.status, 'programada');
  assert.equal(overdue(e, TODAY), true);
  e = transitionTask(e, 'en-ejecucion', NOW)!;
  const record = { result: '', difficulties: '', needsSupport: false, evidenceNote: '' };
  assert.equal(transitionTask(e, 'ejecutada', NOW, { record, reflection: 'x' }), undefined, 'resultado obligatorio');
  e = transitionTask(e, 'ejecutada', NOW, { record: { ...record, result: 'Delegué 3 tareas' }, reflection: 'Me costó soltar' })!;
  assert.equal(e.status, 'ejecutada');
  assert.equal(overdue(e, TODAY), false);
  e = transitionTask(e, 'completada', NOW)!;
  assert.deepEqual(e.history.map((h) => h.status), ['pendiente', 'programada', 'en-ejecucion', 'ejecutada', 'completada']);
});

test('Tu sendero combina diagnóstico, RH y voluntarias sin duplicar', () => {
  const state = createDemoState();
  const leader = state.leaders[0];
  const base = recommendations(state, leader.id);
  const fromDiag = base.find((r) => r.origins.includes('diagnostico'))!;
  const withDup: DemoState = {
    ...state,
    assignments: [...state.assignments, { id: 'x', leaderId: leader.id, courseId: fromDiag.courseId, origin: 'rh', assignedAt: NOW }],
  };
  const path = recommendations(withDup, leader.id);
  const entry = path.filter((r) => r.courseId === fromDiag.courseId);
  assert.equal(entry.length, 1);
  assert.deepEqual(entry[0].origins.sort(), ['diagnostico', 'rh']);
  assert.ok(base.filter((r) => r.origins.includes('diagnostico')).length <= 4);
});

test('una reevaluación actualiza las recomendaciones del sendero', () => {
  const state = createDemoState();
  const leader = state.leaders[7]; // sin diagnóstico en los datos demo
  assert.equal(recommendations(state, leader.id).filter((r) => r.origins.includes('diagnostico')).length, 0);
  const next: DemoState = {
    ...state,
    diagnostics: [...state.diagnostics, { id: 'd1', leaderId: leader.id, role: leader.role, answers: demoAnswers('aaaaaa'), kind: 'inicial', source: 'plataforma', createdAt: NOW }],
  };
  assert.equal(recommendations(next, leader.id).filter((r) => r.origins.includes('diagnostico')).length, 4);
});

test('los recordatorios no se duplican y avisan a RH cuando se pide apoyo', () => {
  const state = createDemoState();
  const execution = {
    ...newExecution('lider-1', 'reto-delegacion-m2', NOW),
    status: 'programada' as const,
    scheduledFor: '2026-12-01',
  };
  const withSupport = {
    ...newExecution('lider-2', 'reto-empatia-m2', NOW),
    status: 'ejecutada' as const,
    record: { result: 'ok', difficulties: '', needsSupport: true, evidenceNote: '' },
  };
  const s: DemoState = { ...state, taskExecutions: [execution, withSupport] };
  const once = syncReminders(s, TODAY, NOW);
  const twice = syncReminders(once, TODAY, NOW);
  assert.equal(twice, once, 'segunda pasada sin cambios');
  assert.ok(once.notifications.some((n) => n.title === 'Reto práctico vencido' && n.leaderId === 'lider-1'));
  assert.ok(once.notifications.some((n) => n.audience === 'hr' && n.leaderId === 'lider-2'));
  assert.equal(addNotice(once, { key: once.notifications[0].key, leaderId: 'x', title: '', body: '', link: '' }, NOW), once);
});

test('el panel de RH responde a los filtros con la misma fuente de datos', () => {
  const state = createDemoState();
  const all = filteredSummaries(state, EMPTY_FILTERS, TODAY);
  assert.equal(all.length, state.leaders.length);
  const role = state.leaders[0].role;
  const byRole = filteredSummaries(state, { ...EMPTY_FILTERS, role }, TODAY);
  assert.ok(byRole.length > 0 && byRole.every((s) => s.leader.role === role));
  const priority = filteredSummaries(state, { ...EMPTY_FILTERS, status: 'priority' }, TODAY);
  assert.ok(priority.every((s) => s.current?.items.some((i) => i.status === 'priority')));
  assert.equal(overview(all).total, state.leaders.length);
  const ranking = competencyRanking(all);
  assert.equal(ranking.length, 6);
  for (let i = 1; i < ranking.length; i += 1) assert.ok(ranking[i - 1].avgGap <= ranking[i].avgGap);
});

test('el asistente detecta intenciones y usa el diagnóstico del líder', () => {
  assert.equal(detectIntent('¿Cómo puedo delegar mejor?'), 'delegar');
  assert.equal(detectIntent('¿Qué habilidad debo fortalecer?'), 'habilidad');
  assert.equal(detectIntent('¿Cómo puedo dar retroalimentación?'), 'retroalimentacion');
  assert.equal(detectIntent('hola'), null);
  const state = createDemoState();
  const reply = ruleBasedReply('¿Qué habilidad debo fortalecer?', { state, leaderId: 'lider-1', today: TODAY });
  assert.match(reply.paragraphs[0], /competencia a fortalecer|alcanzan la meta/);
  assert.ok(ruleBasedReply('¿Cómo puedo delegar mejor?', { state, leaderId: 'lider-1', today: TODAY }).links.length > 0);
});

test('el estado demo es válido para el almacenamiento versionado', () => {
  assert.equal(validateState(createDemoState()), null);
  assert.match(validateState({ schemaVersion: 999 }) ?? '', /Versión/);
});
