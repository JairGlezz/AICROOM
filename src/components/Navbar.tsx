import React, { useState } from 'react';
import { Menu, X, Sparkles, ArrowRight } from 'lucide-react';
import { AicroomLogo } from './AicroomLogo';
import { Link } from '../routes/router';

interface NavbarProps {
  onOpenPilotModal: () => void;
  isScrolled: boolean;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'propuesta', href: '#propuesta', label: 'Propuesta' },
  { id: 'evidencia', href: '#evidencia', label: 'Evidencia y Mercado' },
  { id: 'diagnostico', href: '#diagnostico', label: 'Diagnóstico IA (Demo)' },
  { id: 'catalogo', href: '#catalogo', label: 'Catálogo de Capacitación' },
  { id: 'modelo', href: '#modelo', label: 'Modelo y Privacidad' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPilotModal,
  isScrolled,
  activeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled ? 'px-3 pt-3 sm:px-6' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`relative mx-auto overflow-hidden transition-all duration-300 ${
          isScrolled
            ? 'max-w-7xl rounded-2xl border border-slate-200/90 surface-glass shadow-xl shadow-slate-900/[0.06]'
            : 'max-w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            isScrolled ? 'h-16' : 'h-[76px]'
          }`}
        >
          <a
            href="#propuesta"
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0038FF]"
            aria-label="AICROOM Inicio"
          >
            <AicroomLogo size={isScrolled ? 'sm' : 'md'} />
          </a>

          <nav
            className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-[#F8FAFC]/80 p-1 xl:flex"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-all ${
                    isActive
                      ? 'bg-white text-[#0038FF] shadow-xs ring-1 ring-slate-200/70'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Link to="/acceso" className="rounded-lg px-2 py-2 text-[13px] font-bold text-[#0038FF] hover:bg-[#EFF6FF]">
              Explorar plataforma
            </Link>
            <a
              href="#diagnostico"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0F172A] transition-all hover:border-[#0038FF]/40 hover:bg-[#EFF6FF] hover:text-[#0038FF]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#0038FF]" />
              Probar Diagnóstico IA
            </a>
            <button
              type="button"
              onClick={onOpenPilotModal}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0038FF] px-4 py-2 text-[13px] font-semibold text-white shadow-sm shadow-[#0038FF]/25 transition-all hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0038FF]"
            >
              Agendar Piloto
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 xl:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Native CSS Scroll-Driven Reading Progress Indicator */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#0038FF] via-[#1D4ED8] to-[#3B82F6]"
        />

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 xl:hidden">
            <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    activeSection === link.id
                      ? 'bg-[#EFF6FF] text-[#0038FF]'
                      : 'text-slate-700 hover:bg-[#F8FAFC]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
              <Link
                to="/acceso"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl bg-[#EFF6FF] px-4 py-2.5 text-center text-sm font-bold text-[#0038FF]"
              >
                Explorar plataforma
              </Link>
              <a
                href="#diagnostico"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A]"
              >
                <Sparkles className="h-4 w-4 text-[#0038FF]" />
                Probar Diagnóstico IA
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPilotModal();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0038FF] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Agendar Piloto
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
