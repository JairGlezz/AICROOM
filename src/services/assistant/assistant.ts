/**
 * Asistente AICROOM.
 *
 * `AssistantProvider` es el contrato que cualquier proveedor debe cumplir. Hoy solo existe
 * `ruleBasedAssistant`: responde con reglas y contenido predefinido usando el diagnóstico,
 * Tu sendero, los retos y las capacitaciones. No llama a ningún servicio externo.
 *
 * Para conectar un modelo real más adelante: implementar AssistantProvider en un backend propio
 * (nunca exponer claves en el navegador) y reemplazar el proveedor en `getAssistant()`.
 */
import { getCourse } from '../../data/aicroomData';
import { getCourseContent, getModule, getTask, PRACTICAL_TASKS } from '../../data/trainingContent';
import type { DemoState } from '../../types/domain';
import { diagnosis } from '../progressService';
import { recommendations } from '../recommendationService';
import { completedLessons, moduleProgress } from '../learningService';
import { overdue } from '../practicalTaskService';

export interface AssistantContext {
  state: DemoState;
  leaderId: string;
  today: string;
}

export interface AssistantReply {
  paragraphs: string[];
  links: { label: string; to: string }[];
}

export interface AssistantProvider {
  readonly id: string;
  readonly label: string;
  /** true si la respuesta la genera un modelo real; false si es por reglas. */
  readonly isRealAI: boolean;
  reply(question: string, context: AssistantContext): Promise<AssistantReply>;
}

export const QUICK_QUESTIONS = [
  '¿Qué habilidad debo fortalecer?',
  '¿Qué capacitación me recomiendas?',
  '¿Cómo puedo delegar mejor?',
  '¿Cómo puedo motivar a mi equipo?',
  '¿Qué actividad puedo realizar esta semana?',
  '¿Cómo puedo dar retroalimentación?',
  '¿Qué tengo pendiente?',
];

const normalize = (s: string) => s.toLocaleLowerCase('es').normalize('NFD').replace(/[̀-ͯ]/g, '');

type Intent = 'habilidad' | 'capacitacion' | 'delegar' | 'motivar' | 'actividad' | 'retroalimentacion' | 'pendientes' | 'empatia' | 'equipo' | 'estrategia';

const KEYWORDS: [Intent, string[]][] = [
  ['pendientes', ['pendiente', 'recordar', 'vence', 'tengo que']],
  ['actividad', ['actividad', 'esta semana', 'reto', 'practica', 'aplicar']],
  ['delegar', ['delegar', 'delego', 'asignar tareas', 'microgest']],
  ['motivar', ['motivar', 'motivacion', 'reconoc', 'compromiso', 'rotacion']],
  ['retroalimentacion', ['retroaliment', 'feedback', 'corregir', 'conversacion dificil', 'asertiv']],
  ['empatia', ['empat', 'escuchar', 'escucha', 'emocion']],
  ['equipo', ['trabajo en equipo', 'colabora', 'conflicto', 'reunion']],
  ['estrategia', ['estrateg', 'decision', 'innova', 'cambio', 'creativ']],
  ['capacitacion', ['capacitacion', 'curso', 'recomiendas', 'estudiar', 'sendero', 'ruta']],
  ['habilidad', ['habilidad', 'fortalecer', 'brecha', 'debil', 'mejorar']],
];

export function detectIntent(question: string): Intent | null {
  const q = normalize(question);
  for (const [intent, words] of KEYWORDS) if (words.some((w) => q.includes(w))) return intent;
  return null;
}

function moduleAdvice(moduleId: string, intro: string): AssistantReply {
  const m = getModule(moduleId)!;
  const task = getTask(m.practicalTaskId)!;
  return {
    paragraphs: [
      intro,
      ...m.goodPractices.slice(0, 3).map((p) => `• ${p}`),
      `Frase útil: ${task.phrases[0]}`,
      `Para aplicarlo esta semana: «${task.name}» (${task.estimatedTime}).`,
    ],
    links: [
      { label: `Abrir módulo: ${m.title}`, to: `/app/capacitaciones/${m.courseId}/${m.id}` },
      { label: `Ver reto: ${task.name}`, to: `/app/retos?reto=${task.id}` },
    ],
  };
}

