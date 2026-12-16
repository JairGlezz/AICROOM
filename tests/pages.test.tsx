/**
 * Prueba de humo: renderiza en Node cada pantalla de la plataforma con los datos demo
 * para detectar errores de ejecución (no reemplaza la revisión visual en navegador).
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { DemoProvider } from '../src/context/DemoContext';
import { PlatformLayout } from '../src/layouts/PlatformLayout';
import { AccessPage } from '../src/pages/AccessPage';
import { CatalogPage, CoursePage, Dashboard, ModulePage } from '../src/pages/platform/LearningPages';
import { CalendarPage, ChallengesPage } from '../src/pages/platform/PracticePages';
import { DiagnosticPage, PathPage, ProfilePage, ProgressPage } from '../src/pages/platform/GrowthPages';
import { AssistantPage, ForumPage } from '../src/pages/platform/CommunityPages';
import { HrCoursesPage, HrDashboard, HrLeaderDetail, HrLeadersPage, HrReportsPage } from '../src/pages/hr/HrPages';

const render = (node: ReactNode) => renderToString(<DemoProvider>{node}</DemoProvider>);

const LEADER_PAGES: [string, ReactNode, RegExp][] = [
  ['inicio', <Dashboard />, /Hola/],
  ['diagnóstico', <DiagnosticPage />, /Diagnóstico de habilidades/],
  ['sendero', <PathPage />, /Tu ruta personalizada/],
  ['catálogo', <CatalogPage />, /Capacitaciones/],
  ['capacitación', <CoursePage id="delegacion" />, /Cómo delegar de manera clara/],
  ['módulo', <ModulePage courseId="delegacion" moduleId="delegacion-m2" />, /Asignación efectiva/],
  ['retos', <ChallengesPage />, /Mis retos prácticos/],
  ['calendario', <CalendarPage />, /Tus compromisos de práctica/],
  ['progreso', <ProgressPage />, /Mi progreso/],
  ['foros', <ForumPage />, /Foros por capacitación/],
  ['asistente', <AssistantPage />, /basado en reglas/],
  ['perfil', <ProfilePage />, /Perfil del líder/],
];

const HR_PAGES: [string, ReactNode, RegExp][] = [
  ['panel RH', <HrDashboard />, /Mapa de calor/],
  ['líderes', <HrLeadersPage />, /Líderes del programa/],
  ['detalle líder', <HrLeaderDetail id="lider-1" />, /Ruta de aprendizaje/],
  ['capacitaciones RH', <HrCoursesPage />, /Asignación múltiple/],
  ['reportes', <HrReportsPage />, /Reporte general de formación/],
];

for (const [name, node, expected] of LEADER_PAGES) {
  test(`renderiza la pantalla del líder: ${name}`, () => {
    const html = render(<PlatformLayout profile="leader">{node}</PlatformLayout>);
    assert.match(html, expected);
    assert.match(html, /Modo demostración/);
  });
}

for (const [name, node, expected] of HR_PAGES) {
  test(`renderiza la pantalla de RH: ${name}`, () => {
    assert.match(render(<PlatformLayout profile="hr">{node}</PlatformLayout>), expected);
  });
}

test('renderiza la selección de perfil demostrativo', () => {
  const html = render(<AccessPage />);
  assert.match(html, /Formación de líderes/);
  assert.match(html, /Entrar como líder de área/);
  assert.match(html, /Monitoreo de progreso/);
  assert.match(html, /Entrar como administrador de progreso/);
  assert.match(html, /no es un inicio de sesión/);
});

test('una capacitación o líder inexistente muestra la página 404', () => {
  assert.match(render(<CoursePage id="no-existe" />), /Página no encontrada/);
  assert.match(render(<HrLeaderDetail id="no-existe" />), /Página no encontrada/);
});
