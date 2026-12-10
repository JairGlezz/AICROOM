import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Bell,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  ClipboardList,
  FileBarChart,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  MessagesSquare,
  RotateCcw,
  Route,
  Sparkles,
  Target,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AicroomLogo } from '../components/AicroomLogo';
import { Link, navigate, useLocation } from '../routes/router';
import { useDemo } from '../context/DemoContext';
import { noticesFor } from '../services/notificationService';
import { cx, formatDate } from '../components/common/ui';
import type { AccessProfile } from '../types/domain';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}

const LEADER_NAV: NavItem[] = [
  { to: '/app', label: 'Inicio', icon: LayoutDashboard, exact: true },
  { to: '/app/diagnostico', label: 'Diagnóstico', icon: BrainCircuit },
  { to: '/app/sendero', label: 'Tu sendero', icon: Route },
  { to: '/app/capacitaciones', label: 'Capacitaciones', icon: GraduationCap },
  { to: '/app/retos', label: 'Aprende y Ejecuta', icon: Target },
  { to: '/app/calendario', label: 'Calendario', icon: CalendarDays },
  { to: '/app/progreso', label: 'Mi progreso', icon: LineChart },
  { to: '/app/foros', label: 'Comunidad', icon: MessagesSquare },
  { to: '/app/asistente', label: 'Asistente', icon: Sparkles },
  { to: '/app/perfil', label: 'Mi perfil', icon: UserRound },
];

const HR_NAV: NavItem[] = [
  { to: '/rh', label: 'Panel general', icon: LayoutDashboard, exact: true },
  { to: '/rh/lideres', label: 'Líderes', icon: UsersRound },
  { to: '/rh/capacitaciones', label: 'Capacitaciones', icon: BookOpen },
  { to: '/rh/reportes', label: 'Reportes', icon: FileBarChart },
];

const TAGLINES: Record<AccessProfile, string> = {
  leader: 'Aprende, ejecuta y transforma.',
  hr: 'Líderes estratégicos como apuesta del crecimiento empresarial.',
};

function NotificationsMenu({ profile }: { profile: AccessProfile }) {
  const { state, leader, readNotice, readAll } = useDemo();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const notices = noticesFor(state, profile, leader.id);
  const unread = notices.filter((n) => !n.read).length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`Notificaciones${unread ? `, ${unread} sin leer` : ''}`}
        className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-[#EFF6FF] hover:text-[#0038FF]"
      >
        <Bell className="h-4.5 w-4.5" />
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0038FF] px-1 text-[10px] font-bold text-white">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <p className="text-sm font-extrabold text-[#0F172A]">Notificaciones</p>
            {unread > 0 && (
              <button type="button" className="cursor-pointer text-xs font-bold text-[#0038FF]" onClick={() => readAll(profile)}>
                Marcar todas como leídas
              </button>
            )}
          </div>
          <ul className="max-h-96 overflow-y-auto">
            {notices.length === 0 && (
              <li className="px-4 py-6 text-center text-xs text-slate-500">No tienes notificaciones.</li>
            )}
            {notices.map((n) => (
              <li key={n.id} className={cx('border-b border-slate-100 px-4 py-3', !n.read && 'bg-[#EFF6FF]/60')}>
                <button
                  type="button"
                  className="w-full cursor-pointer text-left"
                  onClick={() => {
                    readNotice(n.id);
                    setOpen(false);
                    navigate(n.link);
                  }}
                >
                  <p className="text-xs font-extrabold text-[#0F172A]">{n.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{n.body}</p>
                  <p className="mt-1 text-[10px] text-slate-400">{formatDate(n.createdAt)}</p>
                </button>
                {!n.read && (
                  <button type="button" className="mt-1 cursor-pointer text-[11px] font-bold text-[#0038FF]" onClick={() => readNotice(n.id)}>
                    Marcar como leída
                  </button>
                )}
              </li>
            ))}
          </ul>
          <p className="px-4 py-2 text-[10px] text-slate-400">Avisos internos de la demo: no se envían correos ni mensajes.</p>
        </div>
      )}
    </div>
  );
}

