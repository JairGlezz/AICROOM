import { ArrowLeft } from 'lucide-react';
import { Link } from '../routes/router';
import { AicroomBot } from '../components/AicroomBot';
import { AicroomLogo } from '../components/AicroomLogo';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-white bg-blueprint-grid px-4 text-center">
      <AicroomLogo size="md" />
      <AicroomBot size={56} variant="cobalt-circle" mood="idle" />
      <div>
        <h1 className="text-3xl font-extrabold text-[#0F172A]">Página no encontrada</h1>
        <p className="mt-2 text-sm text-slate-600">La dirección que buscas no existe en AICROOM.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-[#F8FAFC]"
        >
          <ArrowLeft className="h-4 w-4" />
          Ir al inicio
        </Link>
        <Link
          to="/acceso"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0038FF] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1D4ED8]"
        >
          Explorar plataforma
        </Link>
      </div>
    </main>
  );
}
