import { useEffect, useState } from 'react';
import { BookOpen, BrainCircuit, Heart, MessageCircle, Target, UsersRound } from 'lucide-react';
import { COURSES, getCourse, courseTitle } from '../../data/aicroomData';
import { COURSE_CONTENT, getCourseContent, getModule, getTask } from '../../data/trainingContent';
import { useDemo } from '../../context/DemoContext';
import { Link, useSearchParam } from '../../routes/router';
import { completedLessons, courseProgress, moduleProgress, resumeLesson } from '../../services/learningService';
import { recommendations } from '../../services/recommendationService';
import { diagnosis, isExecuted } from '../../services/progressService';
import { RadarChart } from '../../components/RadarChart';
import { AicroomBot } from '../../components/AicroomBot';
import { Badge, BTN_PRIMARY, BTN_SECONDARY, Card, EmptyState, INPUT, PageHeader, ProgressBar, StatTile } from '../../components/common/ui';
import { VideoPlayer } from '../../components/common/VideoPlayer';
import { Resources } from '../../components/common/Resources';
import { NotFoundPage } from '../NotFoundPage';
import type { Course, TrainingModule } from '../../types/domain';

const root = '/app/capacitaciones';
const filters = ['Todas', 'Recomendadas', 'Pendientes', 'En progreso', 'Completadas'] as const;
const icons = [UsersRound, Target, Heart, UsersRound, BrainCircuit, MessageCircle];

export function Dashboard() {
  const { state, leader } = useDemo();
  const done = completedLessons(state.lessonProgress, leader.id);
  const { baseline, current } = diagnosis(state, leader.id);
  const path = recommendations(state, leader.id);
  const suggested = path.find(({ courseId }) => courseProgress(getCourseContent(courseId)!, done).percent < 100);
  const next = suggested && resumeLesson(getCourseContent(suggested.courseId)!, done, state.lastVisited[leader.id]?.lessonId);
  const task = suggested && getTask(getCourseContent(suggested.courseId)!.mainTaskId);
  const mine = state.taskExecutions.filter((item) => item.leaderId === leader.id);
  const totalLessons = COURSE_CONTENT.reduce((n, course) => n + courseProgress(course, done).total, 0);
  const remainingMin = path.reduce((n, { courseId }) => n + getCourseContent(courseId)!.modules
    .filter((module) => moduleProgress(module, done).percent < 100).reduce((m, module) => m + module.durationMin, 0), 0);
  return <>
    <PageHeader eyebrow="Fábrica de Talento" title={`Hola, ${leader.name.split(' ')[0]}`} description={`${leader.role} · ${state.company.name} · ${new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })}. Construye y potencia líderes de alto impacto.`} actions={<Link to="/app/sendero" className={BTN_PRIMARY}>Ver Tu sendero</Link>} />
    <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-6">
      <StatTile label="Progreso de aprendizaje" value={Math.round(100 * done.size / totalLessons) + '%'} hint={`${done.size} de ${totalLessons} temas`} />
      <StatTile label="Capacitaciones asignadas" value={path.length} />
      <StatTile label="Completadas" value={path.filter(({ courseId }) => courseProgress(getCourseContent(courseId)!, done).percent === 100).length} />
      <StatTile label="Retos pendientes" value={mine.filter((item) => !isExecuted(item.status)).length} />
      <StatTile label="Retos ejecutados" value={mine.filter((item) => isExecuted(item.status)).length} />
      <StatTile label="Formación restante" value={`${Math.round(remainingMin / 60)} h`} hint="Estimado de tu ruta" />
    </div>
    <div className="mt-4 grid gap-4 xl:grid-cols-2">
      <Card><h2 className="font-bold">Brechas de competencias</h2>{current ? <>
        <RadarChart metrics={current.radarMetrics} />
        <ul className="space-y-1 text-sm">{current.priorityItems.map((item) => <li key={item.competency}>{item.label} · {item.gap} pts frente a la meta</li>)}</ul>
      </> : <Link className={BTN_SECONDARY} to="/app/diagnostico">Hacer diagnóstico</Link>}</Card>
      <Card className="space-y-3"><h2 className="font-bold">Tu sendero</h2>
        {path.length ? <ol className="list-decimal space-y-2 pl-5">{path.slice(0, 3).map(({ courseId }) => <li key={courseId}><Link className="hover:underline" to={root + '/' + courseId}>{getCourse(courseId).name}</Link></li>)}</ol> : <p>Agrega una capacitación o realiza tu diagnóstico.</p>}
        {next && <Link className={BTN_PRIMARY} to={`${root}/${next.module.courseId}/${next.module.id}?tema=${next.lesson.id}`}>Continuar</Link>}
        <div className="flex items-center gap-3"><AicroomBot size={40} /><p className="text-sm">{suggested ? `Empieza con «${getCourse(suggested.courseId).name}».` : 'Puedes explorar nuevas capacitaciones en el catálogo.'}</p></div>
      </Card>
      <Card><h2 className="font-bold">Reto de la semana</h2>{task ? <Link className="mt-2 inline-block text-[#0038FF] hover:underline" to={`/app/retos?reto=${task.id}`}>{task.name}</Link> : <p>Explora los retos disponibles.</p>}</Card>
      <Card><h2 className="font-bold">Evolución</h2><p className="my-2 text-sm">{baseline && current ? `Inicial: ${baseline.overallScore}% · Actual: ${current.overallScore}%` : 'Realiza un diagnóstico para establecer tu punto de partida.'}</p><Link className={BTN_SECONDARY} to="/app/progreso">Ver progreso</Link></Card>
    </div>
  </>;
}

