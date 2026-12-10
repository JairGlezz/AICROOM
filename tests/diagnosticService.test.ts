import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COURSES, DIAGNOSTIC_QUESTIONS, LEADER_ROLES, type CompetencyKey, type LeaderRole } from '../src/data/aicroomData';
import { scoreDiagnostic } from '../src/services/diagnosticService';

const SHORT_RADAR_LABELS: Record<CompetencyKey, string> = {
  conoce_equipo: 'Equipo',
  delegacion: 'Delegación',
  empatia: 'Empatía',
  trabajo_equipo: 'Colaboración',
  liderazgo_estrategico: 'Estrategia',
  comunicacion_asertiva: 'Asertividad',
};

// Algoritmo de referencia del simulador comercial antes de guardar ids de opción.
function originalEvaluation(answers: Record<string, number>, role: LeaderRole) {
  const roleConfig = LEADER_ROLES.find((entry) => entry.id === role)!;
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
}

test('mantiene los resultados originales para las 729 combinaciones y los cuatro cargos', () => {
  let comparisons = 0;
  for (let combination = 0; combination < 3 ** 6; combination += 1) {
    const chosen = DIAGNOSTIC_QUESTIONS.map((question, index) => ({
      question,
      option: question.options[Math.floor(combination / 3 ** index) % 3],
    }));
    const ids = Object.fromEntries(chosen.map(({ question, option }) => [question.id, option.id]));
    const scores = Object.fromEntries(chosen.map(({ question, option }) => [question.id, option.score]));
    for (const { id } of LEADER_ROLES) {
      assert.deepEqual(scoreDiagnostic(ids, id), originalEvaluation(scores, id));
      comparisons += 1;
    }
  }
  assert.equal(comparisons, 2916);
});

for (const profile of [
  { name: 'Técnico promovido', role: 'Gerente Operativo', choices: 'aabbab', scores: [38, 36, 64, 62, 35, 63] },
  { name: 'Líder consolidado', role: 'Coordinador de Área', choices: 'cbccbc', scores: [92, 60, 93, 91, 61, 94] },
] as const) {
  test(profile.name, () => {
    const ids = Object.fromEntries(DIAGNOSTIC_QUESTIONS.map((q, i) => [q.id, `${q.id}-${profile.choices[i]}`]));
    const scores = Object.fromEntries(DIAGNOSTIC_QUESTIONS.map((q, i) => [q.id, profile.scores[i]]));
    assert.deepEqual(scoreDiagnostic(ids, profile.role), originalEvaluation(scores, profile.role));
  });
}
