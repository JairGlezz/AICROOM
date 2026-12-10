import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  ListChecks,
  MessageSquareQuote,
  PlayCircle,
  Target,
} from 'lucide-react';
import { AccessibleDialog } from '../../components/AccessibleDialog';
import { Resources } from '../../components/common/Resources';
import {
  Badge,
  BTN_PRIMARY,
  BTN_SECONDARY,
  Card,
  cx,
  EmptyState,
  formatDate,
  INPUT,
  LABEL,
  PageHeader,
  SectionTitle,
  todayISO,
  type BadgeTone,
} from '../../components/common/ui';
import { useDemo } from '../../context/DemoContext';
import { getCourse } from '../../data/aicroomData';
import { getModule, getTask, PRACTICAL_TASKS } from '../../data/trainingContent';
import { navigate, useLocation, useSearchParam } from '../../routes/router';
import { completedLessons, moduleProgress } from '../../services/learningService';
import { overdue, TASK_STATUS } from '../../services/practicalTaskService';
import { recommendations } from '../../services/recommendationService';
import { reevaluationDate } from '../../services/notificationService';
import type { DemoState, ExecutionWindow, PracticalTask, PracticalTaskExecution, TaskStatus } from '../../types/domain';

const WINDOW_LABEL: Record<ExecutionWindow, string> = {
  'mismo-dia': 'El mismo día',
  semana: 'Durante la semana',
  quincena: 'Durante la quincena',
  mes: 'Durante el mes',
};
const WINDOW_DAYS: Record<ExecutionWindow, number> = { 'mismo-dia': 0, semana: 7, quincena: 14, mes: 30 };

export const STATUS_TONE: Record<TaskStatus, BadgeTone> = {
  pendiente: 'slate',
  programada: 'cobalt',
  'en-ejecucion': 'brand',
  ejecutada: 'teal',
  'en-seguimiento': 'amber',
  completada: 'emerald',
};

const METHOD = ['Aprende', 'Comprende', 'Ejecuta', 'Reflexiona', 'Mejora'];

function suggestedDate(task: PracticalTask) {
  const d = new Date();
  d.setDate(d.getDate() + WINDOW_DAYS[task.window]);
  return todayISO(d);
}

/** Retos sugeridos: módulos completados o reto principal de capacitaciones en Tu sendero, sin ejecución aún. */
export function suggestedTasks(state: DemoState, leaderId: string): PracticalTask[] {
  const done = completedLessons(state.lessonProgress, leaderId);
  const started = new Set(state.taskExecutions.filter((e) => e.leaderId === leaderId).map((e) => e.taskId));
  const pathCourses = new Set(recommendations(state, leaderId).map((r) => r.courseId));
  return PRACTICAL_TASKS.filter((t) => {
    if (started.has(t.id)) return false;
    const module = getModule(t.moduleId);
    const moduleDone = module ? moduleProgress(module, done).percent === 100 : false;
    return moduleDone || (t.isMain && pathCourses.has(t.courseId));
  });
}

function StatusBadge({ execution, today }: { execution?: PracticalTaskExecution; today: string }) {
  if (!execution) return <Badge tone="slate">Sugerida</Badge>;
  return (
    <span className="inline-flex flex-wrap gap-1">
      <Badge tone={STATUS_TONE[execution.status]}>{TASK_STATUS[execution.status]}</Badge>
      {overdue(execution, today) && <Badge tone="rose" icon={AlertTriangle}>Vencida</Badge>}
    </span>
  );
}

