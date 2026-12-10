/**
 * Modelo de dominio de la plataforma AICROOM · Fábrica de Talento.
 *
 * Las entidades existentes (CompetencyKey, LeaderRole, CourseModule, DiagnosticQuestion)
 * viven en `data/aicroomData.ts` y se reutilizan aquí. Los identificadores son cadenas
 * estables para que un backend futuro pueda adoptarlos sin rehacer las interfaces.
 */
import type { CompetencyKey, LeaderRole } from '../data/aicroomData';
import type { DiagnosticAnswers } from '../services/diagnosticService';

export type { CompetencyKey, LeaderRole, DiagnosticAnswers };
export type Competency = CompetencyKey;
export type ISODate = string; // YYYY-MM-DD
export type ISODateTime = string;

/* ---------------------------------- Organización y usuarios ---------------------------------- */

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: string;
  isDemo: true;
}

/** Perfil de acceso demostrativo (no es autenticación ni control de permisos real). */
export type AccessProfile = 'leader' | 'hr';

export interface User {
  id: string;
  name: string;
  accessProfile: AccessProfile;
  title: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  /** Cargo evaluado; define el benchmark de competencias. */
  role: LeaderRole;
  department: string;
  teamSize: number;
  joinedProgramAt: ISODate;
  initials: string;
}

/* ---------------------------------- Diagnóstico ---------------------------------- */

export type DiagnosticKind = 'inicial' | 'reevaluacion';
export type DiagnosticSource = 'simulador-comercial' | 'plataforma' | 'datos-demo';

export interface DiagnosticAttempt {
  id: string;
  leaderId: string;
  role: LeaderRole;
  answers: DiagnosticAnswers;
  kind: DiagnosticKind;
  source: DiagnosticSource;
  createdAt: ISODateTime;
}

/** Diagnóstico hecho en la landing y pendiente de llevarse a la sesión demo. */
export interface PendingDiagnostic {
  role: LeaderRole;
  leaderName: string;
  answers: DiagnosticAnswers;
  createdAt: ISODateTime;
}

/* ---------------------------------- Contenido educativo ---------------------------------- */

export interface VideoScene {
  scene: string;
  narration: string;
  onScreenText: string;
}

export interface VideoScript {
  id: string;
  title: string;
  durationSec: number;
  scenes: VideoScene[];
}

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  /** Párrafos breves y aplicables. */
  content: string[];
  keyIdea: string;
}

export interface BusinessExample {
  context: string;
  situation: string;
  approach: string;
  result: string;
}

export interface TrainingModule {
  id: string;
  courseId: CompetencyKey;
  order: number;
  title: string;
  description: string;
  objective: string;
  durationMin: number;
  video: VideoScript;
  lessons: Lesson[];
  keyConcepts: { term: string; definition: string }[];
  example: BusinessExample;
  commonMistakes: string[];
  goodPractices: string[];
  recommendations: string[];
  resourceIds: string[];
  practicalTaskId: string;
  expectedResult: string;
  successIndicators: string[];
  reflection: string;
}

export interface Course {
  id: CompetencyKey;
  objective: string;
  /** Video o guion de presentación de la capacitación. */
  video: VideoScript;
  modules: TrainingModule[];
  mainTaskId: string;
}

export type ResourceType =
  | 'guia'
  | 'plantilla'
  | 'checklist'
  | 'matriz'
  | 'infografia'
  | 'caso'
  | 'conversacion'
  | 'formato';

export interface ResourceSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  checklist?: string[];
  table?: { columns: string[]; rows: string[][] };
}

export interface EducationalResource {
  id: string;
  courseId: CompetencyKey;
  title: string;
  type: ResourceType;
  description: string;
  sections: ResourceSection[];
}

/* ---------------------------------- Ruta y asignaciones ---------------------------------- */

export type AssignmentOrigin = 'diagnostico' | 'rh' | 'voluntaria';

export interface CourseAssignment {
  id: string;
  leaderId: string;
  courseId: CompetencyKey;
  origin: Exclude<AssignmentOrigin, 'diagnostico'>;
  assignedAt: ISODateTime;
  dueDate?: ISODate;
  note?: string;
}

export interface LessonProgress {
  leaderId: string;
  lessonId: string;
  completedAt: ISODateTime;
}

export interface LastVisited {
  courseId: CompetencyKey;
  moduleId: string;
  lessonId: string;
  at: ISODateTime;
}

/* ---------------------------------- Aprende y Ejecuta ---------------------------------- */

export type ExecutionWindow = 'mismo-dia' | 'semana' | 'quincena' | 'mes';

export interface PracticalTask {
  id: string;
  courseId: CompetencyKey;
  moduleId: string;
  isMain: boolean;
  name: string;
  skill: string;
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

export type TaskStatus =
  | 'pendiente'
  | 'programada'
  | 'en-ejecucion'
  | 'ejecutada'
  | 'en-seguimiento'
  | 'completada';

export interface TaskExecutionRecord {
  result: string;
  difficulties: string;
  needsSupport: boolean;
  /** Evidencia opcional en texto (no se suben archivos en la demo). */
  evidenceNote: string;
}

export interface PracticalTaskExecution {
  id: string;
  leaderId: string;
  taskId: string;
  status: TaskStatus;
  scheduledFor?: ISODate;
  followUpDate?: ISODate;
  record?: TaskExecutionRecord;
  reflection?: string;
  history: { status: TaskStatus; at: ISODateTime; note?: string }[];
}

/* ---------------------------------- Comunidad y avisos ---------------------------------- */

export type ForumPostKind = 'pregunta' | 'experiencia' | 'buena-practica';

export interface ForumComment {
  id: string;
  authorName: string;
  authorRole: string;
  body: string;
  createdAt: ISODateTime;
  isDemoSeed: boolean;
}

export interface ForumPost {
  id: string;
  courseId: CompetencyKey;
  kind: ForumPostKind;
  title: string;
  body: string;
  authorName: string;
  authorRole: string;
  createdAt: ISODateTime;
  isDemoSeed: boolean;
  comments: ForumComment[];
}

export type NotificationAudience = 'leader' | 'hr';

export interface Notification {
  id: string;
  /** Clave de deduplicación para recordatorios automáticos. */
  key: string;
  audience: NotificationAudience;
  leaderId: string;
  title: string;
  body: string;
  link: string;
  createdAt: ISODateTime;
  read: boolean;
}

/** Reevaluación = intento de diagnóstico con kind "reevaluacion". */
export type Reevaluation = DiagnosticAttempt & { kind: 'reevaluacion' };

/* ---------------------------------- Estado persistido ---------------------------------- */

export interface DemoState {
  schemaVersion: number;
  session: { accessProfile: AccessProfile | null; activeLeaderId: string };
  company: Company;
  leaders: LeaderProfile[];
  diagnostics: DiagnosticAttempt[];
  assignments: CourseAssignment[];
  lessonProgress: LessonProgress[];
  lastVisited: Record<string, LastVisited | undefined>;
  taskExecutions: PracticalTaskExecution[];
  notifications: Notification[];
  forumPosts: ForumPost[];
}
