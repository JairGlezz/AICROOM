import { DIAGNOSTIC_QUESTIONS, LEADER_ROLES, COURSES } from './aicroomData';
import { COURSE_CONTENT } from './trainingContent';
import { SCHEMA_VERSION } from '../services/storageService';
import type { CompetencyKey, DemoState, DiagnosticAnswers, ForumPostKind, LeaderProfile } from '../types/domain';

export function demoAnswers(options: string): DiagnosticAnswers {
  return Object.fromEntries(DIAGNOSTIC_QUESTIONS.map(({ id }, i) => [id, `${id}-${options[i]}`]));
}

/** Publicaciones de ejemplo, claramente ficticias. */
const FORUM_SEEDS: { courseId: CompetencyKey; kind: ForumPostKind; title: string; body: string; reply?: string }[] = [
  { courseId: 'delegacion', kind: 'pregunta', title: '¿Cómo delegar tareas sin perder el control?',
    body: 'Me cuesta soltar el corte de caja semanal porque si sale mal lo paga toda la sucursal. ¿Qué puntos de control les funcionan?',
    reply: 'A mí me sirvió acordar una revisión a mitad de semana y dejar por escrito el criterio de "terminado". Así reviso sin estar encima.' },
  { courseId: 'conoce_equipo', kind: 'pregunta', title: '¿Qué estrategias utilizan para motivar a sus equipos?',
    body: 'En almacén el sueldo es similar para todos, pero el compromiso no. ¿Qué han probado además del dinero?',
    reply: 'Preguntar a cada quien qué le gustaría aprender. Dos compañeros ahora capacitan a los nuevos y cambió su actitud.' },
  { courseId: 'comunicacion_asertiva', kind: 'pregunta', title: '¿Cómo manejar una conversación difícil?',
    body: 'Tengo que hablar con alguien que llega tarde seguido y es muy buen operario. No quiero que se ofenda ni que se vaya.' },
  { courseId: 'trabajo_equipo', kind: 'pregunta', title: '¿Qué dinámicas utilizan en reuniones de trabajo?',
    body: 'Nuestras juntas de los lunes se alargan y siempre hablan los mismos. Busco algo práctico de 20 minutos.',
    reply: 'Ronda rápida: cada quien dice un avance y un obstáculo en un minuto. Los temas largos se agendan aparte.' },
  { courseId: 'empatia', kind: 'experiencia', title: 'Escuchar antes de reprogramar las entregas',
    body: 'En temporada alta una compañera se veía agotada. En lugar de exigir, pregunté qué le pesaba más y repartimos dos pedidos. Cumplimos a tiempo.' },
  { courseId: 'liderazgo_estrategico', kind: 'buena-practica', title: 'Probar una mejora con un solo turno',
    body: 'Antes de cambiar el proceso de empaque en toda la planta lo probamos una semana con el turno matutino y medimos devoluciones.' },
];

export function createDemoState(): DemoState {
  const names = ['Ana Rivera', 'Jorge Luna', 'Lucía Ríos', 'Diego Mena', 'Elena Mora', 'Iván Paz', 'Rosa Solís', 'Marco León'];
  const leaders: LeaderProfile[] = names.map((name, i) => ({
    id: `lider-${i + 1}`, name, role: LEADER_ROLES[i % 4].id, department: ['Operaciones', 'Ventas', 'Logística', 'Administración'][Math.floor(i / 2)],
    teamSize: 4 + i, joinedProgramAt: '2026-09-01', initials: name.split(' ').map((part) => part[0]).join(''),
  }));
  const initialDate = '2026-09-08T16:00:00.000Z';
  const laterDate = '2026-10-06T16:00:00.000Z';
  return {
    schemaVersion: SCHEMA_VERSION,
    session: { accessProfile: null, activeLeaderId: leaders[0].id },
    company: { id: 'demo', name: 'Taller Norte · Empresa ficticia', industry: 'Manufactura y distribución', size: 'MiPyME', isDemo: true },
    leaders,
    diagnostics: leaders.slice(0, 7).flatMap((leader, i) => [{
      id: `inicial-${leader.id}`, leaderId: leader.id, role: leader.role, answers: demoAnswers(['abbbab', 'bacbaa', 'ccbbbc', 'bbbaab'][i % 4]),
      kind: 'inicial' as const, source: 'datos-demo' as const, createdAt: initialDate,
    }, ...(i < 3 ? [{
      id: `reevaluacion-${leader.id}`, leaderId: leader.id, role: leader.role, answers: demoAnswers('bcbbcc'),
      kind: 'reevaluacion' as const, source: 'datos-demo' as const, createdAt: laterDate,
    }] : [])]),
    assignments: leaders.slice(0, 6).map((leader, i) => ({ id: `asignacion-${i}`, leaderId: leader.id, courseId: COURSES[i].id, origin: i % 3 ? 'rh' : 'voluntaria', assignedAt: initialDate })),
    lessonProgress: leaders.slice(0, 6).flatMap((leader, i) => COURSE_CONTENT[i].modules.flatMap((module) => module.lessons).slice(0, [4, 16, 2, 8, 0, 5][i]).map(({ id }) => ({ leaderId: leader.id, lessonId: id, completedAt: laterDate }))),
    lastVisited: {}, taskExecutions: [], notifications: [],
    forumPosts: FORUM_SEEDS.map((seed, i) => ({
      id: `ejemplo-${i + 1}`, courseId: seed.courseId, kind: seed.kind, title: seed.title, body: seed.body,
      authorName: leaders[i].name, authorRole: leaders[i].role, createdAt: laterDate, isDemoSeed: true,
      comments: seed.reply ? [{ id: `ejemplo-${i + 1}-r`, body: seed.reply, authorName: leaders[i + 1].name, authorRole: leaders[i + 1].role, createdAt: laterDate, isDemoSeed: true }] : [],
    })),
  };
}
