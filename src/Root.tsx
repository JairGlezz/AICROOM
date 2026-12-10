import { lazy, Suspense } from 'react';
import App from './App';
import { RouterProvider, useLocation } from './routes/router';
import { NotFoundPage } from './pages/NotFoundPage';
import { LoadingScreen } from './components/common/LoadingScreen';

// La plataforma se carga bajo demanda para no aumentar el peso de la landing comercial.
const PlatformRoutes = lazy(() => import('./routes/PlatformRoutes'));

function RouteSwitch() {
  const { pathname } = useLocation();

  if (pathname === '/') return <App />;

  if (pathname === '/acceso' || /^\/(app|rh)(\/|$)/.test(pathname)) {
    return (
      <Suspense fallback={<LoadingScreen />}>
        <PlatformRoutes />
      </Suspense>
    );
  }

  return <NotFoundPage />;
}

export function Root() {
  return (
    <RouterProvider>
      <RouteSwitch />
    </RouterProvider>
  );
}