export function CatalogPage() {
  const { state, leader } = useDemo();
  const [filter, setFilter] = useState<typeof filters[number]>('Todas');
  const [search, setSearch] = useState('');
  const done = completedLessons(state.lessonProgress, leader.id);
  const path = recommendations(state, leader.id);
  const current = diagnosis(state, leader.id).current;
  const entries = COURSES.map((meta, i) => ({ meta, i, Icon: icons[i], progress: courseProgress(COURSE_CONTENT[i], done), priority: current?.priorityItems.some((item) => item.competency === meta.id) }))
    .filter(({ meta, progress }) => meta.name.toLocaleLowerCase('es').includes(search.trim().toLocaleLowerCase('es')) &&
      (filter === 'Todas' || (filter === 'Recomendadas' && path.some(({ courseId }) => courseId === meta.id)) || filter === stateLabel(progress.percent)));
  return <>
    <PageHeader
      eyebrow="Programa de capacitación de entrenamiento en habilidades blandas para líderes"
      title="Capacitaciones"
      description="Consulta los módulos del programa de entrenamiento en habilidades blandas y continúa desde el tema que estabas revisando."
    />
    <label className="block max-w-md">Buscar capacitación<input className={INPUT} value={search} onChange={(e) => setSearch(e.target.value)} /></label>
    <div className="my-4 flex flex-wrap gap-2">{filters.map((label) => <button key={label} className={filter === label ? BTN_PRIMARY : BTN_SECONDARY} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}</div>
    {entries.length === 0 && <EmptyState icon={BookOpen} title="Sin resultados" description="Cambia el filtro o el texto de búsqueda." />}
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{entries.map(({ meta, i, Icon, progress, priority }) => <Card key={meta.id} className="space-y-3">
      <Icon className="h-9 w-9 rounded-lg bg-[#EFF6FF] p-1.5 text-[#0038FF]" aria-hidden="true" />
      <h2 className="font-bold">{meta.name}</h2><p className="text-sm">{meta.objective}</p>
      <p className="text-xs text-slate-500">{COURSE_CONTENT[i].modules.length} módulos · {meta.duration} · {Math.round(COURSE_CONTENT[i].modules.reduce((n, m) => n + m.durationMin, 0) / 60 * 10) / 10} h de contenido</p>
      <div className="flex flex-wrap gap-2"><Badge>{stateLabel(progress.percent)}</Badge>{priority && <Badge tone="amber">Prioritaria</Badge>}{path.some(({ courseId }) => courseId === meta.id) && <Badge tone="brand">Recomendada</Badge>}</div>
      <ProgressBar label="Temas revisados" value={progress.percent} /><Link className={BTN_SECONDARY} to={`${root}/${meta.id}`}>Ver capacitación</Link>
    </Card>)}</div>
  </>;
}

function stateLabel(percent: number) {
  return percent === 100 ? 'Completadas' : percent ? 'En progreso' : 'Pendientes';
}

export function CoursePage({ id }: { id: string }) {
  const { state, leader } = useDemo();
  const course = getCourseContent(id);
  if (!course) return <NotFoundPage />;
  const done = completedLessons(state.lessonProgress, leader.id);
  const next = resumeLesson(course, done, state.lastVisited[leader.id]?.lessonId);
  return <>
    <PageHeader
      eyebrow="Programa de capacitación de entrenamiento en habilidades blandas para líderes"
      title={getCourse(course.id).name}
      description={course.objective}
      actions={<>
      <Link className={BTN_SECONDARY} to={root}>Catálogo</Link>
      <Link className={BTN_PRIMARY} to={`${root}/${id}/${next.module.id}?tema=${next.lesson.id}`}>Continuar donde te quedaste</Link>
    </>} />
    <div className="grid gap-4 lg:grid-cols-2"><VideoPlayer key={course.video.id} video={course.video} />
      <Card className="space-y-3"><h2 className="font-bold">Módulos</h2>{course.modules.map((module) => <div key={module.id} className="space-y-2 border-t pt-2">
        <Link className="font-semibold text-[#0038FF] hover:underline" to={`${root}/${id}/${module.id}`}>{module.order}. {module.title}</Link>
        <ProgressBar label={module.durationMin + ' min'} value={moduleProgress(module, done).percent} />
      </div>)}</Card>
      <Card><Resources ids={[...new Set(course.modules.flatMap(({ resourceIds }) => resourceIds))]} /></Card>
    </div>
  </>;
}

export function ModulePage({ courseId, moduleId }: { courseId: string; moduleId: string }) {
  const course = getCourseContent(courseId);
  const module = getModule(moduleId);
  return course && module && module.courseId === course.id ? <LessonPage key={module.id} module={module} course={course} /> : <NotFoundPage />;
}

function LessonPage({ module, course }: { module: TrainingModule; course: Course }) {
  const { state, leader, complete, visit } = useDemo();
  const active = useSearchParam('tema');
  const index = Math.max(0, module.lessons.findIndex((lesson) => lesson.id === active));
  const lesson = module.lessons[index];
  const done = completedLessons(state.lessonProgress, leader.id);
  const link = (lessonId: string) => `${root}/${course.id}/${module.id}?tema=${lessonId}`;
  useEffect(() => visit(course.id, module.id, lesson.id), [course.id, module.id, lesson.id, visit]);
  const task = getTask(module.practicalTaskId);
  return <>
    <PageHeader
      eyebrow="Programa de capacitación de entrenamiento en habilidades blandas para líderes"
      title={module.title}
      description={module.objective}
      actions={<Link className={BTN_SECONDARY} to={`${root}/${course.id}`}>{courseTitle(course.id)}</Link>}
    />
    <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
      <Card className="space-y-3 self-start"><ProgressBar label="Módulo" value={moduleProgress(module, done).percent} />
        <nav aria-label="Temas" className="grid gap-1">{module.lessons.map((entry) => <Link className={entry.id === lesson.id ? BTN_PRIMARY : BTN_SECONDARY} key={entry.id} to={link(entry.id)} aria-current={entry.id === lesson.id ? 'page' : undefined}>{done.has(entry.id) ? '✓ ' : ''}{entry.title}</Link>)}</nav>
      </Card>
      <div className="space-y-4"><VideoPlayer key={module.video.id} video={module.video} />
        <Card className="space-y-3">
          <h2 className="text-xl font-bold">{lesson.title}</h2><p className="font-medium">{lesson.summary}</p>{lesson.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="rounded-xl bg-[#EFF6FF] p-3 font-semibold">{lesson.keyIdea}</p>
          <div className="flex flex-wrap gap-2">
            {index > 0 && <Link className={BTN_SECONDARY} to={link(module.lessons[index - 1].id)}>Tema anterior</Link>}
            <button className={BTN_PRIMARY} disabled={done.has(lesson.id)} onClick={() => complete(module.id, lesson.id)}>{done.has(lesson.id) ? 'Tema revisado' : 'Marcar revisado'}</button>
            {index + 1 < module.lessons.length && <Link className={BTN_SECONDARY} to={link(module.lessons[index + 1].id)}>Tema siguiente</Link>}
          </div>
        </Card>
        <Card className="space-y-3"><h2 className="font-bold">Ejemplo empresarial</h2>{Object.values(module.example).map((text) => <p key={text}>{text}</p>)}</Card>
        <Card className="space-y-3"><h2 className="font-bold">Aplicación del módulo</h2>
          <dl>{module.keyConcepts.map(({ term, definition }) => <div className="mb-2" key={term}><dt className="font-semibold">{term}</dt><dd>{definition}</dd></div>)}</dl>
          {[['Errores comunes', module.commonMistakes], ['Buenas prácticas', module.goodPractices], ['Recomendaciones', module.recommendations], ['Indicadores', module.successIndicators]].map(([title, entries]) => <section key={String(title)}><h3 className="font-semibold">{title}</h3><ul className="list-disc pl-6">{(entries as string[]).map((item) => <li key={item}>{item}</li>)}</ul></section>)}
          <p>{module.expectedResult}</p><p className="italic">{module.reflection}</p><Resources ids={module.resourceIds} />
          {task && <Link className={BTN_PRIMARY} to={`/app/retos?reto=${task.id}`}>{task.name}</Link>}
        </Card>
      </div>
    </div>
  </>;
}
