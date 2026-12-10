import { useMemo, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  FileBarChart,
  GraduationCap,
  LayoutDashboard,
  Printer,
  Search,
  Target,
  TrendingUp,
  UserCheck,
  UsersRound,
} from 'lucide-react';
import { COMPETENCY_KEYS, COMPETENCY_RADAR_LABELS, COURSES, getCourse, LEADER_ROLES } from '../../data/aicroomData';
import { getTask } from '../../data/trainingContent';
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
  todayISO,
} from '../../components/common/ui';
import { NotFoundPage } from '../NotFoundPage';
import { STATUS_LABELS, type CompetencyStatus } from '../../services/diagnosticService';
import { diagnosticHistory } from '../../services/progressService';
import { ORIGIN_LABELS, recommendations } from '../../services/recommendationService';
import { TASK_STATUS } from '../../services/practicalTaskService';
import { scoreDiagnostic } from '../../services/diagnosticService';
import {
  competencyRanking,
  courseStats,
  EMPTY_FILTERS,
  filteredSummaries,
  groupEvolution,
  overview,
  summarizeLeader,
  type HrFilters,
  type LeaderSummary,
  type Period,
} from '../../services/hrService';
import { downloadFile, toCsv } from '../../services/downloadService';
import type { CompetencyKey, DemoState } from '../../types/domain';

const CELL: Record<CompetencyStatus, string> = {
  priority: 'bg-amber-100 text-amber-900',
  develop: 'bg-[#EFF6FF] text-[#1D4ED8]',
  consolidated: 'bg-emerald-50 text-emerald-800',
};
const CELL_ICON: Record<CompetencyStatus, string> = { priority: '▲', develop: '●', consolidated: '✓' };
const PERIODS: { id: Period; label: string }[] = [
  { id: 'todo', label: 'Todo el programa' },
  { id: '90', label: 'Últimos 90 días' },
  { id: '30', label: 'Últimos 30 días' },
];

const DEMO_LABEL = 'Datos ficticios de demostración. No se atribuyen a la capacitación cambios de rotación o productividad que no hayan sido medidos.';

function departments(state: DemoState) {
  return [...new Set(state.leaders.map((l) => l.department))];
}

