import type { ReactNode } from 'react';
import { DemoProvider, useDemo } from '../context/DemoContext';
import { PlatformLayout } from '../layouts/PlatformLayout';
import { AccessPage } from '../pages/AccessPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { CatalogPage, CoursePage, Dashboard, ModulePage } from '../pages/platform/LearningPages';
import { CalendarPage, ChallengesPage } from '../pages/platform/PracticePages';
import { DiagnosticPage, PathPage, ProfilePage, ProgressPage } from '../pages/platform/GrowthPages';
import { AssistantPage, ForumPage } from '../pages/platform/CommunityPages';
import { HrCoursesPage, HrDashboard, HrLeaderDetail, HrLeadersPage, HrReportsPage } from '../pages/hr/HrPages';
import { matchPath, useLocation } from './router';
import type { AccessProfile } from '../types/domain';

type Route = { pattern: string; profile: AccessProfile; render: (params: Record<string, string>) => ReactNode };

const ROUTES: Route[] = [
  { pattern: '/app', profile: 'leader', render: () => <Dashboard /> },
  { pattern: '/app/diagnostico', profile: 'leader', render: () => <DiagnosticPage /> },
  { pattern: '/app/sendero', profile: 'leader', render: () => <PathPage /> },
  { pattern: '/app/capacitaciones', profile: 'leader', render: () => <CatalogPage /> },
  { pattern: '/app/capacitaciones/:id', profile: 'leader', render: (p) => <CoursePage id={p.id} /> },
  { pattern: '/app/capacitaciones/:id/:moduloId', profile: 'leader', render: (p) => <ModulePage courseId={p.id} moduleId={p.moduloId} /> },
  { pattern: '/app/retos', profile: 'leader', render: () => <ChallengesPage /> },
  { pattern: '/app/calendario', profile: 'leader', render: () => <CalendarPage /> },
  { pattern: '/app/progreso', profile: 'leader', render: () => <ProgressPage /> },
  { pattern: '/app/foros', profile: 'leader', render: () => <ForumPage /> },
  { pattern: '/app/asistente', profile: 'leader', render: () => <AssistantPage /> },
  { pattern: '/app/perfil', profile: 'leader', render: () => <ProfilePage /> },
  { pattern: '/rh', profile: 'hr', render: () => <HrDashboard /> },
  { pattern: '/rh/lideres', profile: 'hr', render: () => <HrLeadersPage /> },
  { pattern: '/rh/lideres/:id', profile: 'hr', render: (p) => <HrLeaderDetail id={p.id} /> },
  { pattern: '/rh/capacitaciones', profile: 'hr', render: () => <HrCoursesPage /> },
  { pattern: '/rh/reportes', profile: 'hr', render: () => <HrReportsPage /> },
];

function Switch() {
  const { pathname } = useLocation();
  const { state } = useDemo();

  if (pathname === '/acceso') return <AccessPage />;

  for (const route of ROUTES) {
    const params = matchPath(route.pattern, pathname);
    if (!params) continue;
    // Selección de perfil demostrativa: no es un control de acceso seguro.
    if (state.session.accessProfile !== route.profile) return <AccessPage required={route.profile} />;
    return (
      <PlatformLayout key={route.profile} profile={route.profile}>
        {route.render(params)}
      </PlatformLayout>
    );
  }
  return <NotFoundPage />;
}

export default function PlatformRoutes() {
  return (
    <DemoProvider>
      <Switch />
    </DemoProvider>
  );
}
