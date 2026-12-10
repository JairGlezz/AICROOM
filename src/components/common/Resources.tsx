import { useState } from 'react';
import { AccessibleDialog } from '../AccessibleDialog';
import { getResource } from '../../data/trainingContent';
import { downloadFile, toCsv } from '../../services/downloadService';
import { BTN_SECONDARY } from './ui';
import type { EducationalResource } from '../../types/domain';

export function Resources({ ids }: { ids: string[] }) {
  const [selected, setSelected] = useState<EducationalResource>();
  const lines = selected?.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.items ?? []),
    ...(s.checklist ?? []).map((item) => '□ ' + item), ...(s.table ? [s.table.columns.join(' | '), ...s.table.rows.map((row) => row.join(' | '))] : [])]) ?? [];
  return <section className="space-y-2">
    <h3 className="font-bold">Recursos</h3>
    <div className="flex flex-wrap gap-2">{ids.map(getResource).map((resource) => resource && <button key={resource.id} className={BTN_SECONDARY} onClick={() => setSelected(resource)}>{resource.title}</button>)}</div>
    <AccessibleDialog open={Boolean(selected)} onClose={() => setSelected(undefined)} title={selected?.title ?? ''}>
      {selected && <div className="print-area space-y-4">
        <h3 className="hidden print:block">{selected.title}</h3><p>{selected.description}</p>
        {selected.sections.map((section) => <section key={section.heading} className="space-y-2">
          <h4 className="font-bold">{section.heading}</h4>
          {section.paragraphs?.map((line) => <p key={line}>{line}</p>)}
          {section.items && <ul className="list-disc pl-5">{section.items.map((line) => <li key={line}>{line}</li>)}</ul>}
          {section.checklist && <ul>{section.checklist.map((line) => <li key={line}><label><input type="checkbox" /> {line}</label></li>)}</ul>}
          {section.table && <div className="overflow-auto"><table className="w-full text-left"><thead><tr>{section.table.columns.map((col) => <th className="border p-2" key={col}>{col}</th>)}</tr></thead>
            <tbody>{section.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td className="border p-2" key={j}>{cell}</td>)}</tr>)}</tbody></table></div>}
        </section>)}
        <div className="flex flex-wrap gap-2 print:hidden">
          <button className={BTN_SECONDARY} onClick={() => downloadFile(selected.id + '.txt', [selected.title, ...lines].join('\r\n'), 'text/plain;charset=utf-8')}>Descargar TXT</button>
          <button className={BTN_SECONDARY} onClick={() => downloadFile(selected.id + '.csv', toCsv(selected.sections.flatMap((section) => [[section.heading], ...(section.table ? [section.table.columns, ...section.table.rows] : [...(section.paragraphs ?? []), ...(section.items ?? []), ...(section.checklist ?? [])].map((line) => [line]) )])), 'text/csv;charset=utf-8')}>Descargar CSV</button>
          <button className={BTN_SECONDARY} onClick={() => window.print()}>Imprimir</button>
        </div>
      </div>}
    </AccessibleDialog>
  </section>;
}
