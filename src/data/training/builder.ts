/**
 * Utilidades de autoría del contenido educativo. Permiten escribir el contenido de forma
 * compacta y generan identificadores estables:
 *   módulo  → "<curso>-m<n>"         (p. ej. delegacion-m2)
 *   tema    → "<curso>-m<n>-t<n>"    (p. ej. delegacion-m2-t3)
 *   reto    → "reto-<curso>-m<n>"
 *   video   → "video-<curso>" | "video-<curso>-m<n>"
 */
import { getCourse, type CompetencyKey } from '../aicroomData';
import type {
  Course,
  EducationalResource,
  ExecutionWindow,
  PracticalTask,
  TrainingModule,
  VideoScript,
} from '../../types/domain';

type SceneTuple = [scene: string, narration: string, onScreenText: string];
type LessonTuple = [title: string, summary: string, content: string[], keyIdea: string];

export interface TaskDraft {
  name: string;
  isMain?: boolean;
  objective: string;
  description: string;
  estimatedTime: string;
  window: ExecutionWindow;
  steps: string[];
  example: string;
  resourceIds: string[];
  phrases: string[];
  expectedResult: string;
  successIndicators: string[];
  reflectionPrompt: string;
}

export interface ModuleDraft {
  title: string;
  description: string;
  objective: string;
  durationMin: number;
  video: SceneTuple[];
  lessons: LessonTuple[];
  concepts: [term: string, definition: string][];
  example: [context: string, situation: string, approach: string, result: string];
  mistakes: string[];
  practices: string[];
  recommendations: string[];
  resourceIds: string[];
  task: TaskDraft;
  expectedResult: string;
  indicators: string[];
  reflection: string;
}

export interface CourseDraft {
  id: CompetencyKey;
  objective: string;
  video: SceneTuple[];
  modules: ModuleDraft[];
  resources: Omit<EducationalResource, 'courseId'>[];
}

export interface BuiltCourse {
  course: Course;
  resources: EducationalResource[];
  tasks: PracticalTask[];
}

const SECONDS_PER_SCENE = 25;

function buildVideo(id: string, title: string, scenes: SceneTuple[]): VideoScript {
  return {
    id,
    title,
    durationSec: scenes.length * SECONDS_PER_SCENE,
    scenes: scenes.map(([scene, narration, onScreenText]) => ({ scene, narration, onScreenText })),
  };
}

export function buildCourse(draft: CourseDraft): BuiltCourse {
  const meta = getCourse(draft.id);
  const tasks: PracticalTask[] = [];

  const modules: TrainingModule[] = draft.modules.map((m, idx) => {
    const order = idx + 1;
    const moduleId = `${draft.id}-m${order}`;
    const taskId = `reto-${moduleId}`;
    tasks.push({
      id: taskId,
      courseId: draft.id,
      moduleId,
      isMain: Boolean(m.task.isMain),
      name: m.task.name,
      skill: meta.name,
      objective: m.task.objective,
      description: m.task.description,
      estimatedTime: m.task.estimatedTime,
      window: m.task.window,
      steps: m.task.steps,
      example: m.task.example,
      resourceIds: m.task.resourceIds,
      phrases: m.task.phrases,
      expectedResult: m.task.expectedResult,
      successIndicators: m.task.successIndicators,
      reflectionPrompt: m.task.reflectionPrompt,
    });
    return {
      id: moduleId,
      courseId: draft.id,
      order,
      title: m.title,
      description: m.description,
      objective: m.objective,
      durationMin: m.durationMin,
      video: buildVideo(`video-${moduleId}`, `Módulo ${order}. ${m.title}`, m.video),
      lessons: m.lessons.map(([title, summary, content, keyIdea], li) => ({
        id: `${moduleId}-t${li + 1}`,
        title,
        summary,
        content,
        keyIdea,
      })),
      keyConcepts: m.concepts.map(([term, definition]) => ({ term, definition })),
      example: {
        context: m.example[0],
        situation: m.example[1],
        approach: m.example[2],
        result: m.example[3],
      },
      commonMistakes: m.mistakes,
      goodPractices: m.practices,
      recommendations: m.recommendations,
      resourceIds: m.resourceIds,
      practicalTaskId: taskId,
      expectedResult: m.expectedResult,
      successIndicators: m.indicators,
      reflection: m.reflection,
    };
  });

  const main = tasks.find((t) => t.isMain) ?? tasks[0];
  return {
    course: {
      id: draft.id,
      objective: draft.objective,
      video: buildVideo(`video-${draft.id}`, meta.name, draft.video),
      modules,
      mainTaskId: main.id,
    },
    resources: draft.resources.map((r) => ({ ...r, courseId: draft.id })),
    tasks,
  };
}
