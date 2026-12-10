import { useState } from 'react';
import { ArrowRight, BrainCircuit, CheckCircle2, Info, LineChart, Plus, Route, Trash2, UserRound } from 'lucide-react';
import { COURSES, DIAGNOSTIC_QUESTIONS, getCourse } from '../../data/aicroomData';
import { COURSE_CONTENT, getCourseContent, getTask } from '../../data/trainingContent';
import { useDemo } from '../../context/DemoContext';
import { Link } from '../../routes/router';
import { RadarChart } from '../../components/RadarChart';
import { CompareBars, SimpleBars } from '../../components/charts/Charts';
import {
  Badge,
  BTN_PRIMARY,
  BTN_SECONDARY,
  Card,
  cx,
  DemoNotice,
  EmptyState,
  formatDate,
  INPUT,
  LABEL,
  PageHeader,
  ProgressBar,
  SectionTitle,
  StatTile,
} from '../../components/common/ui';
import { getRoleConfig, isComplete, scoreDiagnostic, STATUS_LABELS, type CompetencyStatus, type DiagnosticAnswers } from '../../services/diagnosticService';
import { completedLessons, courseProgress, moduleProgress, resumeLesson } from '../../services/learningService';
import { diagnosis, isExecuted } from '../../services/progressService';
import { ORIGIN_LABELS, recommendations } from '../../services/recommendationService';
import { TASK_STATUS } from '../../services/practicalTaskService';
import type { CompetencyKey, DiagnosticSource } from '../../types/domain';

const STATUS_TONE: Record<CompetencyStatus, 'amber' | 'cobalt' | 'emerald'> = { priority: 'amber', develop: 'cobalt', consolidated: 'emerald' };
const SOURCE_LABEL: Record<DiagnosticSource, string> = {
  'simulador-comercial': 'Simulador comercial',
  plataforma: 'Plataforma',
  'datos-demo': 'Datos de demostración',
};

const DISCLAIMER =
  'Herramienta demostrativa de 6 escenarios conductuales. No es una prueba psicométrica validada ni una medición definitiva del desempeño profesional.';

/* ------------------------------------- Diagnóstico ------------------------------------- */