function FiltersBar({ filters, onChange, state }: { filters: HrFilters; onChange: (f: HrFilters) => void; state: DemoState }) {
  const set = <K extends keyof HrFilters>(key: K, value: HrFilters[K]) => onChange({ ...filters, [key]: value });
  const active = JSON.stringify(filters) !== JSON.stringify(EMPTY_FILTERS);
  return (
    <div className="mb-5 grid gap-2 rounded-2xl border border-slate-200 bg-white p-3 sm:grid-cols-3 xl:grid-cols-7" role="group" aria-label="Filtros">
      <label><span className="sr-only">Líder</span>
        <select className={INPUT} value={filters.leaderId} onChange={(e) => set('leaderId', e.target.value)}>
          <option value="">Todos los líderes</option>
          {state.leaders.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
      </label>
      <label><span className="sr-only">Cargo</span>
        <select className={INPUT} value={filters.role} onChange={(e) => set('role', e.target.value as HrFilters['role'])}>
          <option value="">Todos los cargos</option>
          {LEADER_ROLES.map((r) => <option key={r.id} value={r.id}>{r.id}</option>)}
        </select>
      </label>
      <label><span className="sr-only">Departamento</span>
        <select className={INPUT} value={filters.department} onChange={(e) => set('department', e.target.value)}>
          <option value="">Todos los departamentos</option>
          {departments(state).map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>
      <label><span className="sr-only">Competencia</span>
        <select className={INPUT} value={filters.competency} onChange={(e) => set('competency', e.target.value as HrFilters['competency'])}>
          <option value="">Todas las competencias</option>
          {COURSES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label><span className="sr-only">Estado de competencia</span>
        <select className={INPUT} value={filters.status} onChange={(e) => set('status', e.target.value as HrFilters['status'])}>
          <option value="">Todos los estados</option>
          {(Object.keys(STATUS_LABELS) as CompetencyStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
        </select>
      </label>
      <label><span className="sr-only">Periodo</span>
        <select className={INPUT} value={filters.period} onChange={(e) => set('period', e.target.value as Period)}>
          {PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </label>
      <button type="button" className={BTN_SECONDARY} disabled={!active} onClick={() => onChange(EMPTY_FILTERS)}>Limpiar filtros</button>
    </div>
  );
}

function Heatmap({ summaries, competency }: { summaries: LeaderSummary[]; competency: CompetencyKey | '' }) {
  const keys = competency ? [competency] : COMPETENCY_KEYS;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-separate border-spacing-0.5 text-xs">
        <caption className="sr-only">Mapa de calor: puntaje por líder y competencia en el diagnóstico más reciente del periodo</caption>
        <thead>
          <tr>
            <th scope="col" className="px-2 py-1.5 text-left font-bold text-slate-500">Líder</th>
            {keys.map((k) => <th key={k} scope="col" className="px-2 py-1.5 font-bold text-slate-500">{COMPETENCY_RADAR_LABELS[k]}</th>)}
          </tr>
        </thead>
        <tbody>
          {summaries.map((s) => (
            <tr key={s.leader.id}>
              <th scope="row" className="px-2 py-1.5 text-left font-semibold">
                <Link to={`/rh/lideres/${s.leader.id}`} className="hover:text-[#0038FF] hover:underline">{s.leader.name}</Link>
                <span className="block text-[10px] font-normal text-slate-500">{s.leader.role}</span>
              </th>
              {keys.map((k) => {
                const item = s.current?.items.find((i) => i.competency === k);
                if (!item) return <td key={k} className="rounded-md bg-slate-50 px-2 py-2 text-center text-slate-400">Sin dato</td>;
                return (
                  <td key={k} className={cx('rounded-md px-2 py-2 text-center font-bold', CELL[item.status])} title={`${item.course.name}: ${item.score}% · meta ${item.target}% · brecha ${item.gap} · ${STATUS_LABELS[item.status]}`}>
                    <span aria-hidden="true">{CELL_ICON[item.status]} </span>{item.score}
                    <span className="block text-[10px] font-semibold opacity-80">{item.gap >= 0 ? `+${item.gap}` : item.gap}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-600">
        {(Object.keys(CELL) as CompetencyStatus[]).map((s) => <span key={s} className={cx('rounded px-1.5 py-0.5 font-semibold', CELL[s])}>{CELL_ICON[s]} {STATUS_LABELS[s]}</span>)}
        <span>Número = puntaje; segunda línea = brecha frente a la meta del cargo.</span>
      </p>
    </div>
  );
}

/* ------------------------------------- Panel general ------------------------------------- */

export function HrDashboard() {
  const { state } = useDemo();
  const [filters, setFilters] = useState<HrFilters>(EMPTY_FILTERS);
  const today = todayISO();
  const summaries = useMemo(() => filteredSummaries(state, filters, today), [state, filters, today]);
  const o = overview(summaries);
  const ranking = competencyRanking(summaries, filters.competency);
  const evolution = groupEvolution(summaries).filter((e) => !filters.competency || e.competency === filters.competency);

  return (
    <>
      <PageHeader eyebrow="Recursos Humanos" icon={LayoutDashboard} title="Crecimiento del talento" description="Líderes estratégicos como apuesta del crecimiento empresarial: visualiza brechas, formación y aplicación práctica." actions={<Link to="/rh/reportes" className={BTN_PRIMARY}><FileBarChart className="h-4 w-4" />Reportes</Link>} />
      <DemoNotice>{DEMO_LABEL}</DemoNotice>
      <div className="mt-4"><FiltersBar filters={filters} onChange={setFilters} state={state} /></div>
      {summaries.length === 0 ? <EmptyState icon={UsersRound} title="Sin resultados" description="Ningún líder coincide con los filtros seleccionados." /> : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatTile icon={UsersRound} label="Líderes" value={o.total} hint={`${o.evaluated} evaluados en el periodo`} />
            <StatTile icon={GraduationCap} label="En capacitación" value={o.inTraining} hint={`Avance educativo promedio ${o.avgLearning}%`} />
            <StatTile icon={BookOpen} label="Capacitaciones en ruta" value={o.assigned} hint={`${o.completed} completadas`} />
            <StatTile icon={Target} label="Retos ejecutados" value={o.executed} hint={`Cumplimiento ${o.compliance}%`} />
          </div>
          <div className="mt-4 grid gap-4 xl:grid-cols-12">
            <Card className="xl:col-span-8">
              <SectionTitle>Mapa de calor de competencias</SectionTitle>
              <Heatmap summaries={summaries} competency={filters.competency} />
            </Card>
            <Card className="xl:col-span-4">
              <SectionTitle>Ranking de necesidades</SectionTitle>
              <ol className="space-y-3">
                {ranking.map((r, i) => (
                  <li key={r.competency} className="text-xs">
                    <div className="flex items-center justify-between gap-2"><span className="font-bold">{i + 1}. {r.name}</span><Badge tone={r.avgGap <= -10 ? 'amber' : r.avgGap < 0 ? 'cobalt' : 'emerald'}>{r.avgGap >= 0 ? `+${r.avgGap}` : r.avgGap} pts</Badge></div>
                    <p className="mt-0.5 text-slate-500">Promedio {r.avgScore}% · meta {r.avgTarget}% · {r.leadersNeeding} de {r.evaluated} líderes requieren fortalecimiento</p>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Card>
              <SectionTitle>Progreso educativo por líder</SectionTitle>
              <SimpleBars title="Progreso educativo por líder" max={100} rows={summaries.map((s) => ({ label: s.leader.name, value: s.learningPercent }))} />
            </Card>
            <Card>
              <SectionTitle>Cumplimiento de retos por líder</SectionTitle>
              <SimpleBars title="Retos ejecutados por líder" unit="" tone="teal" rows={summaries.map((s) => ({ label: s.leader.name, value: s.tasksExecuted, hint: `${s.tasksCommitted} comprometidos` }))} />
            </Card>
            <Card className="lg:col-span-2">
              <SectionTitle>Diagnóstico inicial vs. reevaluación (promedio grupal)</SectionTitle>
              {evolution[0]?.leaders ? (
                <>
                  <p className="mb-3 text-xs text-slate-500">Promedio de {evolution[0].leaders} líder(es) con reevaluación en el periodo.</p>
                  <CompareBars title="Evolución grupal por competencia" rows={evolution.map((e) => ({ label: e.name, initial: e.initial, current: e.current, target: e.target }))} />
                </>
              ) : <p className="text-xs text-slate-500">Ningún líder filtrado tiene reevaluación en el periodo.</p>}
            </Card>
          </div>
        </>
      )}
    </>
  );
}

/* ------------------------------------- Líderes ------------------------------------- */

export function HrLeadersPage() {
  const { state } = useDemo();
  const [query, setQuery] = useState('');
  const today = todayISO();
  const q = query.trim().toLocaleLowerCase('es');
  const list = state.leaders
    .filter((l) => !q || `${l.name} ${l.role} ${l.department}`.toLocaleLowerCase('es').includes(q))
    .map((l) => summarizeLeader(state, l, 'todo', today));
  return (
    <>
      <PageHeader eyebrow="Gestión de líderes" icon={UsersRound} title="Líderes del programa" description="Consulta el diagnóstico, la ruta y la aplicación práctica de cada líder." />
      <DemoNotice>Personas ficticias de demostración.</DemoNotice>
      <label className="relative mt-4 block max-w-md"><span className="sr-only">Buscar líder</span>
        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
        <input className={cx(INPUT, 'pl-9')} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por nombre, cargo o departamento" />
      </label>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {list.map((s) => (
          <Link key={s.leader.id} to={`/rh/lideres/${s.leader.id}`} className="block rounded-3xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0038FF]/40">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0038FF] text-xs font-extrabold text-white">{s.leader.initials}</span>
              <span><span className="block text-sm font-extrabold">{s.leader.name}</span><span className="block text-xs text-slate-500">{s.leader.role} · {s.leader.department}</span></span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.current ? <Badge tone={s.current.priorityItems.length ? 'amber' : 'emerald'}>{s.current.overallScore}% · {s.current.priorityItems.length} brechas críticas</Badge> : <Badge tone="slate">Sin diagnóstico</Badge>}
              {s.supportRequests > 0 && <Badge tone="rose" icon={AlertTriangle}>Pidió apoyo</Badge>}
            </div>
            <div className="mt-3"><ProgressBar label="Progreso educativo" value={s.learningPercent} /></div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <EmptyState icon={UsersRound} title="Sin resultados" description="Ningún líder coincide con la búsqueda." />}
    </>
  );
}

export function HrLeaderDetail({ id }: { id: string }) {
  const { state, assign, unassign } = useDemo();
  const leader = state.leaders.find((l) => l.id === id);
  const [courseId, setCourseId] = useState('');
  const [due, setDue] = useState('');
  const [notice, setNotice] = useState('');
  if (!leader) return <NotFoundPage />;
  const s = summarizeLeader(state, leader, 'todo', todayISO());
  const history = diagnosticHistory(state, leader.id);
  const path = recommendations(state, leader.id);
  const rhAssignments = state.assignments.filter((a) => a.leaderId === leader.id && a.origin === 'rh');
  const tasks = state.taskExecutions.filter((e) => e.leaderId === leader.id);

  return (
    <>
      <PageHeader eyebrow="Perfil y seguimiento" icon={UserCheck} title={leader.name} description={`${leader.role} · ${leader.department} · equipo de ${leader.teamSize} · en el programa desde ${formatDate(leader.joinedProgramAt)}`} actions={<Link to="/rh/lideres" className={BTN_SECONDARY}>Todos los líderes</Link>} />
      <DemoNotice>Persona ficticia de demostración.</DemoNotice>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <StatTile label="Diagnóstico reciente" value={s.current ? `${s.current.overallScore}%` : '—'} hint={s.baseline && s.hasReevaluation ? `Inicial ${s.baseline.overallScore}%` : 'Sin reevaluación'} />
        <StatTile label="Progreso educativo" value={`${s.learningPercent}%`} hint={`${s.lessonsDone} temas`} />
        <StatTile label="Capacitaciones en ruta" value={path.length} hint={`${s.coursesCompleted} completadas`} />
        <StatTile label="Retos ejecutados" value={s.tasksExecuted} hint={`${s.tasksCommitted} comprometidos`} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle>Radar de competencias</SectionTitle>
          {s.current ? <RadarChart metrics={s.current.radarMetrics} /> : <p className="text-xs text-slate-500">Sin diagnóstico.</p>}
        </Card>
        <Card>
          <SectionTitle>Brechas: inicial vs. reciente</SectionTitle>
          {s.current ? <CompareBars title="Competencias del líder" rows={s.current.items.map((i) => ({ label: i.course.name, initial: s.hasReevaluation ? s.baseline?.items.find((b) => b.competency === i.competency)?.score : undefined, current: i.score, target: i.target }))} /> : <p className="text-xs text-slate-500">Sin diagnóstico.</p>}
        </Card>
        <Card>
          <SectionTitle>Ruta de aprendizaje</SectionTitle>
          <ul className="space-y-2 text-xs">
            {path.map((p) => (
              <li key={p.courseId} className="flex flex-wrap items-center gap-2">
                <strong>{getCourse(p.courseId).name}</strong>
                {p.origins.map((o) => <Badge key={o} tone={o === 'rh' ? 'ink' : o === 'diagnostico' ? 'brand' : 'teal'}>{ORIGIN_LABELS[o]}</Badge>)}
              </li>
            ))}
          </ul>
          <form className="mt-4 space-y-2 border-t border-slate-100 pt-4" onSubmit={(e) => {
            e.preventDefault();
            if (!courseId) return;
            assign([leader.id], courseId as CompetencyKey, 'rh', due || undefined);
            setNotice(`Asignada: ${getCourse(courseId as CompetencyKey).name}. El líder la verá en Tu sendero y recibirá un aviso interno.`);
            setCourseId(''); setDue('');
          }}>
            <p className={LABEL}>Asignar capacitación</p>
            <div className="flex flex-wrap gap-2">
              <select className={cx(INPUT, 'min-w-56 flex-1')} value={courseId} onChange={(e) => setCourseId(e.target.value)} aria-label="Capacitación a asignar">
                <option value="">Elige una capacitación</option>
                {COURSES.filter((c) => !rhAssignments.some((a) => a.courseId === c.id)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <input type="date" className={cx(INPUT, 'w-auto')} min={todayISO()} value={due} onChange={(e) => setDue(e.target.value)} aria-label="Fecha objetivo (opcional)" />
              <button type="submit" className={BTN_PRIMARY} disabled={!courseId}>Asignar</button>
            </div>
            {notice && <p role="status" className="text-xs font-semibold text-emerald-700">{notice}</p>}
          </form>
          {rhAssignments.length > 0 && (
            <ul className="mt-3 space-y-1 text-xs">
              {rhAssignments.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-2">
                  <span>{getCourse(a.courseId).name} · {formatDate(a.assignedAt)}{a.dueDate ? ` · objetivo ${formatDate(a.dueDate)}` : ''}</span>
                  <button type="button" className="cursor-pointer font-bold text-rose-700" onClick={() => unassign(a.id)}>Quitar</button>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <SectionTitle>Retos prácticos y resultados</SectionTitle>
          {tasks.length === 0 ? <p className="text-xs text-slate-500">Aún no ha registrado retos.</p> : (
            <ul className="space-y-3 text-xs">
              {tasks.map((t) => (
                <li key={t.id} className="rounded-xl border border-slate-200 p-3">
                  <p className="font-bold">{getTask(t.taskId)?.name}</p>
                  <p className="text-slate-500">{TASK_STATUS[t.status]}{t.scheduledFor ? ` · ${formatDate(t.scheduledFor)}` : ''}</p>
                  {t.record && <p className="mt-1">Resultado: {t.record.result}</p>}
                  {t.record?.needsSupport && <Badge tone="rose" icon={AlertTriangle}>Solicitó apoyo</Badge>}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">Historial de diagnósticos</p>
          <ul className="mt-2 space-y-1 text-xs">
            {history.map((h) => <li key={h.id}>{formatDate(h.createdAt)} · {h.kind === 'inicial' ? 'Inicial' : 'Reevaluación'} · {scoreDiagnostic(h.answers, h.role).overallScore}%</li>)}
          </ul>
        </Card>
      </div>
    </>
  );
}

/* ------------------------------------- Capacitaciones ------------------------------------- */

export function HrCoursesPage() {
  const { state, assign } = useDemo();
  const today = todayISO();
  const summaries = state.leaders.map((l) => summarizeLeader(state, l, 'todo', today));
  const stats = courseStats(state, summaries);
  const [courseId, setCourseId] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  return (
    <>
      <PageHeader eyebrow="Gestión de capacitaciones" icon={BookOpen} title="Las 6 capacitaciones de la Fábrica de Talento" description="Estado de cada capacitación y asignación a varios líderes a la vez." />
      <DemoNotice>{DEMO_LABEL}</DemoNotice>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((c) => (
          <Card key={c.courseId}>
            <p className="text-sm font-extrabold">{c.name}</p>
            <p className="mt-1 text-xs text-slate-500">{getCourse(c.courseId).duration} · {getCourse(c.courseId).code}</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <li><strong className="text-lg">{c.assigned}</strong><br />en ruta</li>
              <li><strong className="text-lg">{c.rhAssignments}</strong><br />asignadas por RH</li>
              <li><strong className="text-lg">{c.inProgress}</strong><br />en progreso</li>
              <li><strong className="text-lg">{c.completed}</strong><br />completadas</li>
            </ul>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <form className="space-y-3" onSubmit={(e) => {
          e.preventDefault();
          if (!courseId || !selected.length) return;
          assign(selected, courseId as CompetencyKey, 'rh');
          setNotice(`Asignada a ${selected.length} líder(es). Se generaron avisos internos.`);
          setSelected([]);
        }}>
          <SectionTitle>Asignación múltiple</SectionTitle>
          <select className={cx(INPUT, 'max-w-md')} value={courseId} onChange={(e) => setCourseId(e.target.value)} aria-label="Capacitación">
            <option value="">Elige una capacitación</option>
            {COURSES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <fieldset className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <legend className="sr-only">Líderes</legend>
            {state.leaders.map((l) => (
              <label key={l.id} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs">
                <input type="checkbox" className="h-4 w-4 accent-[#0038FF]" checked={selected.includes(l.id)} onChange={(e) => setSelected(e.target.checked ? [...selected, l.id] : selected.filter((x) => x !== l.id))} />
                {l.name}
              </label>
            ))}
          </fieldset>
          <button type="submit" className={BTN_PRIMARY} disabled={!courseId || !selected.length}>Asignar a {selected.length} líder(es)</button>
          {notice && <p role="status" className="text-xs font-semibold text-emerald-700">{notice}</p>}
        </form>
      </Card>
    </>
  );
}

/* ------------------------------------- Reportes ------------------------------------- */

type ReportType = 'individual' | 'formacion' | 'brechas' | 'cumplimiento' | 'actividades' | 'comparativo';
const REPORTS: { id: ReportType; label: string }[] = [
  { id: 'individual', label: 'Reporte individual del líder' },
  { id: 'formacion', label: 'Reporte general de formación' },
  { id: 'brechas', label: 'Reporte de brechas' },
  { id: 'cumplimiento', label: 'Reporte de cumplimiento' },
  { id: 'actividades', label: 'Reporte de actividades prácticas' },
  { id: 'comparativo', label: 'Comparativo de diagnósticos' },
];

interface ReportData {
  subject: string;
  indicators: [string, string][];
  chart: ReactNode;
  table: (string | number)[][];
  opportunities: string[];
  recommendations: string[];
}

function buildReport(type: ReportType, state: DemoState, summaries: LeaderSummary[], leaderId: string): ReportData {
  const o = overview(summaries);
  const ranking = competencyRanking(summaries);
  const top = ranking.filter((r) => r.avgGap < 0).slice(0, 2);
  const recs = top.map((r) => `Priorizar «${r.name}»: brecha promedio de ${r.avgGap} pts en ${r.leadersNeeding} líder(es).`);
  switch (type) {
    case 'individual': {
      const s = summaries.find((x) => x.leader.id === leaderId) ?? summaries[0];
      if (!s) return { subject: 'Sin líderes', indicators: [], chart: null, table: [], opportunities: [], recommendations: [] };
      const gaps = s.current?.items.filter((i) => i.status !== 'consolidated') ?? [];
      return {
        subject: `${s.leader.name} · ${s.leader.role} · ${s.leader.department}`,
        indicators: [['Preparación reciente', s.current ? `${s.current.overallScore}%` : '—'], ['Progreso educativo', `${s.learningPercent}%`], ['Capacitaciones completadas', String(s.coursesCompleted)], ['Retos ejecutados', `${s.tasksExecuted}/${s.tasksCommitted}`]],
        chart: s.current && <CompareBars title="Competencias" rows={s.current.items.map((i) => ({ label: i.course.name, initial: s.hasReevaluation ? s.baseline?.items.find((b) => b.competency === i.competency)?.score : undefined, current: i.score, target: i.target }))} />,
        table: [['Competencia', 'Puntaje', 'Meta', 'Brecha', 'Estado'], ...(s.current?.items.map((i) => [i.course.name, i.score, i.target, i.gap, STATUS_LABELS[i.status]]) ?? [])],
        opportunities: gaps.map((g) => `${g.course.name}: ${g.gap} pts frente a la meta.`),
        recommendations: s.current ? s.current.recommendedRoute.map((r) => `Continuar «${r.course.name}» y ejecutar su reto principal.`) : ['Realizar el diagnóstico inicial.'],
      };
    }
    case 'formacion':
      return {
        subject: `Grupo de ${summaries.length} líderes`,
        indicators: [['Líderes en capacitación', String(o.inTraining)], ['Avance educativo promedio', `${o.avgLearning}%`], ['Capacitaciones en ruta', String(o.assigned)], ['Completadas', String(o.completed)]],
        chart: <SimpleBars title="Progreso educativo" max={100} rows={summaries.map((s) => ({ label: s.leader.name, value: s.learningPercent }))} />,
        table: [['Líder', 'Cargo', 'Temas revisados', 'Avance %', 'Capacitaciones completadas'], ...summaries.map((s) => [s.leader.name, s.leader.role, s.lessonsDone, s.learningPercent, s.coursesCompleted])],
        opportunities: summaries.filter((s) => s.learningPercent < 10).map((s) => `${s.leader.name} tiene un avance educativo menor al 10%.`),
        recommendations: ['Acordar con cada líder un bloque semanal fijo de 30 minutos para avanzar en su ruta.', ...recs],
      };
    case 'brechas':
      return {
        subject: `Grupo de ${summaries.length} líderes`,
        indicators: [['Líderes evaluados', String(o.evaluated)], ['Competencia con mayor brecha', ranking[0]?.name ?? '—'], ['Brecha promedio', ranking[0] ? `${ranking[0].avgGap} pts` : '—']],
        chart: <SimpleBars title="Líderes que requieren fortalecimiento por competencia" unit="" tone="amber" rows={ranking.map((r) => ({ label: r.name, value: r.leadersNeeding, hint: `brecha ${r.avgGap}` }))} />,
        table: [['Competencia', 'Promedio', 'Meta', 'Brecha promedio', 'Líderes a fortalecer'], ...ranking.map((r) => [r.name, r.avgScore, r.avgTarget, r.avgGap, r.leadersNeeding])],
        opportunities: top.map((r) => `${r.name}: ${r.leadersNeeding} de ${r.evaluated} líderes por debajo de la meta.`),
        recommendations: recs.length ? recs : ['Las competencias evaluadas alcanzan la meta en promedio; mantener seguimiento.'],
      };
    case 'cumplimiento':
      return {
        subject: `Grupo de ${summaries.length} líderes`,
        indicators: [['Retos comprometidos', String(summaries.reduce((n, s) => n + s.tasksCommitted, 0))], ['Retos ejecutados', String(o.executed)], ['Cumplimiento', `${o.compliance}%`]],
        chart: <SimpleBars title="Retos ejecutados" unit="" tone="teal" rows={summaries.map((s) => ({ label: s.leader.name, value: s.tasksExecuted, hint: `${s.tasksCommitted} comprometidos` }))} />,
        table: [['Líder', 'Comprometidos', 'Ejecutados', 'Solicitudes de apoyo'], ...summaries.map((s) => [s.leader.name, s.tasksCommitted, s.tasksExecuted, s.supportRequests])],
        opportunities: summaries.filter((s) => s.tasksCommitted === 0).map((s) => `${s.leader.name} aún no programa retos prácticos.`),
        recommendations: ['Revisar retos vencidos en las conversaciones de seguimiento.', 'Atender primero a quienes solicitaron apoyo.'],
      };
    case 'actividades': {
      const rows = state.taskExecutions.filter((e) => summaries.some((s) => s.leader.id === e.leaderId));
      return {
        subject: `${rows.length} registros de retos`,
        indicators: [['Registros', String(rows.length)], ['Con resultado registrado', String(rows.filter((r) => r.record).length)], ['Solicitudes de apoyo', String(rows.filter((r) => r.record?.needsSupport).length)]],
        chart: null,
        table: [['Líder', 'Reto', 'Estado', 'Fecha', 'Resultado'], ...rows.map((r) => [state.leaders.find((l) => l.id === r.leaderId)?.name ?? '', getTask(r.taskId)?.name ?? '', TASK_STATUS[r.status], r.scheduledFor ?? '', r.record?.result ?? ''])],
        opportunities: rows.length ? [] : ['No hay actividades prácticas registradas en el grupo.'],
        recommendations: ['Usar los resultados registrados como insumo de las conversaciones 1 a 1.'],
      };
    }
    case 'comparativo': {
      const evo = groupEvolution(summaries);
      return {
        subject: `${evo[0]?.leaders ?? 0} líder(es) con reevaluación`,
        indicators: [['Líderes con reevaluación', String(evo[0]?.leaders ?? 0)]],
        chart: evo[0]?.leaders ? <CompareBars title="Inicial vs. reevaluación" rows={evo.map((e) => ({ label: e.name, initial: e.initial, current: e.current, target: e.target }))} /> : null,
        table: [['Competencia', 'Inicial (prom.)', 'Reevaluación (prom.)', 'Variación', 'Meta (prom.)'], ...evo.map((e) => [e.name, e.initial, e.current, e.current - e.initial, e.target])],
        opportunities: evo.filter((e) => e.leaders && e.current < e.target).map((e) => `${e.name} sigue por debajo de la meta promedio.`),
        recommendations: ['La variación refleja reevaluaciones del diagnóstico demostrativo; no constituye una medición validada de desempeño.'],
      };
    }
  }
}

export function HrReportsPage() {
  const { state } = useDemo();
  const [type, setType] = useState<ReportType>('formacion');
  const [period, setPeriod] = useState<Period>('todo');
  const [leaderId, setLeaderId] = useState(state.leaders[0]?.id ?? '');
  const today = todayISO();
  const summaries = useMemo(() => filteredSummaries(state, { ...EMPTY_FILTERS, period }, today), [state, period, today]);
  const report = buildReport(type, state, summaries, leaderId);
  const label = REPORTS.find((r) => r.id === type)!.label;
  const periodLabel = PERIODS.find((p) => p.id === period)!.label;

  const exportCsv = () => {
    const rows: (string | number)[][] = [
      [label], ['Empresa', state.company.name], ['Identificación', report.subject], ['Periodo', periodLabel], ['Generado', today], ['Aviso', DEMO_LABEL], [],
      ['Indicador', 'Valor'], ...report.indicators, [], ...report.table, [],
      ['Oportunidades de mejora'], ...report.opportunities.map((x) => [x]), [], ['Recomendaciones'], ...report.recommendations.map((x) => [x]),
    ];
    downloadFile(`aicroom-${type}-${today}.csv`, toCsv(rows), 'text/csv;charset=utf-8');
  };

  return (
    <>
      <PageHeader eyebrow="Reportes" icon={FileBarChart} title="Reportes de capacitación y crecimiento" description="Consulta, exporta en CSV o imprime (también puedes guardar como PDF desde el diálogo de impresión del navegador)." />
      <div className="mb-4 flex flex-wrap items-end gap-2 print:hidden">
        <label><span className={LABEL}>Tipo de reporte</span>
          <select className={cx(INPUT, 'mt-1')} value={type} onChange={(e) => setType(e.target.value as ReportType)}>
            {REPORTS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
          </select>
        </label>
        {type === 'individual' && (
          <label><span className={LABEL}>Líder</span>
            <select className={cx(INPUT, 'mt-1')} value={leaderId} onChange={(e) => setLeaderId(e.target.value)}>
              {state.leaders.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </label>
        )}
        <label><span className={LABEL}>Periodo</span>
          <select className={cx(INPUT, 'mt-1')} value={period} onChange={(e) => setPeriod(e.target.value as Period)}>
            {PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </label>
        <button type="button" className={BTN_SECONDARY} onClick={exportCsv}><Download className="h-4 w-4" />Exportar CSV</button>
        <button type="button" className={BTN_SECONDARY} onClick={() => window.print()}><Printer className="h-4 w-4" />Vista imprimible</button>
      </div>
      <article className="print-area space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
        <header>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0038FF]">AICROOM · Fábrica de Talento</p>
          <h2 className="mt-1 text-xl font-extrabold">{label}</h2>
          <p className="text-xs text-slate-600">{state.company.name} · {report.subject} · {periodLabel} · generado el {formatDate(today)}</p>
          <p className="mt-2 rounded-lg bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-900">Reporte demostrativo. {DEMO_LABEL}</p>
        </header>
        {report.indicators.length > 0 && (
          <div className="grid gap-2 sm:grid-cols-4">{report.indicators.map(([k, v]) => <div key={k} className="rounded-xl border border-slate-200 p-3"><p className="text-[10px] font-bold uppercase text-slate-500">{k}</p><p className="text-lg font-extrabold">{v}</p></div>)}</div>
        )}
        {report.chart}
        {report.table.length > 1 && (
          <div className="overflow-x-auto"><table className="w-full text-left text-xs">
            <thead><tr>{report.table[0].map((h) => <th key={String(h)} scope="col" className="border-b border-slate-200 px-2 py-1.5 text-slate-500">{h}</th>)}</tr></thead>
            <tbody>{report.table.slice(1).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-slate-100 px-2 py-1.5">{c}</td>)}</tr>)}</tbody>
          </table></div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <section><h3 className="flex items-center gap-1.5 text-sm font-extrabold"><TrendingUp className="h-4 w-4 text-[#0038FF]" />Oportunidades de mejora</h3>
            {report.opportunities.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">{report.opportunities.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="mt-2 text-xs text-slate-500">Sin oportunidades destacadas con los datos actuales.</p>}
          </section>
          <section><h3 className="flex items-center gap-1.5 text-sm font-extrabold"><CheckCircle2 className="h-4 w-4 text-[#0038FF]" />Recomendaciones</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">{report.recommendations.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        </div>
      </article>
    </>
  );
}