export function ruleBasedReply(question: string, { state, leaderId, today }: AssistantContext): AssistantReply {
  const intent = detectIntent(question);
  const { current } = diagnosis(state, leaderId);
  const path = recommendations(state, leaderId);
  const done = completedLessons(state.lessonProgress, leaderId);
  const mine = state.taskExecutions.filter((e) => e.leaderId === leaderId);

  switch (intent) {
    case 'habilidad': {
      if (!current) return { paragraphs: ['Aún no tienes un diagnóstico. Respóndelo (6 escenarios, unos minutos) para identificar tus brechas.'], links: [{ label: 'Hacer diagnóstico', to: '/app/diagnostico' }] };
      const top = current.priorityItems[0] ?? current.developItems[0];
      if (!top) return { paragraphs: [`Tus seis competencias alcanzan la meta de tu cargo (preparación global ${current.overallScore}%). Te sugiero refinar la de menor puntaje y compartir tus prácticas en la comunidad.`], links: [{ label: 'Ver mi progreso', to: '/app/progreso' }] };
      return {
        paragraphs: [
          `Según tu diagnóstico más reciente, la competencia a fortalecer primero es «${top.course.name}»: obtuviste ${top.score}% frente a una meta de ${top.target}% (${top.gap} pts).`,
          `Por qué importa: ${top.course.gapSolved}`,
          'Recuerda: es un diagnóstico demostrativo de 6 escenarios, no una evaluación definitiva.',
        ],
        links: [{ label: `Abrir ${top.course.name}`, to: `/app/capacitaciones/${top.competency}` }, { label: 'Ver Tu sendero', to: '/app/sendero' }],
      };
    }
    case 'capacitacion': {
      const next = path.find((p) => {
        const c = getCourseContent(p.courseId)!;
        return c.modules.some((m) => moduleProgress(m, done).percent < 100);
      });
      if (!next) return { paragraphs: ['Completaste las capacitaciones de tu ruta. Puedes agregar una capacitación voluntaria o hacer una reevaluación.'], links: [{ label: 'Ver Tu sendero', to: '/app/sendero' }, { label: 'Reevaluarme', to: '/app/diagnostico' }] };
      const meta = getCourse(next.courseId);
      return {
        paragraphs: [`Te recomiendo continuar con «${meta.name}» (${meta.duration}).`, meta.summary, `Origen de la recomendación: ${next.origins.map((o) => (o === 'diagnostico' ? 'tu diagnóstico' : o === 'rh' ? 'asignación de RH' : 'tu elección')).join(', ')}.`],
        links: [{ label: `Abrir ${meta.name}`, to: `/app/capacitaciones/${next.courseId}` }],
      };
    }
    case 'delegar':
      return moduleAdvice('delegacion-m2', 'Para delegar con claridad define cinco cosas: qué resultado esperas, para qué, cómo sabrán que está bien, para cuándo y cuándo revisan avance.');
    case 'motivar':
      return moduleAdvice('conoce_equipo-m2', 'No todas las personas se motivan con lo mismo. Identifica el motivador principal de cada integrante y reconoce conductas concretas, cerca del momento en que ocurren.');
    case 'retroalimentacion':
      return moduleAdvice('comunicacion_asertiva-m3', 'Una retroalimentación útil describe el hecho, su impacto y la mejora esperada, después de escuchar cómo lo ve la otra persona.');
    case 'empatia':
      return moduleAdvice('empatia-m2', 'La escucha activa empieza por dejar terminar a la otra persona, hacer preguntas abiertas y resumir lo que entendiste antes de opinar.');
    case 'equipo':
      return moduleAdvice('trabajo_equipo-m2', 'Un equipo colabora mejor cuando todos participan, las reuniones tienen objetivo claro y los acuerdos quedan por escrito.');
    case 'estrategia':
      return moduleAdvice('liderazgo_estrategico-m3', 'Antes de decidir, compara al menos dos alternativas con criterios claros (impacto, costo, riesgo) y define cómo medirás el resultado.');
    case 'actividad': {
      const active = mine.filter((e) => e.status === 'programada' || e.status === 'en-ejecucion').sort((a, b) => (a.scheduledFor ?? '').localeCompare(b.scheduledFor ?? ''))[0];
      if (active) {
        const t = getTask(active.taskId)!;
        return { paragraphs: [`Tienes programado «${t.name}»${active.scheduledFor ? ` para el ${active.scheduledFor}` : ''}.`, `Primer paso: ${t.steps[0]}`, `Frase útil: ${t.phrases[0]}`], links: [{ label: 'Abrir reto', to: `/app/retos?reto=${t.id}` }] };
      }
      const first = path[0];
      const t = first ? getTask(getCourseContent(first.courseId)!.mainTaskId)! : PRACTICAL_TASKS[0];
      return { paragraphs: [`Durante esta semana, te sugiero «${t.name}» (${t.estimatedTime}).`, t.objective, `Primer paso: ${t.steps[0]}`], links: [{ label: 'Programar reto', to: `/app/retos?reto=${t.id}` }] };
    }
    case 'pendientes': {
      const late = mine.filter((e) => overdue(e, today));
      const programmed = mine.filter((e) => e.status === 'programada' || e.status === 'en-ejecucion');
      const unread = state.notifications.filter((n) => n.audience === 'leader' && n.leaderId === leaderId && !n.read).length;
      return {
        paragraphs: [
          programmed.length ? `Tienes ${programmed.length} reto(s) programado(s) o en ejecución${late.length ? `, ${late.length} vencido(s)` : ''}.` : 'No tienes retos programados.',
          unread ? `Tienes ${unread} notificación(es) sin leer.` : 'No tienes notificaciones pendientes.',
          'Los recordatorios solo aparecen dentro de la plataforma.',
        ],
        links: [{ label: 'Ver mis retos', to: '/app/retos' }, { label: 'Ver calendario', to: '/app/calendario' }],
      };
    }
    default:
      return {
        paragraphs: ['Soy un asistente basado en reglas: respondo sobre habilidades, capacitaciones, delegación, motivación, retroalimentación, empatía, trabajo en equipo, decisiones y tus pendientes. Prueba con una de las preguntas sugeridas.'],
        links: [],
      };
  }
}

export const ruleBasedAssistant: AssistantProvider = {
  id: 'reglas-aicroom',
  label: 'Asistente basado en reglas (simulación de IA)',
  isRealAI: false,
  reply: async (question, context) => ruleBasedReply(question, context),
};

export function getAssistant(): AssistantProvider {
  return ruleBasedAssistant;
}
