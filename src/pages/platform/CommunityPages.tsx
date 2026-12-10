import { useEffect, useRef, useState } from 'react';
import { MessageCircle, MessagesSquare, Search, Send, Sparkles } from 'lucide-react';
import { AicroomBot } from '../../components/AicroomBot';
import { Badge, BTN_PRIMARY, BTN_SECONDARY, Card, cx, DemoNotice, EmptyState, formatDate, INPUT, LABEL, PageHeader, todayISO } from '../../components/common/ui';
import { COURSES, getCourse } from '../../data/aicroomData';
import { useDemo } from '../../context/DemoContext';
import { Link } from '../../routes/router';
import { getAssistant, QUICK_QUESTIONS, type AssistantReply } from '../../services/assistant/assistant';
import type { CompetencyKey, ForumPostKind } from '../../types/domain';

/* ------------------------------------- Asistente ------------------------------------- */

interface ChatMessage {
  from: 'user' | 'bot';
  text?: string;
  reply?: AssistantReply;
}

export function AssistantPage() {
  const { state, leader } = useDemo();
  const assistant = getAssistant();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { from: 'bot', reply: { paragraphs: [`Hola, ${leader.name.split(' ')[0]}. Te ayudo a decidir qué fortalecer y cómo aplicarlo con tu equipo. El crecimiento de tu equipo comienza con tu liderazgo.`], links: [] } },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ block: 'nearest' }), [messages, thinking]);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || thinking) return;
    setInput('');
    setMessages((m) => [...m, { from: 'user', text: q }]);
    setThinking(true);
    try {
      const reply = await assistant.reply(q, { state, leaderId: leader.id, today: todayISO() });
      setMessages((m) => [...m, { from: 'bot', reply }]);
    } catch {
      setMessages((m) => [...m, { from: 'bot', reply: { paragraphs: ['No pude generar una respuesta. Intenta de nuevo.'], links: [] } }]);
    } finally {
      setThinking(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Asistente AICROOM" icon={Sparkles} title="Tu asistente de liderazgo" description="Recomendaciones a partir de tu diagnóstico, Tu sendero, tus retos y el contenido de las capacitaciones." />
      <DemoNotice>{assistant.label}: las respuestas se generan con reglas y contenido predefinido dentro del navegador. No hay un modelo de IA conectado ni se envían datos a terceros.</DemoNotice>
      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <Card className="flex min-h-[28rem] flex-col lg:col-span-8">
          <div className="flex-1 space-y-4 overflow-y-auto" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={cx('flex gap-3', m.from === 'user' && 'justify-end')}>
                {m.from === 'bot' && <AicroomBot size={26} variant="cobalt-circle" mood="happy" />}
                <div className={cx('max-w-[85%] rounded-2xl px-4 py-3 text-sm', m.from === 'user' ? 'bg-[#0038FF] text-white' : 'bg-[#F8FAFC] text-[#0F172A]')}>
                  {m.text}
                  {m.reply?.paragraphs.map((p, j) => <p key={j} className={j ? 'mt-2' : ''}>{p}</p>)}
                  {m.reply && m.reply.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">{m.reply.links.map((l) => <Link key={l.to} to={l.to} className={BTN_SECONDARY}>{l.label}</Link>)}</div>
                  )}
                </div>
              </div>
            ))}
            {thinking && <div className="flex items-center gap-3 text-xs text-slate-500"><AicroomBot size={26} variant="cobalt-circle" mood="thinking" />Buscando la mejor recomendación…</div>}
            <div ref={endRef} />
          </div>
          <form className="mt-4 flex gap-2 border-t border-slate-100 pt-4" onSubmit={(e) => { e.preventDefault(); void ask(input); }}>
            <label className="sr-only" htmlFor="assistant-input">Escribe tu pregunta</label>
            <input id="assistant-input" className={INPUT} value={input} maxLength={300} onChange={(e) => setInput(e.target.value)} placeholder="Ej. ¿Cómo manejo una conversación difícil?" />
            <button type="submit" className={BTN_PRIMARY} disabled={!input.trim() || thinking} aria-label="Enviar pregunta"><Send className="h-4 w-4" /></button>
          </form>
        </Card>
        <Card className="lg:col-span-4">
          <p className={LABEL}>Preguntas rápidas</p>
          <div className="mt-3 flex flex-col gap-2">
            {QUICK_QUESTIONS.map((q) => <button key={q} type="button" className={cx(BTN_SECONDARY, 'justify-start text-left')} onClick={() => void ask(q)} disabled={thinking}>{q}</button>)}
          </div>
        </Card>
      </div>
    </>
  );
}

/* ------------------------------------- Foros ------------------------------------- */

const KIND_LABEL: Record<ForumPostKind, string> = { pregunta: 'Pregunta', experiencia: 'Experiencia', 'buena-practica': 'Buena práctica' };

