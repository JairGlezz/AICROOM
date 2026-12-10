import { AicroomBot } from '../AicroomBot';

export function LoadingScreen({ label = 'Cargando plataforma AICROOM…' }: { label?: string }) {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F8FAFC] text-center"
      role="status"
      aria-live="polite"
    >
      <AicroomBot size={48} variant="cobalt-circle" mood="thinking" />
      <p className="text-sm font-semibold text-slate-600">{label}</p>
    </div>
  );
}
