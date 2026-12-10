import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createDemoState } from '../data/demoData';
import { getLesson, getModule, getTask } from '../data/trainingContent';
import { courseTitle, LEADER_ROLES } from '../data/aicroomData';
import { clearPendingDiagnostic, loadState, saveState } from '../services/storageService';
import { isComplete } from '../services/diagnosticService';
import { completedLessons, moduleProgress } from '../services/learningService';
import { diagnosis } from '../services/progressService';
import { newExecution, transitionTask } from '../services/practicalTaskService';
import { addNotice, syncReminders } from '../services/notificationService';
import { todayISO } from '../components/common/ui';
import type { AccessProfile, CompetencyKey, DemoState, DiagnosticAnswers, ForumPostKind, NotificationAudience, PendingDiagnostic, TaskStatus } from '../types/domain';

export { addNotice };

function useDemoValue() {
  const [initial] = useState(loadState);
  const [state, setState] = useState(() => initial.status === 'ok' ? initial.state : createDemoState());
  const [saveError, setSaveError] = useState<string | null>(initial.status === 'invalid' ? initial.reason : null);
  const leader = state.leaders.find(({ id }) => id === state.session.activeLeaderId)!;

  function update(change: (previous: DemoState, now: string) => DemoState) {
    const now = new Date().toISOString();
    setState((previous) => change(previous, now));
  }
  // Recordatorios internos (vencimientos, reevaluaciones, apoyo) a partir de los registros actuales.
  useEffect(() => {
    setState((previous) => syncReminders(previous, todayISO(), new Date().toISOString()));
  }, [state.taskExecutions, state.diagnostics, state.lessonProgress]);

  useEffect(() => {
    const error = saveState(state);
    if (error) setSaveError(error);
    else if (initial.status !== 'invalid' || state.session.accessProfile) setSaveError(null);
  }, [initial.status, state]);

  function choose(accessProfile: AccessProfile, leaderId = leader.id, pending?: PendingDiagnostic) {
    const importable = pending && accessProfile === 'leader' && isComplete(pending.answers) && LEADER_ROLES.some(({ id }) => id === pending.role);
    update((previous, now) => {
      const next = { ...previous, session: { accessProfile, activeLeaderId: leaderId } };
      if (!importable) return next;
      const id = `simulador-${leaderId}-${pending.createdAt}`;
      if (previous.diagnostics.some((entry) => entry.id === id)) return next;
      return { ...next,
        leaders: next.leaders.map((entry) => entry.id === leaderId ? { ...entry, role: pending.role } : entry),
        diagnostics: [...next.diagnostics.filter((entry) => entry.leaderId !== leaderId),
          { id, leaderId, role: pending.role, answers: pending.answers, kind: 'inicial', source: 'simulador-comercial', createdAt: now }],
      };
    });
    if (importable) clearPendingDiagnostic();
  }

  function reset() {
    if (!window.confirm('¿Restablecer los datos de demostración? Se borrarán los cambios locales y el diagnóstico pendiente.')) return;
    clearPendingDiagnostic();
    setState(createDemoState());
  }

  function visit(courseId: CompetencyKey, moduleId: string, lessonId: string) {
    if (state.lastVisited[leader.id]?.lessonId === lessonId) return;
    update((previous, now) => ({ ...previous, lastVisited: { ...previous.lastVisited, [leader.id]: { courseId, moduleId, lessonId, at: now } } }));
  }

  function complete(moduleId: string, lessonId: string) {
    const module = getModule(moduleId);
    if (!getLesson(lessonId) || !module?.lessons.some(({ id }) => id === lessonId)) return;
    update((previous, now) => {
      const completed = completedLessons(previous.lessonProgress, leader.id);
      if (completed.has(lessonId)) return previous;
      completed.add(lessonId);
      const next = { ...previous, lessonProgress: [...previous.lessonProgress, { leaderId: leader.id, lessonId, completedAt: now }] };
      return moduleProgress(module, completed).percent === 100
        ? addNotice(next, { key: `modulo:${leader.id}:${moduleId}`, leaderId: leader.id, title: 'Módulo completado', body: module.title, link: `/app/capacitaciones/${module.courseId}/${moduleId}` }, now)
        : next;
    });
  }

  function assign(leaderIds: string[], courseId: CompetencyKey, origin: 'rh' | 'voluntaria', dueDate?: string) {
    update((previous, now) => leaderIds.reduce((next, leaderId) => {
      if (next.assignments.some((a) => a.leaderId === leaderId && a.courseId === courseId && a.origin === origin)) return next;
      const id = `${leaderId}:${courseId}:${origin}`;
      const changed = { ...next, assignments: [...next.assignments, { id, leaderId, courseId, origin, assignedAt: now, dueDate }] };
      return origin === 'rh' ? addNotice(changed, { key: id, leaderId, title: 'Capacitación asignada', body: courseTitle(courseId), link: '/app/sendero' }, now) : changed;
    }, previous));
  }

  function recordDiagnostic(answers: DiagnosticAnswers) {
    if (!isComplete(answers)) return;
    update((previous, now) => {
      const kind = diagnosis(previous, leader.id).initial ? 'reevaluacion' : 'inicial';
      return addNotice({ ...previous, diagnostics: [...previous.diagnostics, { id: crypto.randomUUID(), leaderId: leader.id, role: leader.role, kind, source: 'plataforma', answers, createdAt: now }] },
        { key: `sendero:${leader.id}:${now}`, leaderId: leader.id, title: 'Tu sendero se actualizó', body: 'Consulta las recomendaciones de tu diagnóstico reciente.', link: '/app/sendero' }, now);
    });
  }

  function changeTask(taskId: string, status: TaskStatus, details?: Parameters<typeof transitionTask>[3]) {
    if (!getTask(taskId)) return;
    update((previous, now) => {
      const existing = previous.taskExecutions.find((item) => item.leaderId === leader.id && item.taskId === taskId);
      const execution = existing ?? newExecution(leader.id, taskId, now);
      const changed = status === 'pendiente' && !existing ? execution : transitionTask(execution, status, now, details);
      return changed ? { ...previous, taskExecutions: [...previous.taskExecutions.filter(({ id }) => id !== execution.id), changed] } : previous;
    });
  }

  function post(courseId: CompetencyKey, kind: ForumPostKind, title: string, body: string) {
    if (!title.trim() || !body.trim()) return;
    const id = crypto.randomUUID();
    update((previous, now) => ({ ...previous, forumPosts: [{ id, courseId, kind, title: title.trim(), body: body.trim(), authorName: leader.name, authorRole: leader.role, createdAt: now, isDemoSeed: false, comments: [] }, ...previous.forumPosts] }));
  }

  function reply(postId: string, body: string) {
    if (!body.trim()) return;
    const id = crypto.randomUUID();
    update((previous, now) => ({ ...previous, forumPosts: previous.forumPosts.map((entry) => entry.id === postId ? { ...entry, comments: [...entry.comments, { id, body: body.trim(), authorName: leader.name, authorRole: leader.role, createdAt: now, isDemoSeed: false }] } : entry) }));
  }

  function readNotice(id: string) {
    update((previous) => ({ ...previous, notifications: previous.notifications.map((notice) => notice.id === id ? { ...notice, read: true } : notice) }));
  }

  function readAll(audience: NotificationAudience) {
    update((previous) => ({
      ...previous,
      notifications: previous.notifications.map((notice) =>
        notice.audience === audience && (audience === 'hr' || notice.leaderId === leader.id) ? { ...notice, read: true } : notice),
    }));
  }

  function unassign(assignmentId: string) {
    update((previous) => ({ ...previous, assignments: previous.assignments.filter(({ id }) => id !== assignmentId) }));
  }

  function logout() {
    update((previous) => ({ ...previous, session: { ...previous.session, accessProfile: null } }));
  }

  return { state, leader, saveError, choose, reset, visit, complete, assign, unassign, recordDiagnostic, changeTask, post, reply, readNotice, readAll, logout, update };
}

const DemoContext = createContext<ReturnType<typeof useDemoValue> | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const value = useDemoValue();
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error('Falta DemoProvider.');
  return value;
}
