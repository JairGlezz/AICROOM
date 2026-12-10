/**
 * Gráficas ligeras sin dependencias.
 * Colores validados (CVD y contraste): #0038FF = actual, #0D9488 = inicial, #0F172A = marca de meta.
 * Cada gráfica incluye etiquetas directas, leyenda cuando hay 2 series y una vista de tabla.
 */
import { cx } from '../common/ui';

export interface CompareRow {
  label: string;
  initial?: number;
  current: number;
  target?: number;
}

function TableView({ caption, columns, rows }: { caption: string; columns: string[]; rows: (string | number)[][] }) {
  return (
    <details className="mt-3 text-xs">
      <summary className="cursor-pointer font-bold text-[#0038FF]">Ver datos en tabla</summary>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>{columns.map((c) => <th key={c} scope="col" className="border-b border-slate-200 px-2 py-1.5 font-bold text-slate-600">{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>{r.map((cell, j) => <td key={j} className="border-b border-slate-100 px-2 py-1.5 text-[#0F172A]">{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/** Barras horizontales por competencia: inicial vs actual, con marca de meta. */
export function CompareBars({ rows, title }: { rows: CompareRow[]; title: string }) {
  const hasInitial = rows.some((r) => r.initial !== undefined);
  return (
    <figure>
      <figcaption className="sr-only">{title}</figcaption>
      <div className="mb-3 flex flex-wrap gap-4 text-[11px] font-semibold text-slate-600" aria-hidden="true">
        {hasInitial && <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#0D9488]" />Inicial</span>}
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#0038FF]" />Actual</span>
        {rows.some((r) => r.target !== undefined) && <span className="inline-flex items-center gap-1.5"><span className="h-3 w-0.5 bg-[#0F172A]" />Meta del cargo</span>}
      </div>
      <ul className="space-y-3.5">
        {rows.map((r) => (
          <li key={r.label}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-bold text-[#0F172A]">{r.label}</span>
              <span className="text-slate-500">
                {hasInitial && r.initial !== undefined && <>{r.initial}% → </>}
                <strong className="text-[#0F172A]">{r.current}%</strong>
                {r.target !== undefined && <> · meta {r.target}%</>}
              </span>
            </div>
            <div className="relative space-y-0.5" title={`${r.label}: actual ${r.current}%${r.initial !== undefined ? `, inicial ${r.initial}%` : ''}${r.target !== undefined ? `, meta ${r.target}%` : ''}`}>
              {hasInitial && (
                <div className="h-2 rounded-full bg-[#F1F5F9]">
                  <div className="h-full rounded-full bg-[#0D9488]" style={{ width: `${r.initial ?? 0}%` }} />
                </div>
              )}
              <div className="h-2 rounded-full bg-[#F1F5F9]">
                <div className="h-full rounded-full bg-[#0038FF]" style={{ width: `${r.current}%` }} />
              </div>
              {r.target !== undefined && (
                <span className="absolute -bottom-0.5 -top-0.5 w-0.5 rounded bg-[#0F172A]" style={{ left: `${r.target}%` }} aria-hidden="true" />
              )}
            </div>
          </li>
        ))}
      </ul>
      <TableView
        caption={title}
        columns={['Competencia', ...(hasInitial ? ['Inicial'] : []), 'Actual', 'Meta', 'Brecha actual']}
        rows={rows.map((r) => [
          r.label,
          ...(hasInitial ? [r.initial !== undefined ? `${r.initial}%` : '—'] : []),
          `${r.current}%`,
          r.target !== undefined ? `${r.target}%` : '—',
          r.target !== undefined ? `${r.current - r.target} pts` : '—',
        ])}
      />
    </figure>
  );
}

/** Barras horizontales de una sola serie (porcentajes o conteos). */
export function SimpleBars({
  rows,
  title,
  unit = '%',
  max,
  tone = 'brand',
}: {
  rows: { label: string; value: number; hint?: string }[];
  title: string;
  unit?: string;
  max?: number;
  tone?: 'brand' | 'teal' | 'amber';
}) {
  const top = max ?? Math.max(1, ...rows.map((r) => r.value));
  const fill = { brand: 'bg-[#0038FF]', teal: 'bg-[#0D9488]', amber: 'bg-amber-500' }[tone];
  return (
    <figure>
      <figcaption className="sr-only">{title}</figcaption>
      <ul className="space-y-2.5">
        {rows.map((r) => (
          <li key={r.label} title={`${r.label}: ${r.value}${unit}`}>
            <div className="mb-1 flex items-center justify-between gap-2 text-xs">
              <span className="truncate font-semibold text-[#0F172A]">{r.label}</span>
              <span className="shrink-0 font-bold text-[#0F172A]">
                {r.value}{unit}{r.hint && <span className="font-normal text-slate-500"> · {r.hint}</span>}
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#F1F5F9]">
              <div className={cx('h-full rounded-full', fill)} style={{ width: `${Math.min(100, (r.value / top) * 100)}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <TableView caption={title} columns={['Elemento', 'Valor']} rows={rows.map((r) => [r.label, `${r.value}${unit}`])} />
    </figure>
  );
}
