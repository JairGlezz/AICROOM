# Informe de implementación · AICROOM Fábrica de Talento (prototipo)

Fecha: diciembre de 2026 · Alcance: prototipo demostrativo navegable, sin backend.

## 1. Resumen

La landing comercial se conserva y ahora convive con una plataforma demostrativa en `/app` (líder) y `/rh`
(Recursos Humanos). La plataforma reutiliza el motor de diagnóstico existente, agrega 6 capacitaciones completas
(24 módulos, 96 temas, 24 retos, 24 recursos, 30 guiones de video) y persiste todo en el navegador.

## 2. Qué se reutilizó, amplió e implementó

| Tipo | Elemento |
|---|---|
| Reutilizado sin cambios | `RadarChart`, `AccessibleDialog`, `AicroomBot`, `AicroomLogo`, `SlideReveal`, tokens de diseño, formulario FormSubmit, aliados, precio del piloto, animaciones |
| Ampliado | `aicroomData.ts` (ids de opción, `name`, etiquetas centralizadas, tabla de correspondencia), simulador (usa el servicio y permite pasar a la plataforma), Navbar y Hero (botón "Explorar plataforma"), Hero e Iceberg (títulos centralizados, mismo texto visible) |
| Extraído | Motor de diagnóstico → `services/diagnosticService.ts` (mismas reglas; verificado en 729 combinaciones × 4 cargos) |
| Nuevo | Router, selección de perfil, layout, inicio, catálogo, aula, recursos, retos, calendario, notificaciones, diagnóstico/reevaluación, Tu sendero, progreso, foros, asistente, perfil, panel RH, líderes, asignaciones, capacitaciones RH, reportes |

## 3. Archivos

**Modificados:** `package.json` (script `test`), `src/main.tsx`, `src/index.css` (estilos de impresión al final),
`src/data/aicroomData.ts`, `src/components/AiDiagnosticSimulator.tsx`, `HeroSection.tsx`, `MarketAndIcebergSection.tsx`, `Navbar.tsx`.

**Nuevos:** `.gitignore`, `README.md`, `scripts/run-tests.mjs`, `tests/*`, `documentacion/INFORME_IMPLEMENTACION.md`,
`documentacion/LIMPIEZA_REPOSITORIO.md` y en `src/`: `Root.tsx`, `routes/`, `context/`, `layouts/`, `pages/`,
`services/`, `types/`, `components/common/`, `components/charts/`, `data/training/`, `data/trainingContent.ts`,
`data/demoData.ts`, `data/videoSources.ts`.

**Dependencias nuevas:** ninguna. Se escribió un router mínimo en lugar de React Router porque `node_modules/`
está versionado en git y cualquier instalación modificaría miles de archivos rastreados.

## 4. Pruebas

`npm test` → 33 pruebas, 33 aprobadas:

- Paridad del diagnóstico con el algoritmo original (729 combinaciones × 4 cargos) y perfiles de prueba.
- Contenido: 6 cursos, 24 módulos, 96 temas, 24 retos, 30 guiones, referencias a recursos válidas.
- Servicios: progreso, flujo de estados de retos, Tu sendero sin duplicados, reevaluación, recordatorios
  sin duplicar, avisos a RH, filtros y ranking de RH, intenciones del asistente, validación del almacenamiento.
- Renderizado en Node de las 17 pantallas y la página 404 (prueba de humo; no sustituye la revisión visual).

`tsc` sin errores y `npm run build` exitoso. La compilación reescribe `dist/` (versionado); se restauró para no
dejar cambios no solicitados.

**No verificado en navegador** en esta sesión (no había un navegador disponible): revisión visual, responsive real,
impresión y descargas. Ver §9.

## 5. Operativo vs. simulado

| Realmente operativo (en el navegador) | Simulado o demostrativo |
|---|---|
| Diagnóstico y reevaluación con el motor original | La "IA" del diagnóstico: son reglas de puntuación, no un modelo |
| Progreso calculado con temas completados | Asistente: reglas y contenido predefinido (rotulado así) |
| Programación, ejecución y registro de retos | Perfiles de acceso: selección demo, no autenticación ni permisos |
| Calendario y notificaciones internas basadas en eventos | Empresa, líderes y publicaciones iniciales del foro: ficticios |
| Asignaciones de RH reflejadas en Tu sendero | Foro: local, no multiusuario |
| Filtros, mapa de calor, ranking y reportes con la misma fuente | Videos: guiones y cápsulas de diapositivas, sin MP4 |
| Descargas TXT/CSV de recursos y CSV de reportes; vista imprimible (guardar como PDF desde el navegador) | Evidencias de retos: solo texto, no se suben archivos |

El puntaje de una competencia **nunca** sube por completar contenido; solo cambia con una reevaluación registrada.

## 6. Videos pendientes de producción (30)

Cada uno tiene guion con escenas, narración y texto en pantalla en `src/data/training/*.ts`:

- Presentación de capacitación (6): `video-conoce_equipo`, `video-delegacion`, `video-empatia`, `video-trabajo_equipo`,
  `video-liderazgo_estrategico`, `video-comunicacion_asertiva`.
- Módulos (24): `video-<curso>-m1` a `video-<curso>-m4` para cada una de las 6 capacitaciones.

Para publicarlos, agrega la URL en `src/data/videoSources.ts`. El entorno ofrece un conector de Figma (Weave) con
modelos generativos, pero no se usó: requiere autorización, tiene costo y publicaría contenido fuera del proyecto.

## 7. Limitaciones y riesgos

- `node_modules/` y `dist/` siguen versionados (ver `documentacion/LIMPIEZA_REPOSITORIO.md`). El `.gitignore` nuevo solo evita archivos nuevos.
- localStorage: sin cifrado ni control de acceso, ~5 MB, se pierde al limpiar el navegador y no se comparte entre dispositivos.
- Las rutas profundas requieren reescritura a `index.html` en el hosting.
- El correo de contacto sigue escrito en el código (FormSubmit). Conviene moverlo a `VITE_PILOT_FORM_ENDPOINT`.
- El diagnóstico tiene 6 escenarios de 3 opciones: herramienta demostrativa, no psicométrica.
- La landing no tiene aviso de privacidad ni casilla de consentimiento aunque menciona la LFPDPPP.

## 8. Requisitos para producción

**Backend y API:** servicio con endpoints por entidad del modelo (`types/domain.ts`), validación en servidor,
registros de auditoría. Los servicios puros de `src/services/` pueden moverse al servidor casi sin cambios.

**Autenticación y permisos:** proveedor de identidad (sesión segura, recuperación de cuenta), roles por empresa
(administrador de empresa/RH, líder, consultor AICROOM) y aislamiento multiempresa en cada consulta.

**Base de datos:** relacional (empresas, usuarios, líderes, diagnósticos con respuestas, asignaciones, progreso por
tema, ejecuciones de retos con historial, foros, notificaciones), con respaldos y cifrado en reposo.

**IA real:** implementar `AssistantProvider` (`services/assistant/assistant.ts`) en el backend; las claves nunca
en el navegador; registrar prompts y respuestas; límites de uso; revisión humana de recomendaciones sensibles.

**Privacidad (LFPDPPP):** aviso de privacidad publicado, consentimiento explícito antes de evaluar, procedimiento
ARCO, minimización de datos, plazos de conservación y contrato de encargado con cada empresa cliente.

## 9. Pendiente

Ver la lista al final de la conversación de implementación y la sección "Pendiente" del mensaje de entrega.