/** Ficha del reto con las acciones disponibles según su estado. */
export function TaskDialog({ taskId, onClose }: { taskId: string | null; onClose: () => void }) {
  const { state, leader, changeTask } = useDemo();
  const task = taskId ? getTask(taskId) : undefined;
  const execution = task && state.taskExecutions.find((e) => e.leaderId === leader.id && e.taskId === task.id);
  const today = todayISO();
  const [date, setDate] = useState('');
  const [form, setForm] = useState({ result: '', difficulties: '', needsSupport: false, evidenceNote: '', reflection: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  if (!task) return <AccessibleDialog open={false} onClose={onClose} title="">{null}</AccessibleDialog>;
  const module = getModule(task.moduleId);
  const status = execution?.status;
  const act = (next: TaskStatus, details?: Parameters<typeof changeTask>[2], ok?: string) => {
    setError('');
    changeTask(task.id, next, details);
    setMessage(ok ?? 'Cambios guardados.');
  };

  return (
    <AccessibleDialog
      open={Boolean(task)}
      onClose={() => { setMessage(''); setError(''); onClose(); }}
      badge={`Aprende y Ejecuta · ${getCourse(task.courseId).name}`}
      title={task.name}
      subtitle={`${module ? `Módulo ${module.order}. ${module.title} · ` : ''}${task.estimatedTime}`}
    >
      <div className="space-y-5 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge execution={execution} today={today} />
          {task.isMain && <Badge tone="ink">Actividad principal</Badge>}
          <Badge tone="slate" icon={Clock}>{WINDOW_LABEL[task.window]}</Badge>
          {execution?.scheduledFor && <Badge tone="cobalt" icon={CalendarDays}>{formatDate(execution.scheduledFor)}</Badge>}
        </div>

        <p className="rounded-xl bg-[#EFF6FF] p-3 text-xs font-semibold text-[#0F172A]">
          Ahora que aprendiste esta técnica, te recomendamos aplicarla con tu equipo. Convierte este conocimiento en una acción concreta.
        </p>

        <div>
          <p className={LABEL}>Objetivo · fortalece {task.skill}</p>
          <p className="mt-1">{task.objective}</p>
          <p className="mt-2 text-slate-600">{task.description}</p>
        </div>

        <div>
          <p className={cx(LABEL, 'flex items-center gap-1.5')}><ListChecks className="h-3.5 w-3.5" />Instrucciones</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">{task.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-3">
            <p className={cx(LABEL, 'flex items-center gap-1.5')}><Lightbulb className="h-3.5 w-3.5" />Ejemplo de aplicación</p>
            <p className="mt-1 text-xs leading-relaxed">{task.example}</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <p className={cx(LABEL, 'flex items-center gap-1.5')}><MessageSquareQuote className="h-3.5 w-3.5" />Frases útiles</p>
            <ul className="mt-1 space-y-1 text-xs leading-relaxed">{task.phrases.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={LABEL}>Resultado esperado</p>
            <p className="mt-1 text-xs">{task.expectedResult}</p>
          </div>
          <div>
            <p className={LABEL}>Indicadores de éxito</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs">{task.successIndicators.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>

        {task.resourceIds.length > 0 && <Resources ids={task.resourceIds} />}

        <section className="space-y-3 border-t border-slate-100 pt-4" aria-label="Acciones del reto">
          {message && <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">{message}</p>}
          {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{error}</p>}

          {!status && (
            <button type="button" className={BTN_PRIMARY} onClick={() => act('pendiente', undefined, 'Reto agregado a tus pendientes.')}>
              <Target className="h-4 w-4" /> Agregar a mis retos
            </button>
          )}

          {(status === 'pendiente' || status === 'programada' || !status) && (
            <div className="flex flex-wrap items-end gap-2">
              <label className="block">
                <span className={LABEL}>{status === 'programada' ? 'Cambiar fecha' : 'Programar para'}</span>
                <input type="date" className={cx(INPUT, 'mt-1')} min={today} value={date || execution?.scheduledFor || suggestedDate(task)} onChange={(e) => setDate(e.target.value)} />
              </label>
              <button
                type="button"
                className={BTN_SECONDARY}
                onClick={() => act('programada', { scheduledFor: date || execution?.scheduledFor || suggestedDate(task) }, 'Reto programado. Lo verás en tu calendario.')}
              >
                <CalendarDays className="h-4 w-4" /> {status === 'programada' ? 'Reprogramar' : 'Programar'}
              </button>
              {status === 'programada' && (
                <button type="button" className={BTN_PRIMARY} onClick={() => act('en-ejecucion', undefined, 'Reto en ejecución. Aplica lo aprendido y observa los resultados.')}>
                  <PlayCircle className="h-4 w-4" /> Iniciar ejecución
                </button>
              )}
            </div>
          )}

          {status === 'en-ejecucion' && (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.result.trim() || !form.reflection.trim()) {
                  setError('Escribe brevemente el resultado y tu reflexión para registrar la ejecución.');
                  return;
                }
                act('ejecutada', {
                  record: { result: form.result.trim(), difficulties: form.difficulties.trim(), needsSupport: form.needsSupport, evidenceNote: form.evidenceNote.trim() },
                  reflection: form.reflection.trim(),
                }, 'Ejecución registrada. Tu crecimiento se demuestra en la práctica.');
              }}
            >
              <p className="text-xs text-slate-500">Registro breve: no incluyas nombres completos ni datos sensibles de tus colaboradores.</p>
              <label className="block"><span className={LABEL}>¿Qué resultado obtuviste? *</span>
                <textarea required maxLength={400} rows={2} className={cx(INPUT, 'mt-1')} value={form.result} onChange={(e) => setForm({ ...form, result: e.target.value })} />
              </label>
              <label className="block"><span className={LABEL}>Dificultades (opcional)</span>
                <textarea maxLength={300} rows={2} className={cx(INPUT, 'mt-1')} value={form.difficulties} onChange={(e) => setForm({ ...form, difficulties: e.target.value })} />
              </label>
              <label className="block"><span className={LABEL}>{task.reflectionPrompt} *</span>
                <textarea required maxLength={300} rows={2} className={cx(INPUT, 'mt-1')} value={form.reflection} onChange={(e) => setForm({ ...form, reflection: e.target.value })} />
              </label>
              <label className="block"><span className={LABEL}>Evidencia opcional (descripción o referencia)</span>
                <input maxLength={200} className={cx(INPUT, 'mt-1')} value={form.evidenceNote} onChange={(e) => setForm({ ...form, evidenceNote: e.target.value })} placeholder="Ej. minuta de la reunión del lunes" />
                <span className="mt-1 block text-[11px] text-slate-500">La demo no sube archivos: solo guarda este texto en tu navegador.</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold">
                <input type="checkbox" className="h-4 w-4 accent-[#0038FF]" checked={form.needsSupport} onChange={(e) => setForm({ ...form, needsSupport: e.target.checked })} />
                Necesito apoyo de Recursos Humanos o de mi líder
              </label>
              <button type="submit" className={BTN_PRIMARY}><CheckCircle2 className="h-4 w-4" /> Registrar ejecución</button>
            </form>
          )}

          {(status === 'ejecutada' || status === 'en-seguimiento' || status === 'completada') && execution?.record && (
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-xs">
              <p><strong>Resultado:</strong> {execution.record.result}</p>
              {execution.record.difficulties && <p className="mt-1"><strong>Dificultades:</strong> {execution.record.difficulties}</p>}
              {execution.reflection && <p className="mt-1"><strong>Reflexión:</strong> {execution.reflection}</p>}
              {execution.record.evidenceNote && <p className="mt-1"><strong>Evidencia:</strong> {execution.record.evidenceNote}</p>}
              {execution.record.needsSupport && <p className="mt-1 font-semibold text-amber-800">Solicitaste apoyo (aviso interno para RH).</p>}
              {execution.followUpDate && <p className="mt-1"><strong>Seguimiento:</strong> {formatDate(execution.followUpDate)}</p>}
            </div>
          )}

          {status === 'ejecutada' && (
            <div className="flex flex-wrap items-end gap-2">
              <button type="button" className={BTN_PRIMARY} onClick={() => act('completada', undefined, 'Reto completado.')}>Marcar como completado</button>
              <label className="block"><span className={LABEL}>Fecha de seguimiento</span>
                <input type="date" min={today} className={cx(INPUT, 'mt-1')} value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <button type="button" className={BTN_SECONDARY} disabled={!date} onClick={() => act('en-seguimiento', { followUpDate: date }, 'Seguimiento programado.')}>Programar seguimiento</button>
            </div>
          )}
          {status === 'en-seguimiento' && (
            <button type="button" className={BTN_PRIMARY} onClick={() => act('completada', undefined, 'Reto completado.')}>Cerrar seguimiento y completar</button>
          )}
        </section>
      </div>
    </AccessibleDialog>
  );
}

function TaskRow({ task, execution, today, onOpen }: { task: PracticalTask; execution?: PracticalTaskExecution; today: string; onOpen: () => void }) {
  return (
    <li>
      <button type="button" onClick={onOpen} className="flex w-full cursor-pointer flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-[#0038FF]/40 sm:flex-row sm:items-center sm:justify-between">
        <span>
          <span className="block text-sm font-extrabold text-[#0F172A]">{task.name}</span>
          <span className="mt-0.5 block text-xs text-slate-500">{getCourse(task.courseId).name} · {task.estimatedTime}</span>
        </span>
        <span className="flex shrink-0 flex-wrap items-center gap-2">
          {execution?.scheduledFor && <span className="text-xs text-slate-500">{formatDate(execution.scheduledFor)}</span>}
          <StatusBadge execution={execution} today={today} />
        </span>
      </button>
    </li>
  );
}

const TABS: { id: string; label: string; statuses?: TaskStatus[] }[] = [
  { id: 'sugeridas', label: 'Sugeridas' },
  { id: 'pendientes', label: 'Pendientes', statuses: ['pendiente'] },
  { id: 'programadas', label: 'Programadas', statuses: ['programada'] },
  { id: 'ejecucion', label: 'En ejecución', statuses: ['en-ejecucion'] },
  { id: 'seguimiento', label: 'Ejecutadas y en seguimiento', statuses: ['ejecutada', 'en-seguimiento'] },
  { id: 'completadas', label: 'Completadas', statuses: ['completada'] },
];

export function ChallengesPage() {
  const { state, leader } = useDemo();
  const { pathname } = useLocation();
  const opened = useSearchParam('reto');
  const [tab, setTab] = useState('sugeridas');
  const today = todayISO();
  const mine = state.taskExecutions.filter((e) => e.leaderId === leader.id);
  const suggested = suggestedTasks(state, leader.id);
  const current = TABS.find((t) => t.id === tab)!;
  const list = current.statuses
    ? mine.filter((e) => current.statuses!.includes(e.status)).map((e) => ({ task: getTask(e.taskId)!, execution: e }))
    : suggested.map((task) => ({ task, execution: undefined }));
  const upcoming = mine
    .filter((e) => (e.status === 'programada' || e.status === 'en-ejecucion') && e.scheduledFor)
    .sort((a, b) => a.scheduledFor!.localeCompare(b.scheduledFor!))
    .slice(0, 4);
  const history = mine.flatMap((e) => e.history.map((h) => ({ ...h, task: getTask(e.taskId)! }))).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 8);
  const open = (id: string) => navigate(`${pathname}?reto=${id}`);

  return (
    <>
      <PageHeader
        eyebrow="Aprende y Ejecuta"
        icon={Target}
        title="Mis retos prácticos"
        description="Convierte el conocimiento en resultados: cada módulo termina con una acción para aplicar con tu equipo."
      />
      <ol className="mb-6 flex flex-wrap gap-2" aria-label="Metodología">
        {METHOD.map((step, i) => (
          <li key={step} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#0F172A]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0038FF] text-[10px] text-white">{i + 1}</span>{step}
          </li>
        ))}
      </ol>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div role="tablist" aria-label="Estado de los retos" className="mb-4 flex flex-wrap gap-2">
            {TABS.map((t) => {
              const count = t.statuses ? mine.filter((e) => t.statuses!.includes(e.status)).length : suggested.length;
              return (
                <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={tab === t.id ? BTN_PRIMARY : BTN_SECONDARY}>
                  {t.label} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
          {list.length === 0 ? (
            <EmptyState
              icon={Target}
              title="No hay retos en esta sección"
              description={tab === 'sugeridas' ? 'Completa los temas de un módulo o revisa Tu sendero para recibir retos sugeridos.' : 'Abre un reto sugerido para agregarlo, programarlo y registrar su ejecución.'}
              action={tab === 'sugeridas' ? { label: 'Ir a capacitaciones', to: '/app/capacitaciones' } : undefined}
            />
          ) : (
            <ul className="space-y-2">{list.map(({ task, execution }) => <TaskRow key={task.id} task={task} execution={execution} today={today} onOpen={() => open(task.id)} />)}</ul>
          )}
          <details className="mt-6">
            <summary className="cursor-pointer text-sm font-bold text-[#0038FF]">Explorar los 24 retos disponibles</summary>
            <ul className="mt-3 space-y-2">
              {PRACTICAL_TASKS.map((t) => <TaskRow key={t.id} task={t} execution={mine.find((e) => e.taskId === t.id)} today={today} onOpen={() => open(t.id)} />)}
            </ul>
          </details>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <Card>
            <SectionTitle>Próximos compromisos</SectionTitle>
            {upcoming.length === 0 ? <p className="text-xs text-slate-500">Sin retos programados.</p> : (
              <ul className="space-y-2 text-xs">
                {upcoming.map((e) => (
                  <li key={e.id}><button type="button" className="w-full cursor-pointer text-left hover:text-[#0038FF]" onClick={() => open(e.taskId)}>
                    <strong>{formatDate(e.scheduledFor)}</strong> · {getTask(e.taskId)?.name} {overdue(e, today) && <Badge tone="rose">Vencida</Badge>}
                  </button></li>
                ))}
              </ul>
            )}
          </Card>
          <Card>
            <SectionTitle>Historial de ejecución</SectionTitle>
            {history.length === 0 ? <p className="text-xs text-slate-500">Aún no hay movimientos.</p> : (
              <ul className="space-y-2 text-xs">{history.map((h, i) => <li key={i}><span className="text-slate-500">{formatDate(h.at)}</span> · {h.task.name}: <strong>{TASK_STATUS[h.status]}</strong></li>)}</ul>
            )}
          </Card>
          <Card className="bg-[#0F172A] text-white">
            <p className="text-sm font-extrabold">Tu crecimiento se demuestra en la práctica</p>
            <p className="mt-1 text-xs text-slate-300">El registro es breve: lo importante es aplicar con tu equipo y observar los resultados.</p>
          </Card>
        </aside>
      </div>
      <TaskDialog taskId={opened} onClose={() => navigate(pathname, { replace: true })} />
    </>
  );
}

/* --------------------------------------- Calendario --------------------------------------- */

interface CalendarItem {
  date: string;
  label: string;
  kind: 'reto' | 'seguimiento' | 'reevaluacion';
  taskId?: string;
  execution?: PracticalTaskExecution;
}

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export function CalendarPage() {
  const { state, leader, changeTask } = useDemo();
  const { pathname } = useLocation();
  const opened = useSearchParam('reto');
  const today = todayISO();
  const [cursor, setCursor] = useState(() => today.slice(0, 7));
  const [selected, setSelected] = useState(today);
  const [toSchedule, setToSchedule] = useState('');
  const [notice, setNotice] = useState('');

  const items = useMemo<CalendarItem[]>(() => {
    const list: CalendarItem[] = [];
    for (const e of state.taskExecutions.filter((x) => x.leaderId === leader.id)) {
      const task = getTask(e.taskId);
      if (!task) continue;
      if (e.scheduledFor) list.push({ date: e.scheduledFor, label: task.name, kind: 'reto', taskId: task.id, execution: e });
      if (e.followUpDate) list.push({ date: e.followUpDate, label: `Seguimiento: ${task.name}`, kind: 'seguimiento', taskId: task.id, execution: e });
    }
    const reeval = reevaluationDate(state, leader.id);
    if (reeval) list.push({ date: reeval, label: 'Reevaluación sugerida', kind: 'reevaluacion' });
    return list;
  }, [state, leader.id]);

  const [year, month] = cursor.split('-').map(Number);
  const first = new Date(year, month - 1, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells = Array.from({ length: Math.ceil((offset + daysInMonth) / 7) * 7 }, (_, i) => {
    const day = i - offset + 1;
    return day >= 1 && day <= daysInMonth ? `${cursor}-${String(day).padStart(2, '0')}` : null;
  });
  const shift = (delta: number) => {
    const d = new Date(year, month - 1 + delta, 1);
    setCursor(todayISO(d).slice(0, 7));
  };
  const dayItems = items.filter((i) => i.date === selected);
  const schedulable = [
    ...suggestedTasks(state, leader.id),
    ...state.taskExecutions.filter((e) => e.leaderId === leader.id && e.status === 'pendiente').map((e) => getTask(e.taskId)!),
  ];

  return (
    <>
      <PageHeader eyebrow="Calendario de aprendizaje" icon={CalendarDays} title="Tus compromisos de práctica" description="Usa los mismos registros que Mis retos prácticos: programar aquí también actualiza tus retos." />
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <button type="button" aria-label="Mes anterior" className={BTN_SECONDARY} onClick={() => shift(-1)}><ChevronLeft className="h-4 w-4" /></button>
            <p className="text-base font-extrabold capitalize" aria-live="polite">{first.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}</p>
            <button type="button" aria-label="Mes siguiente" className={BTN_SECONDARY} onClick={() => shift(1)}><ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase text-slate-500">{WEEKDAYS.map((d) => <div key={d}>{d}</div>)}</div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((date, i) => {
              if (!date) return <div key={i} />;
              const its = items.filter((x) => x.date === date);
              const late = its.some((x) => x.execution && x.kind === 'reto' && overdue(x.execution, today));
              const done = its.length > 0 && its.every((x) => x.execution?.status === 'completada');
              return (
                <button
                  key={date}
                  type="button"
                  onClick={() => setSelected(date)}
                  aria-pressed={selected === date}
                  aria-label={`${formatDate(date)}${its.length ? `, ${its.length} actividades` : ''}`}
                  className={cx(
                    'flex min-h-14 cursor-pointer flex-col items-center gap-1 rounded-xl border p-1 text-xs transition-colors sm:min-h-20',
                    selected === date ? 'border-[#0038FF] bg-[#EFF6FF]' : 'border-slate-100 hover:border-slate-300',
                    date === today && 'font-extrabold text-[#0038FF]',
                  )}
                >
                  <span>{Number(date.slice(8))}</span>
                  {its.length > 0 && (
                    <span className={cx('rounded-full px-1.5 text-[10px] font-bold text-white', late ? 'bg-rose-600' : done ? 'bg-emerald-600' : 'bg-[#0038FF]')}>
                      {its.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-[#0038FF]" />Programado</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-rose-600" />Vencido</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />Completado</span>
          </p>
        </Card>

        <Card className="space-y-4 lg:col-span-4">
          <SectionTitle>{formatDate(selected, { weekday: 'long' })}</SectionTitle>
          {dayItems.length === 0 ? <p className="text-xs text-slate-500">Sin actividades este día.</p> : (
            <ul className="space-y-2">
              {dayItems.map((it, i) => (
                <li key={i} className="rounded-xl border border-slate-200 p-3 text-xs">
                  <p className="font-bold">{it.label}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    {it.execution && <StatusBadge execution={it.execution} today={today} />}
                    {it.kind === 'reevaluacion' && <Badge tone="amber">Reevaluación</Badge>}
                    {it.taskId && <button type="button" className="cursor-pointer font-bold text-[#0038FF]" onClick={() => navigate(`${pathname}?reto=${it.taskId}`)}>Ver o cambiar fecha</button>}
                    {it.kind === 'reevaluacion' && <button type="button" className="cursor-pointer font-bold text-[#0038FF]" onClick={() => navigate('/app/diagnostico')}>Ir al diagnóstico</button>}
                  </div>
                </li>
              ))}
            </ul>
          )}
          <form
            className="space-y-2 border-t border-slate-100 pt-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!toSchedule) return;
              if (selected < today) { setNotice('Elige una fecha de hoy en adelante.'); return; }
              changeTask(toSchedule, 'programada', { scheduledFor: selected });
              setNotice('Reto programado para el día seleccionado.');
              setToSchedule('');
            }}
          >
            <label className="block"><span className={LABEL}>Programar un reto en este día</span>
              <select className={cx(INPUT, 'mt-1')} value={toSchedule} onChange={(e) => setToSchedule(e.target.value)}>
                <option value="">Elige un reto sugerido o pendiente</option>
                {schedulable.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </label>
            <button type="submit" className={BTN_PRIMARY} disabled={!toSchedule}>Programar</button>
            {notice && <p role="status" className="text-xs font-semibold text-[#0038FF]">{notice}</p>}
          </form>
        </Card>
      </div>
      <TaskDialog taskId={opened} onClose={() => navigate(pathname, { replace: true })} />
    </>
  );
}
