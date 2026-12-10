/**
 * Persistencia local versionada para la demostración.
 *
 * IMPORTANTE: localStorage solo se usa con datos ficticios. No es un almacenamiento
 * seguro para evaluaciones reales de personas (no cifra, no controla accesos y cualquier
 * script del mismo origen puede leerlo).
 */
import type { DemoState, PendingDiagnostic } from '../types/domain';

export const SCHEMA_VERSION = 1;
export const STATE_KEY = 'aicroom.demo.state';
export const PENDING_DIAGNOSTIC_KEY = 'aicroom.demo.pendingDiagnostic';

export type LoadResult =
  | { status: 'ok'; state: DemoState }
  | { status: 'empty' }
  | { status: 'invalid'; reason: string };

const ARRAY_FIELDS: (keyof DemoState)[] = [
  'leaders',
  'diagnostics',
  'assignments',
  'lessonProgress',
  'taskExecutions',
  'notifications',
  'forumPosts',
];

/** Valida la forma mínima del estado. Devuelve un motivo si no es válido. */
export function validateState(value: unknown): string | null {
  if (!value || typeof value !== 'object') return 'El estado guardado no es un objeto.';
  const v = value as Partial<DemoState>;
  if (v.schemaVersion !== SCHEMA_VERSION) {
    return `Versión de esquema ${String(v.schemaVersion)} distinta a la actual (${SCHEMA_VERSION}).`;
  }
  for (const field of ARRAY_FIELDS) {
    if (!Array.isArray(v[field])) return `El campo "${field}" no es una lista.`;
  }
  if (!v.session || typeof v.session.activeLeaderId !== 'string') return 'Sesión inválida.';
  if (!v.company || typeof v.company.name !== 'string') return 'Empresa inválida.';
  if (!v.lastVisited || typeof v.lastVisited !== 'object') return 'Último acceso inválido.';
  if (!v.leaders!.some((l) => l.id === v.session!.activeLeaderId)) {
    return 'El líder activo no existe.';
  }
  return null;
}

function safeStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadState(storage: Storage | null = safeStorage()): LoadResult {
  if (!storage) return { status: 'empty' };
  let raw: string | null;
  try {
    raw = storage.getItem(STATE_KEY);
  } catch {
    return { status: 'invalid', reason: 'No fue posible leer el almacenamiento local.' };
  }
  if (!raw) return { status: 'empty' };
  try {
    const parsed: unknown = JSON.parse(raw);
    const reason = validateState(parsed);
    return reason ? { status: 'invalid', reason } : { status: 'ok', state: parsed as DemoState };
  } catch {
    return { status: 'invalid', reason: 'Los datos guardados están dañados (JSON inválido).' };
  }
}

/** Guarda el estado; devuelve un mensaje de error si falla (p. ej. cuota llena). */
export function saveState(state: DemoState, storage: Storage | null = safeStorage()): string | null {
  if (!storage) return 'El navegador no permite almacenamiento local.';
  try {
    storage.setItem(STATE_KEY, JSON.stringify(state));
    return null;
  } catch {
    return 'No se pudieron guardar los cambios en este navegador (almacenamiento lleno o bloqueado).';
  }
}

export function clearState(storage: Storage | null = safeStorage()) {
  try {
    storage?.removeItem(STATE_KEY);
    storage?.removeItem(PENDING_DIAGNOSTIC_KEY);
  } catch {
    /* sin acción: el almacenamiento no está disponible */
  }
}

export function savePendingDiagnostic(pending: PendingDiagnostic) {
  try {
    safeStorage()?.setItem(PENDING_DIAGNOSTIC_KEY, JSON.stringify(pending));
  } catch {
    /* si falla, el usuario simplemente no traslada su resultado */
  }
}

export function readPendingDiagnostic(): PendingDiagnostic | null {
  try {
    const raw = safeStorage()?.getItem(PENDING_DIAGNOSTIC_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingDiagnostic;
    if (!parsed || typeof parsed.role !== 'string' || typeof parsed.answers !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearPendingDiagnostic() {
  try {
    safeStorage()?.removeItem(PENDING_DIAGNOSTIC_KEY);
  } catch {
    /* sin acción */
  }
}