export function ForumPage() {
  const { state, post, reply } = useDemo();
  const [course, setCourse] = useState<CompetencyKey | 'todas'>('todas');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState({ courseId: COURSES[0].id as CompetencyKey, kind: 'pregunta' as ForumPostKind, title: '', body: '' });
  const [replies, setReplies] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');
  const q = query.trim().toLocaleLowerCase('es');
  const posts = state.forumPosts
    .filter((p) => course === 'todas' || p.courseId === course)
    .filter((p) => !q || `${p.title} ${p.body} ${p.comments.map((c) => c.body).join(' ')}`.toLocaleLowerCase('es').includes(q))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <>
      <PageHeader eyebrow="Comunidad de aprendizaje" icon={MessagesSquare} title="Foros por capacitación" description="Pregunta, comparte experiencias y consulta buenas prácticas de otros líderes." />
      <DemoNotice>Foro demostrativo: las publicaciones iniciales son ficticias y las nuevas se guardan solo en este navegador. No es una comunidad multiusuario real.</DemoNotice>
      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-end gap-3">
            <label className="relative block min-w-56 flex-1"><span className="sr-only">Buscar publicaciones</span>
              <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input className={cx(INPUT, 'pl-9')} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar publicaciones" />
            </label>
            <label className="block"><span className="sr-only">Filtrar por capacitación</span>
              <select className={INPUT} value={course} onChange={(e) => setCourse(e.target.value as CompetencyKey | 'todas')}>
                <option value="todas">Todas las capacitaciones</option>
                {COURSES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
          </div>
          {posts.length === 0 && <EmptyState icon={MessageCircle} title="Sin publicaciones" description="Cambia el filtro o crea la primera publicación." />}
          {posts.map((p) => (
            <Card key={p.id} as="article">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={p.kind === 'pregunta' ? 'brand' : p.kind === 'experiencia' ? 'teal' : 'emerald'}>{KIND_LABEL[p.kind]}</Badge>
                <Badge tone="slate">{getCourse(p.courseId).name}</Badge>
                {p.isDemoSeed && <Badge tone="amber">Ejemplo ficticio</Badge>}
              </div>
              <h2 className="mt-2 text-base font-extrabold">{p.title}</h2>
              <p className="mt-1 text-sm text-slate-700">{p.body}</p>
              <p className="mt-2 text-[11px] text-slate-500">{p.authorName} · {p.authorRole} · {formatDate(p.createdAt)}</p>
              {p.comments.length > 0 && (
                <ul className="mt-3 space-y-2 border-l-2 border-[#EFF6FF] pl-3">
                  {p.comments.map((c) => <li key={c.id} className="text-xs"><p>{c.body}</p><p className="text-[10px] text-slate-500">{c.authorName} · {formatDate(c.createdAt)}</p></li>)}
                </ul>
              )}
              <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); reply(p.id, replies[p.id] ?? ''); setReplies({ ...replies, [p.id]: '' }); }}>
                <label className="sr-only" htmlFor={`r-${p.id}`}>Responder</label>
                <input id={`r-${p.id}`} className={INPUT} maxLength={500} value={replies[p.id] ?? ''} onChange={(e) => setReplies({ ...replies, [p.id]: e.target.value })} placeholder="Escribe una respuesta" />
                <button type="submit" className={BTN_SECONDARY} disabled={!(replies[p.id] ?? '').trim()}>Responder</button>
              </form>
            </Card>
          ))}
        </div>
        <Card className="self-start lg:col-span-4">
          <form className="space-y-3" onSubmit={(e) => {
            e.preventDefault();
            if (!draft.title.trim() || !draft.body.trim()) { setNotice('Escribe un título y el contenido.'); return; }
            post(draft.courseId, draft.kind, draft.title, draft.body);
            setDraft({ ...draft, title: '', body: '' });
            setNotice('Publicación guardada en este navegador.');
          }}>
            <p className="text-sm font-extrabold">Nueva publicación</p>
            <label className="block"><span className={LABEL}>Capacitación</span>
              <select className={cx(INPUT, 'mt-1')} value={draft.courseId} onChange={(e) => setDraft({ ...draft, courseId: e.target.value as CompetencyKey })}>
                {COURSES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <label className="block"><span className={LABEL}>Tipo</span>
              <select className={cx(INPUT, 'mt-1')} value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as ForumPostKind })}>
                {Object.entries(KIND_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
            <label className="block"><span className={LABEL}>Título</span>
              <input className={cx(INPUT, 'mt-1')} maxLength={120} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
            </label>
            <label className="block"><span className={LABEL}>Contenido</span>
              <textarea className={cx(INPUT, 'mt-1')} rows={4} maxLength={1000} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
            </label>
            <p className="text-[11px] text-slate-500">No compartas nombres ni datos personales de tus colaboradores.</p>
            <button type="submit" className={BTN_PRIMARY}>Publicar</button>
            {notice && <p role="status" className="text-xs font-semibold text-[#0038FF]">{notice}</p>}
          </form>
        </Card>
      </div>
    </>
  );
}
