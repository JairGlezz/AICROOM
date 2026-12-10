/**
 * Piezas de interfaz reutilizables de la plataforma, con el lenguaje visual de la landing
 * (tarjetas redondeadas, chips en mayúsculas, tokens de marca).
 */
import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Link } from '../../routes/router';

export const cx = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ');

export const BTN_PRIMARY =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0038FF] px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-[#0038FF]/20 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0038FF] disabled:cursor-not-allowed disabled:opacity-50';
export const BTN_SECONDARY =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#0F172A] transition-colors hover:border-[#0038FF]/40 hover:bg-[#EFF6FF] hover:text-[#0038FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0038FF] disabled:cursor-not-allowed disabled:opacity-50';
export const BTN_GHOST =
  'inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-bold text-[#0038FF] hover:bg-[#EFF6FF] focus-visible:outline-2 focus-visible:outline-[#0038FF]';
export const INPUT =
  'w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0038FF] focus:bg-white focus:outline-none';
export const LABEL = 'text-[11px] font-bold uppercase tracking-wider text-slate-500';

export function Card({
  children,
  className,
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'aside';
}) {
  return (
    <Tag className={cx('rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6', className)}>
      {children}
    </Tag>
  );
}

export type BadgeTone = 'brand' | 'cobalt' | 'amber' | 'emerald' | 'slate' | 'rose' | 'ink' | 'teal';

const BADGE_TONES: Record<BadgeTone, string> = {
  brand: 'bg-[#EFF6FF] text-[#0038FF]',
  cobalt: 'bg-[#EFF6FF] text-[#1D4ED8]',
  amber: 'bg-amber-50 text-amber-800',
  emerald: 'bg-emerald-50 text-emerald-800',
  slate: 'bg-slate-100 text-slate-700',
  rose: 'bg-rose-50 text-rose-700',
  ink: 'bg-[#0F172A] text-white',
  teal: 'bg-teal-50 text-teal-800',
};

export function Badge({
  children,
  tone = 'brand',
  icon: Icon,
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
        BADGE_TONES[tone],
        className,
      )}
    >
      {Icon && <Icon className="h-3 w-3" aria-hidden="true" />}
      {children}
    </span>
  );
}

export function ProgressBar({
  value,
  label,
  tone = 'brand',
  showValue = true,
}: {
  value: number;
  label: string;
  tone?: 'brand' | 'emerald' | 'amber' | 'teal';
  showValue?: boolean;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const fill = { brand: 'bg-[#0038FF]', emerald: 'bg-emerald-600', amber: 'bg-amber-500', teal: 'bg-[#0D9488]' }[tone];
  return (
    <div>
      {showValue && (
        <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-500">
          <span>{label}</span>
          <span className="font-bold text-[#0F172A]">{pct}%</span>
        </div>
      )}
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-[#F1F5F9]"
        role="progressbar"
        aria-label={label}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={cx('h-full rounded-full transition-all duration-500', fill)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function StatTile({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
        {Icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0038FF]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="mt-2 text-2xl font-extrabold text-[#0F172A]">{value}</p>
      {hint && <p className="mt-0.5 text-[11px] text-slate-500">{hint}</p>}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  icon: Icon,
}: {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <header className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-[#EFF6FF] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
            {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 text-2xl font-extrabold leading-tight text-[#0F172A] sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: { label: string; to: string };
}) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-10 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0038FF] shadow-xs">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="mt-3 text-sm font-extrabold text-[#0F172A]">{title}</p>
      <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">{description}</p>
      {action && (
        <Link to={action.to} className={cx(BTN_PRIMARY, 'mt-4')}>
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-base font-extrabold text-[#0F172A]">{children}</h2>
      {action}
    </div>
  );
}

/** Aviso permanente de que la información es de demostración. */
export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900">
      {children}
    </p>
  );
}

export const formatDate = (iso: string | undefined, opts: Intl.DateTimeFormatOptions = {}) => {
  if (!iso) return '—';
  const date = iso.length === 10 ? new Date(`${iso}T12:00:00`) : new Date(iso);
  return date.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric', ...opts });
};

export const todayISO = (d: Date = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};
