import React from 'react';
import { AicroomLogo } from './AicroomLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-md space-y-2.5">
            <AicroomLogo size="sm" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#0038FF]">
              FÁBRICA DE TALENTO · Construye y potencia líderes de alto impacto
            </p>
            <p className="text-xs leading-relaxed text-slate-500">
              Líderes estratégicos como apuesta del crecimiento empresarial. Diagnóstico de
              habilidades blandas con Inteligencia Artificial y acompañamiento consultivo para
              MiPyMEs en México.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-600">
            <a href="#propuesta" className="hover:text-[#0038FF]">
              Propuesta
            </a>
            <a href="#evidencia" className="hover:text-[#0038FF]">
              Evidencia y Mercado
            </a>
            <a href="#diagnostico" className="hover:text-[#0038FF]">
              Diagnóstico IA
            </a>
            <a href="#catalogo" className="hover:text-[#0038FF]">
              Catálogo
            </a>
            <a href="#contacto" className="hover:text-[#0038FF]">
              Piloto y Contacto
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AICROOM. Todos los derechos reservados · Cumplimiento LFPDPPP.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.aicroom.com"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-600 hover:text-[#0038FF]"
            >
              www.aicroom.com
            </a>
            <a
              href="mailto:geovaniromero2025@gmail.com"
              className="font-medium text-slate-600 hover:text-[#0038FF]"
            >
              geovaniromero2025@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
