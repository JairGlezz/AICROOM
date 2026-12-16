import { useMemo, useState } from 'react';
import { ArrowRight, BrainCircuit, ShieldAlert, UserRound, UsersRound } from 'lucide-react';
import { AicroomLogo } from '../components/AicroomLogo';
import { AicroomBot } from '../components/AicroomBot';
import { BTN_PRIMARY, BTN_SECONDARY, Card, INPUT, LABEL } from '../components/common/ui';
import { useDemo } from '../context/DemoContext';
import { Link, navigate } from '../routes/router';
import { readPendingDiagnostic } from '../services/storageService';
import { isComplete, scoreDiagnostic } from '../services/diagnosticService';
import type { AccessProfile } from '../types/domain';

export function AccessPage({ required }: { required?: AccessProfile }) {
  const { state, choose } = useDemo();
  const [pending] = useState(readPendingDiagnostic);
  const [leaderId, setLeaderId] = useState(state.session.activeLeaderId);
  const [importPending, setImportPending] = useState(true);
  const pendingResult = useMemo(
    () => (pending && isComplete(pending.answers) ? scoreDiagnostic(pending.answers, pending.role) : null),
    [pending],
  );

  const enter = (profile: AccessProfile) => {
    choose(profile, leaderId, profile === 'leader' && importPending && pending ? pending : undefined);
    navigate(profile === 'leader' ? '/app' : '/rh');
  };

  return (
    <main className="min-h-screen bg-white bg-blueprint-grid px-4 py-8 text-[#0F172A] sm:py-14">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="Volver a la página comercial de AICROOM" className="inline-flex rounded">
            <AicroomLogo size="md" />
          </Link>
          <Link to="/" className={BTN_SECONDARY}>Volver al sitio</Link>
        </div>

        <div className="flex items-start gap-4">
          <AicroomBot size={44} variant="cobalt-circle" mood="happy" className="hidden sm:inline-flex" />
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0038FF]">Fábrica de Talento · Demostración</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Construye y potencia líderes de alto impacto</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Elige un perfil para explorar la plataforma. Es un acceso demostrativo con personas y empresa ficticias:
              no es un inicio de sesión ni un control de permisos.
            </p>
          </div>
        </div>

        {required && (
          <p role="status" className="rounded-xl border border-[#0038FF]/20 bg-[#EFF6FF] px-4 py-3 text-sm text-[#0F172A]">
            Para entrar a esta sección elige el perfil de {required === 'leader' ? 'Formación de líderes' : 'Monitoreo de progreso'}.
          </p>
        )}

        {pending && pendingResult && (
          <Card className="border-[#0038FF]/30">
            <div className="flex items-start gap-3">
              <BrainCircuit className="mt-0.5 h-5 w-5 shrink-0 text-[#0038FF]" aria-hidden="true" />
              <div className="space-y-2">
                <p className="text-sm font-extrabold">Tienes un diagnóstico del simulador comercial</p>
                <p className="text-xs leading-relaxed text-slate-600">
                  Cargo evaluado: <strong>{pending.role}</strong> · Preparación global: <strong>{pendingResult.overallScore}%</strong> ·
                  Brechas críticas: <strong>{pendingResult.priorityItems.length}</strong>. Si lo importas, reemplaza el diagnóstico del
                  líder demo elegido y genera su ruta «Tu sendero».
                </p>
                <label className="flex items-center gap-2 text-xs font-semibold">
                  <input type="checkbox" checked={importPending} onChange={(e) => setImportPending(e.target.checked)} className="h-4 w-4 accent-[#0038FF]" />
                  Usar este diagnóstico al entrar como líder de área
                </label>
              </div>
            </div>
          </Card>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="flex flex-col gap-4">
            <UserRound className="h-9 w-9 rounded-xl bg-[#EFF6FF] p-2 text-[#0038FF]" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-extrabold">Formación de líderes</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Diagnóstico, Tu sendero, capacitaciones, retos prácticos, progreso, comunidad y asistente.
              </p>
            </div>
            <label className="block">
              <span className={LABEL}>Líder demo</span>
              <select className={`${INPUT} mt-1.5`} value={leaderId} onChange={(e) => setLeaderId(e.target.value)}>
                {state.leaders.map((l) => (
                  <option key={l.id} value={l.id}>{l.name} · {l.role} · {l.department}</option>
                ))}
              </select>
            </label>
            <button type="button" className={`${BTN_PRIMARY} mt-auto`} onClick={() => enter('leader')}>
              Entrar como líder de área <ArrowRight className="h-4 w-4" />
            </button>
          </Card>
          <Card className="flex flex-col gap-4">
            <UsersRound className="h-9 w-9 rounded-xl bg-[#EFF6FF] p-2 text-[#0038FF]" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-extrabold">Monitoreo de progreso</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Indicadores del equipo, mapa de calor de competencias, perfiles individuales, asignaciones y reportes.
              </p>
            </div>
            <button type="button" className={`${BTN_PRIMARY} mt-auto`} onClick={() => enter('hr')}>
              Entrar como administrador de progreso <ArrowRight className="h-4 w-4" />
            </button>
          </Card>
        </div>

        <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-500">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Los datos se guardan solo en este navegador (localStorage) y no se envían a ningún servidor. No captures información real de
          colaboradores: esta versión no es un almacenamiento seguro para evaluaciones reales.
        </p>
      </div>
    </main>
  );
}