export function DiagnosticPage() {
  const { state, leader, recordDiagnostic } = useDemo();
  const { history, initial, current } = diagnosis(state, leader.id);
  const [answers, setAnswers] = useState<DiagnosticAnswers>({});
  const [submitted, setSubmitted] = useState(false);
  const complete = isComplete(answers);
  const role = getRoleConfig(leader.role);

  if (submitted && current) {
    return (
      <>
        <PageHeader eyebrow="Diagnóstico registrado" icon={CheckCircle2} title={`Preparación global: ${current.overallScore}%`} description={current.readinessLabel}
          actions={<><Link to="/app/progreso" className={BTN_SECONDARY}>Comparar resultados</Link><Link to="/app/sendero" className={BTN_PRIMARY}>Ver Tu sendero actualizado</Link></>} />
        <div className="grid gap-4 lg:grid-cols-2">
          <Card><RadarChart metrics={current.radarMetrics} /></Card>
          <Card><CompareBars title="Puntaje por competencia frente a la meta" rows={current.items.map((i) => ({ label: i.course.name, current: i.score, target: i.target }))} /></Card>
        </div>
        <button type="button" className={cx(BTN_SECONDARY, 'mt-4')} onClick={() => { setSubmitted(false); setAnswers({}); }}>Volver a evaluar</button>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={initial ? 'Reevaluación' : 'Diagnóstico inicial'}
        icon={BrainCircuit}
        title="Diagnóstico de habilidades de liderazgo"
        description={`Responde los 6 escenarios pensando en tu conducta habitual. Se compara contra la meta del cargo ${leader.role} (${role.teamRange}).`}
      />
      <DemoNotice>{DISCLAIMER} El puntaje de una competencia solo cambia con una reevaluación, nunca por completar contenido.</DemoNotice>
      {history.length > 0 && (
        <p className="mt-3 text-xs text-slate-600">
          Último diagnóstico: {formatDate(history.at(-1)!.createdAt)} · {history.length} registro(s). Al enviar se guarda como {initial ? 'reevaluación' : 'diagnóstico inicial'}.
        </p>
      )}
      <form
        className="mt-5 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!complete) return;
          recordDiagnostic(answers);
          setSubmitted(true);
          window.scrollTo({ top: 0 });
        }}
      >
        {DIAGNOSTIC_QUESTIONS.map((q, idx) => (
          <fieldset key={q.id} className="rounded-3xl border border-slate-200 bg-white p-5">
            <legend className="sr-only">{q.competencyLabel}</legend>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0038FF]">0{idx + 1} · {q.competencyLabel}</p>
            <p className="mt-2 text-sm font-bold text-[#0F172A]">{q.scenario}</p>
            <div className="mt-3 grid gap-2">
              {q.options.map((o) => (
                <label key={o.id} className={cx('flex cursor-pointer items-start gap-3 rounded-2xl border p-3', answers[q.id] === o.id ? 'border-[#0038FF] bg-[#EFF6FF]/60' : 'border-slate-200 bg-[#F8FAFC]')}>
                  <input type="radio" name={q.id} className="mt-1 h-4 w-4 accent-[#0038FF]" checked={answers[q.id] === o.id} onChange={() => setAnswers({ ...answers, [q.id]: o.id })} />
                  <span className="text-xs sm:text-sm"><strong className="block text-[#0F172A]">{o.label}</strong><span className="text-slate-500">{o.description}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className={BTN_PRIMARY} disabled={!complete}>Registrar {initial ? 'reevaluación' : 'diagnóstico'}</button>
          <span className="text-xs text-slate-500">{Object.keys(answers).length}/{DIAGNOSTIC_QUESTIONS.length} respondidas</span>
        </div>
      </form>
    </>
  );
}

/* ------------------------------------- Tu sendero ------------------------------------- */

export function PathPage() {
  const { state, leader, assign, unassign } = useDemo();
  const [extra, setExtra] = useState('');
  const path = recommendations(state, leader.id);
  const { current } = diagnosis(state, leader.id);
  const done = completedLessons(state.lessonProgress, leader.id);
  const available = COURSES.filter((c) => !path.some((p) => p.courseId === c.id));

  return (
    <>
      <PageHeader
        eyebrow="Tu sendero"
        icon={Route}
        title="Tu ruta personalizada de aprendizaje"
        description="Generada a partir de tu diagnóstico más reciente (hasta 4 competencias), más las capacitaciones asignadas por Recursos Humanos y las que elijas voluntariamente."
      />
      {!current && (
        <div className="mb-4"><EmptyState icon={BrainCircuit} title="Aún no tienes diagnóstico" description="Realiza el diagnóstico para que AICROOM priorice tus capacitaciones." action={{ label: 'Hacer diagnóstico', to: '/app/diagnostico' }} /></div>
      )}
      <ol className="space-y-4">
        {path.map(({ courseId, origins }, idx) => {
          const course = getCourseContent(courseId)!;
          const meta = getCourse(courseId);
          const result = current?.items.find((i) => i.competency === courseId);
          const progress = courseProgress(course, done);
          const pendingModules = course.modules.filter((m) => moduleProgress(m, done).percent < 100);
          const next = resumeLesson(course, done, state.lastVisited[leader.id]?.lessonId);
          const mainTask = getTask(course.mainTaskId)!;
          const execution = state.taskExecutions.find((e) => e.leaderId === leader.id && e.taskId === mainTask.id);
          const voluntary = state.assignments.find((a) => a.leaderId === leader.id && a.courseId === courseId && a.origin === 'voluntaria');
          const rh = state.assignments.find((a) => a.leaderId === leader.id && a.courseId === courseId && a.origin === 'rh');
          return (
            <li key={courseId}>
              <Card>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0038FF] text-sm font-extrabold text-white">{idx + 1}</span>
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-extrabold">{meta.name}</h2>
                      {origins.map((o) => <Badge key={o} tone={o === 'diagnostico' ? 'brand' : o === 'rh' ? 'ink' : 'teal'}>{ORIGIN_LABELS[o]}</Badge>)}
                      {result && <Badge tone={STATUS_TONE[result.status]}>{STATUS_LABELS[result.status]}</Badge>}
                      <Badge tone={progress.percent === 100 ? 'emerald' : progress.percent ? 'cobalt' : 'slate'}>{progress.percent === 100 ? 'Completada' : progress.percent ? 'En progreso' : 'Sin iniciar'}</Badge>
                    </div>
                    {result && (
                      <p className="text-xs text-slate-600">
                        Puntaje actual <strong>{result.score}%</strong> · meta del cargo <strong>{result.target}%</strong> · brecha <strong>{result.gap >= 0 ? `+${result.gap}` : result.gap} pts</strong>
                      </p>
                    )}
                    <p className="text-sm text-slate-700"><strong>Por qué se recomienda:</strong> {origins.includes('diagnostico') ? meta.gapSolved : rh ? `Asignada por Recursos Humanos${rh.dueDate ? ` con fecha objetivo ${formatDate(rh.dueDate)}` : ''}.` : 'La elegiste para reforzar esta habilidad.'}</p>
                    <ProgressBar label={`${progress.count} de ${progress.total} temas revisados`} value={progress.percent} />
                    <div className="grid gap-3 text-xs sm:grid-cols-2">
                      <div>
                        <p className={LABEL}>Módulos pendientes</p>
                        {pendingModules.length === 0 ? <p className="mt-1">Todos completados.</p> : (
                          <ul className="mt-1 list-disc space-y-0.5 pl-4">{pendingModules.map((m) => <li key={m.id}>{m.order}. {m.title}</li>)}</ul>
                        )}
                      </div>
                      <div>
                        <p className={LABEL}>Reto principal</p>
                        <Link to={`/app/retos?reto=${mainTask.id}`} className="mt-1 inline-block font-bold text-[#0038FF] hover:underline">{mainTask.name}</Link>
                        <p className="text-slate-500">{execution ? TASK_STATUS[execution.status] : 'Sin iniciar'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col gap-2">
                    <Link to={`/app/capacitaciones/${courseId}/${next.module.id}?tema=${next.lesson.id}`} className={BTN_PRIMARY}>
                      {progress.percent ? 'Continuar' : 'Comenzar'} <ArrowRight className="h-4 w-4" />
                    </Link>
                    {voluntary && !origins.includes('diagnostico') && !rh && (
                      <button type="button" className={BTN_SECONDARY} onClick={() => unassign(voluntary.id)}><Trash2 className="h-4 w-4" />Quitar de mi ruta</button>
                    )}
                  </div>
                </div>
              </Card>
            </li>
          );
        })}
      </ol>
      {available.length > 0 && (
        <Card className="mt-6">
          <form className="flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); if (extra) { assign([leader.id], extra as CompetencyKey, 'voluntaria'); setExtra(''); } }}>
            <label className="block min-w-64 flex-1"><span className={LABEL}>Agregar una capacitación voluntaria</span>
              <select className={cx(INPUT, 'mt-1')} value={extra} onChange={(e) => setExtra(e.target.value)}>
                <option value="">Elige una capacitación</option>
                {available.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <button type="submit" className={BTN_SECONDARY} disabled={!extra}><Plus className="h-4 w-4" />Agregar a Tu sendero</button>
          </form>
        </Card>
      )}
    </>
  );
}

/* ------------------------------------- Progreso ------------------------------------- */

function weeksBack(n: number) {
  const now = new Date();
  return Array.from({ length: n }, (_, i) => {
    const end = new Date(now);
    end.setDate(now.getDate() - 7 * (n - 1 - i));
    const start = new Date(end);
    start.setDate(end.getDate() - 6);
    return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10), label: `Semana del ${start.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}` };
  });
}

export function ProgressPage() {
  const { state, leader } = useDemo();
  const { history, baseline, current } = diagnosis(state, leader.id);
  const done = completedLessons(state.lessonProgress, leader.id);
  const totalLessons = COURSE_CONTENT.reduce((n, c) => n + courseProgress(c, done).total, 0);
  const modulesDone = COURSE_CONTENT.flatMap((c) => c.modules).filter((m) => moduleProgress(m, done).percent === 100).length;
  const coursesDone = COURSE_CONTENT.filter((c) => courseProgress(c, done).percent === 100).length;
  const mine = state.taskExecutions.filter((e) => e.leaderId === leader.id);
  const committed = mine.filter((e) => e.status !== 'pendiente');
  const executed = mine.filter((e) => isExecuted(e.status));
  const compliance = committed.length ? Math.round((executed.length / committed.length) * 100) : 0;
  const weeks = weeksBack(6).map((w) => ({
    label: w.label,
    value: state.lessonProgress.filter((p) => p.leaderId === leader.id && p.completedAt.slice(0, 10) >= w.start && p.completedAt.slice(0, 10) <= w.end).length,
  }));
  const hasReeval = history.some((h) => h.kind === 'reevaluacion');

  return (
    <>
      <PageHeader eyebrow="Evolución" icon={LineChart} title="Mi progreso" description="Tres dimensiones separadas: lo que aprendes, lo que aplicas y cómo evolucionan tus competencias en reevaluaciones." />
      <h2 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-[#0038FF]">1 · Aprendizaje</h2>
      <div className="grid gap-3 sm:grid-cols-4">
        <StatTile label="Temas revisados" value={`${done.size}/${totalLessons}`} />
        <StatTile label="Módulos completados" value={`${modulesDone}/24`} />
        <StatTile label="Capacitaciones completadas" value={`${coursesDone}/6`} />
        <StatTile label="Progreso educativo" value={`${Math.round((done.size / totalLessons) * 100)}%`} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card><SectionTitle>Avance por capacitación</SectionTitle>
          <SimpleBars title="Avance por capacitación" max={100} rows={COURSE_CONTENT.map((c) => ({ label: getCourse(c.id).name, value: courseProgress(c, done).percent }))} />
        </Card>
        <Card><SectionTitle>Temas revisados por semana</SectionTitle>
          <SimpleBars title="Temas revisados por semana" unit="" rows={weeks} />
        </Card>
      </div>

      <h2 className="mb-3 mt-8 text-sm font-extrabold uppercase tracking-wider text-[#0038FF]">2 · Aplicación práctica</h2>
      <div className="grid gap-3 sm:grid-cols-4">
        <StatTile label="Retos programados" value={mine.filter((e) => e.status === 'programada').length} />
        <StatTile label="Retos ejecutados" value={executed.length} />
        <StatTile label="Cumplimiento de compromisos" value={`${compliance}%`} hint="Ejecutados / comprometidos" />
        <StatTile label="Resultados registrados" value={mine.filter((e) => e.record).length} />
      </div>

      <h2 className="mb-3 mt-8 text-sm font-extrabold uppercase tracking-wider text-[#0038FF]">3 · Desarrollo de competencias</h2>
      <DemoNotice>{DISCLAIMER} Los cambios de puntaje provienen exclusivamente de reevaluaciones registradas.</DemoNotice>
      {!current ? (
        <div className="mt-4"><EmptyState icon={BrainCircuit} title="Sin diagnóstico" description="Realiza tu diagnóstico inicial para medir tu punto de partida." action={{ label: 'Hacer diagnóstico', to: '/app/diagnostico' }} /></div>
      ) : (
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card>
            <SectionTitle action={<Link className={BTN_SECONDARY} to="/app/diagnostico">{hasReeval ? 'Nueva reevaluación' : 'Hacer reevaluación'}</Link>}>
              {hasReeval ? 'Inicial vs. actual vs. meta' : 'Punto de partida vs. meta'}
            </SectionTitle>
            <CompareBars
              title="Comparación de competencias"
              rows={current.items.map((item) => ({
                label: item.course.name,
                initial: hasReeval ? baseline?.items.find((b) => b.competency === item.competency)?.score : undefined,
                current: item.score,
                target: item.target,
              }))}
            />
            {!hasReeval && <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-500"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />Realiza una reevaluación para comparar contra tu punto de partida.</p>}
          </Card>
          <Card>
            <SectionTitle>Variación y brechas</SectionTitle>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead><tr className="text-slate-500">{['Competencia', 'Inicial', 'Actual', 'Meta', 'Variación', 'Brecha inicial', 'Brecha actual', 'Estado'].map((h) => <th key={h} className="border-b border-slate-200 px-2 py-1.5" scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {current.items.map((item) => {
                    const b = baseline?.items.find((x) => x.competency === item.competency);
                    return (
                      <tr key={item.competency}>
                        <td className="border-b border-slate-100 px-2 py-1.5 font-semibold">{item.course.name}</td>
                        <td className="border-b border-slate-100 px-2 py-1.5">{b?.score ?? '—'}</td>
                        <td className="border-b border-slate-100 px-2 py-1.5">{item.score}</td>
                        <td className="border-b border-slate-100 px-2 py-1.5">{item.target}</td>
                        <td className="border-b border-slate-100 px-2 py-1.5">{b ? `${item.score - b.score >= 0 ? '+' : ''}${item.score - b.score}` : '—'}</td>
                        <td className="border-b border-slate-100 px-2 py-1.5">{b?.gap ?? '—'}</td>
                        <td className="border-b border-slate-100 px-2 py-1.5">{item.gap}</td>
                        <td className="border-b border-slate-100 px-2 py-1.5"><Badge tone={STATUS_TONE[item.status]}>{STATUS_LABELS[item.status]}</Badge></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">Historial de diagnósticos</p>
            <ul className="mt-2 space-y-1 text-xs">
              {history.map((h) => (
                <li key={h.id}>{formatDate(h.createdAt)} · {h.kind === 'inicial' ? 'Inicial' : 'Reevaluación'} · {scoreDiagnostic(h.answers, h.role).overallScore}% · origen: {SOURCE_LABEL[h.source]}</li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </>
  );
}

/* ------------------------------------- Perfil ------------------------------------- */

export function ProfilePage() {
  const { state, leader } = useDemo();
  const { history, current } = diagnosis(state, leader.id);
  const role = getRoleConfig(leader.role);
  const assignments = state.assignments.filter((a) => a.leaderId === leader.id);
  return (
    <>
      <PageHeader eyebrow="Perfil del líder" icon={UserRound} title={leader.name} description={`${leader.role} · ${leader.department} · equipo de ${leader.teamSize} personas · ${state.company.name}`}
        actions={<Link to="/acceso" className={BTN_SECONDARY}>Cambiar perfil demo</Link>} />
      <DemoNotice>Persona ficticia creada para la demostración. El cargo evaluado define la meta de cada competencia.</DemoNotice>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle>Meta del cargo · {role.id}</SectionTitle>
          <p className="mb-3 text-xs text-slate-600">{role.subtitle} ({role.teamRange}).</p>
          <SimpleBars title="Meta por competencia" max={100} rows={COURSES.map((c) => ({ label: c.name, value: role.benchmark[c.id] }))} />
        </Card>
        <Card>
          <SectionTitle>Resumen</SectionTitle>
          <ul className="space-y-1.5 text-sm">
            <li>En el programa desde: <strong>{formatDate(leader.joinedProgramAt)}</strong></li>
            <li>Diagnósticos registrados: <strong>{history.length}</strong></li>
            <li>Preparación actual: <strong>{current ? `${current.overallScore}%` : 'Sin diagnóstico'}</strong></li>
            <li>Capacitaciones asignadas o elegidas: <strong>{assignments.length}</strong></li>
          </ul>
          <ul className="mt-3 space-y-1 text-xs">
            {assignments.map((a) => <li key={a.id}>{getCourse(a.courseId).name} · {ORIGIN_LABELS[a.origin]} · {formatDate(a.assignedAt)}</li>)}
          </ul>
        </Card>
      </div>
    </>
  );
}