export function PlatformLayout({ profile, children }: { profile: AccessProfile; children: ReactNode }) {
  const { state, leader, saveError, reset, logout } = useDemo();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const nav = profile === 'leader' ? LEADER_NAV : HR_NAV;

  useEffect(() => setDrawerOpen(false), [pathname]);

  const isActive = (item: NavItem) =>
    item.exact ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`);

  const sidebar = (
    <nav aria-label={profile === 'leader' ? 'Plataforma del líder' : 'Panel de Recursos Humanos'} className="flex h-full flex-col">
      <div className="px-5 pb-4 pt-5">
        <Link to="/" aria-label="Ir a la página comercial de AICROOM" className="inline-flex rounded-md">
          <AicroomLogo size="sm" />
        </Link>
        <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0038FF]">Fábrica de Talento</p>
        <p className="mt-0.5 text-[11px] text-slate-500">{TAGLINES[profile]}</p>
      </div>
      <ul className="flex-1 space-y-0.5 overflow-y-auto px-3">
        {nav.map((item) => {
          const active = isActive(item);
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                  active ? 'bg-[#0038FF] text-white shadow-sm shadow-[#0038FF]/25' : 'text-slate-600 hover:bg-[#EFF6FF] hover:text-[#0038FF]',
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="space-y-1 border-t border-slate-100 p-3">
        <Link to="/acceso" onClick={logout} className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-[#F8FAFC]">
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Cambiar perfil demo
        </Link>
        <button type="button" onClick={reset} className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-[#F8FAFC]">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Restablecer datos demo
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a href="#contenido" className="visually-hidden z-50 rounded bg-white px-3 py-2 text-sm font-bold">
        Saltar al contenido
      </a>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white lg:block print:hidden">{sidebar}</aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden print:hidden" role="dialog" aria-modal="true" aria-label="Menú de navegación">
          <button type="button" aria-label="Cerrar menú" className="absolute inset-0 bg-slate-900/50" onClick={() => setDrawerOpen(false)} />
          <aside className="relative h-full w-72 max-w-[85vw] bg-white shadow-2xl">
            <button type="button" aria-label="Cerrar menú" onClick={() => setDrawerOpen(false)} className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200">
              <X className="h-4 w-4" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-md print:hidden">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button type="button" aria-label="Abrir menú" onClick={() => setDrawerOpen(true)} className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 lg:hidden">
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold">{profile === 'leader' ? leader.name : 'Recursos Humanos'}</p>
                <p className="truncate text-[11px] text-slate-500">
                  {profile === 'leader' ? `${leader.role} · ${leader.department}` : 'Perfil demostrativo'} · {state.company.name}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden text-xs text-slate-500 md:inline">{formatDate(new Date().toISOString(), { weekday: 'long' })}</span>
              <NotificationsMenu profile={profile} />
              {profile === 'leader' ? (
                <Link to="/app/perfil" aria-label="Mi perfil" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0038FF] text-xs font-extrabold text-white">
                  {leader.initials}
                </Link>
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-xs font-extrabold text-white" aria-hidden="true">RH</span>
              )}
            </div>
          </div>
          <p className="border-t border-amber-200 bg-amber-50 px-4 py-1.5 text-center text-[11px] font-semibold text-amber-900 sm:px-6">
            <ClipboardList className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
            Modo demostración · datos ficticios guardados solo en este navegador · la selección de perfil no es un inicio de sesión
          </p>
          {saveError && (
            <p role="alert" className="border-t border-rose-200 bg-rose-50 px-4 py-1.5 text-center text-[11px] font-semibold text-rose-700">
              {saveError}
            </p>
          )}
        </header>
        <main id="contenido" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
