/**
 * Router mínimo basado en History API (sin dependencias).
 *
 * Se eligió en lugar de React Router porque `node_modules/` está versionado en git:
 * instalar un paquete modificaría miles de archivos rastreados. Cubre lo que necesita
 * la plataforma: rutas con parámetros, enlaces, navegación programática, botón atrás
 * y anclas de la landing (#propuesta, #contacto, …).
 */
import React, { createContext, useContext, useEffect, useState } from 'react';

interface LocationState {
  pathname: string;
  search: string;
  hash: string;
}

const readLocation = (): LocationState => ({
  pathname: window.location.pathname.replace(/\/+$/, '') || '/',
  search: window.location.search,
  hash: window.location.hash,
});

const NAV_EVENT = 'aicroom:navigate';

export function navigate(to: string, options: { replace?: boolean } = {}) {
  const current = window.location.pathname + window.location.search + window.location.hash;
  if (to === current) return;
  if (options.replace) window.history.replaceState(null, '', to);
  else window.history.pushState(null, '', to);
  window.dispatchEvent(new Event(NAV_EVENT));
}

const LocationContext = createContext<LocationState>({ pathname: '/', search: '', hash: '' });

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<LocationState>(readLocation);

  useEffect(() => {
    const update = () => setLocation(readLocation());
    window.addEventListener('popstate', update);
    window.addEventListener(NAV_EVENT, update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAV_EVENT, update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  // Al cambiar de ruta: ir al ancla si existe; si no, al inicio de la página.
  useEffect(() => {
    if (location.hash) {
      const id = decodeSegment(location.hash.slice(1));
      const timer = window.setTimeout(() => {
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
        document.getElementById(id)?.scrollIntoView({ behavior });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash]);

  return <LocationContext.Provider value={location}>{children}</LocationContext.Provider>;
}

function decodeSegment(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export const useLocation = () => useContext(LocationContext);

export function useSearchParam(name: string): string | null {
  const { search } = useLocation();
  return new URLSearchParams(search).get(name);
}

/** Compara un patrón tipo "/app/capacitaciones/:id" con una ruta. */
export function matchPath(pattern: string, pathname: string): Record<string, string> | null {
  const p = pattern.split('/').filter(Boolean);
  const a = pathname.split('/').filter(Boolean);
  if (p.length !== a.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < p.length; i += 1) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeSegment(a[i]);
    else if (p[i] !== a[i]) return null;
  }
  return params;
}

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, onClick, target, ...rest },
  ref,
) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      target === '_blank' ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };
  return <a ref={ref} href={to} target={target} onClick={handleClick} {...rest} />;
});
