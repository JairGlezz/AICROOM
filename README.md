# AICROOM · Fábrica de Talento

Landing comercial de AICROOM más un **prototipo demostrativo** de plataforma de capacitación en liderazgo para MiPyMEs:
diagnóstico, ruta personalizada ("Tu sendero"), 6 capacitaciones con contenido, retos prácticos ("Aprende y Ejecuta"),
calendario, notificaciones internas, comunidad, asistente basado en reglas y panel de Recursos Humanos con reportes.

> Todo lo que hay dentro de `/app` y `/rh` usa **datos ficticios guardados en el navegador** (localStorage).
> No hay backend, autenticación real ni IA conectada. No uses datos reales de colaboradores.

## Requisitos

- Node.js 20 o superior (probado con Node 24).
- Las dependencias ya están en `node_modules/` (está versionado). Si falta algo: `npm install`.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo (Vite) en `http://localhost:5173` |
| `npm test` | Pruebas (`node:test` + esbuild de Vite, sin dependencias nuevas) |
| `npm run build` | Revisión de tipos y compilación de producción en `dist/` |
| `npm run preview` | Sirve la compilación de `dist/` |

## Rutas

| Ruta | Pantalla |
|---|---|
| `/` | Landing comercial (anclas `#propuesta`, `#evidencia`, `#diagnostico`, `#catalogo`, `#modelo`, `#contacto`) |
| `/acceso` | Selección de perfil demostrativo (Líder o Recursos Humanos) |
| `/app` | Inicio del líder |
| `/app/diagnostico` | Diagnóstico y reevaluación |
| `/app/sendero` | Tu sendero |
| `/app/capacitaciones` · `/:id` · `/:id/:moduloId` | Catálogo, capacitación y aula (temas) |
| `/app/retos` | Aprende y Ejecuta (retos prácticos) |
| `/app/calendario` | Calendario de aprendizaje |
| `/app/progreso` | Evolución en 3 dimensiones |
| `/app/foros` | Comunidad (local) |
| `/app/asistente` | Asistente basado en reglas |
| `/app/perfil` | Perfil del líder |
| `/rh` · `/rh/lideres` · `/rh/lideres/:id` · `/rh/capacitaciones` · `/rh/reportes` | Panel de Recursos Humanos |

**Producción:** el enrutamiento usa la History API. El hosting debe reescribir cualquier ruta a `index.html`
(en `vite dev` y `vite preview` ya funciona). Ejemplo para Vercel: `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`.

## Guion de demostración (10 minutos)

1. En `/`, prueba **Diagnóstico IA (Demo)** y usa "Técnico ascendido". Analiza el perfil.
2. En los resultados pulsa **Continuar en la plataforma con este diagnóstico**.
3. En `/acceso` deja marcada la importación y entra como **Líder**.
4. Revisa el inicio, **Tu sendero** y abre la primera capacitación.
5. Recorre un tema: cápsula del video (pendiente de producción), contenido, ejemplo, recursos (descargar TXT/CSV o imprimir). Marca los 4 temas como revisados.
6. En **Aprende y Ejecuta** abre el reto sugerido: prográmalo, inícialo y registra su ejecución (marca "Necesito apoyo" para ver el aviso en RH).
7. Revisa **Calendario**, **Notificaciones** (campana) y **Mi progreso**.
8. Haz una **reevaluación** en Diagnóstico y compara resultados en Mi progreso.
9. Pregunta al **Asistente** "¿Qué habilidad debo fortalecer?".
10. Cambia a **Recursos Humanos**: filtros y mapa de calor, abre un líder, asígnale una capacitación, revisa **Reportes** y exporta CSV.

Para empezar de cero: menú lateral → **Restablecer datos demo**.

## Estructura

```text
src/
├── App.tsx, main.tsx, Root.tsx      Landing (App) y router raíz (Root)
├── components/                      Componentes de la landing (sin cambios de diseño)
│   ├── common/                      UI reutilizable, VideoPlayer, Resources
│   └── charts/                      Gráficas sin dependencias
├── context/DemoContext.tsx          Estado compartido + persistencia
├── data/
│   ├── aicroomData.ts               Competencias, cargos, benchmarks, preguntas (fuente original)
│   ├── training/*.ts                Contenido de las 6 capacitaciones
│   ├── trainingContent.ts           Índice de cursos, recursos y retos
│   ├── demoData.ts                  Empresa y líderes ficticios
│   └── videoSources.ts              URLs de video cuando existan
├── layouts/PlatformLayout.tsx       Menú lateral, encabezado y notificaciones
├── pages/                           Acceso, plataforma del líder y RH
├── routes/                          Router mínimo y tabla de rutas
├── services/                        Lógica pura (diagnóstico, progreso, retos, RH, asistente, almacenamiento)
└── types/domain.ts                  Modelo de datos
tests/                               Pruebas de servicios, contenido y renderizado
```

## Agregar videos

Cada capacitación y módulo tiene un guion (`video-<curso>` y `video-<curso>-m<n>`). Cuando exista el video,
agrega su URL MP4 o enlace en `src/data/videoSources.ts`. Mientras tanto se muestra la cápsula de diapositivas.

Más detalle: [documentacion/INFORME_IMPLEMENTACION.md](documentacion/INFORME_IMPLEMENTACION.md).
