export type CompetencyKey =
  | 'conoce_equipo'
  | 'delegacion'
  | 'empatia'
  | 'trabajo_equipo'
  | 'liderazgo_estrategico'
  | 'comunicacion_asertiva';

/**
 * Tabla de correspondencia competencia evaluada → capacitación (verificada en el código):
 *
 * | CompetencyKey          | Pregunta | Código  | Capacitación solicitada por RH     |
 * |------------------------|----------|---------|------------------------------------|
 * | conoce_equipo          | q1       | MOD-01  | Conoce a tu equipo                 |
 * | delegacion             | q2       | MOD-02  | Cómo delegar de manera clara       |
 * | empatia                | q3       | MOD-03  | Empatizar                          |
 * | trabajo_equipo         | q4       | MOD-04  | Promueve el trabajo en equipo      |
 * | liderazgo_estrategico  | q5       | MOD-05  | Liderazgo estratégico y creativo   |
 * | comunicacion_asertiva  | q6       | MOD-06  | Comunicación asertiva              |
 *
 * La relación es 1:1 y semánticamente correcta, por lo que se conservan los identificadores,
 * las preguntas y los benchmarks. `title` (mayúsculas, usado por la landing) no se modifica;
 * `name` es la forma legible con acentos para la plataforma.
 */
export const COMPETENCY_KEYS: CompetencyKey[] = [
  'conoce_equipo',
  'delegacion',
  'empatia',
  'trabajo_equipo',
  'liderazgo_estrategico',
  'comunicacion_asertiva',
];

/** Etiquetas cortas usadas en gráficas radiales (antes duplicadas en Hero y simulador). */
export const COMPETENCY_RADAR_LABELS: Record<CompetencyKey, string> = {
  conoce_equipo: 'Equipo',
  delegacion: 'Delegación',
  empatia: 'Empatía',
  trabajo_equipo: 'Colaboración',
  liderazgo_estrategico: 'Estrategia',
  comunicacion_asertiva: 'Asertividad',
};

export interface CourseModule {
  id: CompetencyKey;
  code: string;
  /** Título comercial en mayúsculas (landing). */
  title: string;
  /** Nombre legible de la capacitación (plataforma). */
  name: string;
  shortLabel: string;
  duration: string;
  level: string;
  objective: string;
  summary: string;
  gapSolved: string;
  formats: string[];
  deliverables: string[];
  impactMetric: string;
}

export interface DiagnosticQuestion {
  id: string;
  competency: CompetencyKey;
  competencyLabel: string;
  scenario: string;
  options: {
    /** Identificador estable de la opción (p. ej. "q1-a"). */
    id: string;
    label: string;
    description: string;
    score: number; // 25 to 100
  }[];
}

export type LeaderRole =
  | 'Coordinador de Área'
  | 'Gerente Operativo'
  | 'Supervisor'
  | 'Director';

export const LEADER_ROLES: {
  id: LeaderRole;
  subtitle: string;
  teamRange: string;
  benchmark: Record<CompetencyKey, number>;
}[] = [
  {
    id: 'Coordinador de Área',
    subtitle: 'Enlace entre operación diaria y objetivos tácticos',
    teamRange: '5 a 15 colaboradores',
    benchmark: {
      conoce_equipo: 78,
      delegacion: 76,
      empatia: 75,
      trabajo_equipo: 82,
      liderazgo_estrategico: 70,
      comunicacion_asertiva: 80,
    },
  },
  {
    id: 'Gerente Operativo',
    subtitle: 'Responsable de productividad, metas de área y retención',
    teamRange: '15 a 60 colaboradores',
    benchmark: {
      conoce_equipo: 82,
      delegacion: 84,
      empatia: 78,
      trabajo_equipo: 82,
      liderazgo_estrategico: 82,
      comunicacion_asertiva: 84,
    },
  },
  {
    id: 'Supervisor',
    subtitle: 'Gestión directa en piso, seguimiento diario y clima inmediato',
    teamRange: '4 a 20 colaboradores',
    benchmark: {
      conoce_equipo: 80,
      delegacion: 74,
      empatia: 80,
      trabajo_equipo: 84,
      liderazgo_estrategico: 68,
      comunicacion_asertiva: 78,
    },
  },
  {
    id: 'Director',
    subtitle: 'Alineación estratégica, desarrollo de gerentes y cultura',
    teamRange: '30 a 250 colaboradores',
    benchmark: {
      conoce_equipo: 80,
      delegacion: 86,
      empatia: 80,
      trabajo_equipo: 80,
      liderazgo_estrategico: 90,
      comunicacion_asertiva: 88,
    },
  },
];

export const COURSES: CourseModule[] = [
  {
    id: 'conoce_equipo',
    code: 'MOD-01',
    title: 'CONOCE A TU EQUIPO',
    name: 'Conoce a tu equipo',
    shortLabel: 'Conocimiento del Equipo',
    duration: '4 semanas · 6 cápsulas',
    level: 'Base de Liderazgo',
    objective:
      'Brindar herramientas diagnósticas y de conversación 1 a 1 para identificar motivadores, fortalezas individuales, estilos de trabajo y señales tempranas de desmotivación o rotación.',
    summary:
      'Convierte la intuición en diagnóstico humano: aprende a leer el potencial real de cada integrante más allá de su desempeño técnico.',
    gapSolved:
      'Reduce el desajuste entre personas y responsabilidades, evitando salidas inesperadas por falta de reconocimiento o claridad de crecimiento.',
    formats: [
      'Microcápsulas en video de 8 a 12 minutos disponibles 24/7',
      'Guía práctica de sesiones 1 a 1 y mapa de motivadores del equipo',
      'Simulaciones guiadas con IA para lectura de señales de desgaste',
      'Seguimiento consultivo quincenal con agente de negocios AICROOM',
    ],
    deliverables: [
      'Matriz de fortalezas y potencial del equipo',
      'Protocolo mensual de conversaciones de desarrollo',
      'Indicador de riesgo temprano de rotación por área',
    ],
    impactMetric: 'Base para retener al 82% del talento que busca crecer dentro de la misma empresa.',
  },
  {
    id: 'delegacion',
    code: 'MOD-02',
    title: 'COMO DELEGAR DE MANERA CLARA',
    name: 'Cómo delegar de manera clara',
    shortLabel: 'Delegación Efectiva',
    duration: '3 semanas · 5 cápsulas',
    level: 'Gestión Operativa',
    objective:
      'Establecer marcos claros de asignación de responsabilidades, criterios de calidad, plazos y seguimiento sin caer en microgestión ni en abandono operativo.',
    summary:
      'Libera tiempo directivo y multiplica la autonomía del equipo con acuerdos verificables, responsables claros y seguimiento ágil.',
    gapSolved:
      'Elimina cuellos de botella en líderes promovidos desde áreas técnicas que siguen resolviendo tareas operativas por falta de confianza al delegar.',
    formats: [
      'Cápsulas prácticas con frameworks de delegación estructurada',
      'Plantillas descargables de acuerdos de entrega y matriz RACI simplificada',
      'Casos interactivos con IA para redactar instrucciones y KPIs sin ambigüedad',
      'Revisión de casos reales del área con facilitador consultivo',
    ],
    deliverables: [
      'Tablero de responsabilidades delegables vs. estratégicas',
      'Checklist de encargo claro (alcance, criterio de éxito y fecha)',
      'Ritual semanal de seguimiento de 15 minutos',
    ],
    impactMetric: 'Responde directamente a la demanda de metas claras y alcanzables identificada en PageGroup.',
  },
  {
    id: 'empatia',
    code: 'MOD-03',
    title: 'EMPATIZAR',
    name: 'Empatizar',
    shortLabel: 'Empatía y Escucha Activa',
    duration: '4 semanas · 6 cápsulas',
    level: 'Inteligencia Relacional',
    objective:
      'Desarrollar escucha activa, regulación emocional y liderazgo humano que proteja el bienestar del equipo mientras sostiene altos estándares de desempeño.',
    summary:
      'Transforma la forma en que los líderes escuchan, contienen la presión operativa y generan confianza psicológica sostenible.',
    gapSolved:
      'Ataca de raíz el liderazgo autoritario o distante —causa principal del 43% de las renuncias— sin sacrificar rendición de cuentas.',
    formats: [
      'Cápsulas multimedia sobre modelo del iceberg conductual y sesgos',
      'Ejercicios prácticos de escucha activa y feedback no defensivo',
      'Role-play con asistente IA para conversaciones difíciles con colaboradores',
      'Acompañamiento consultivo para instalar hábitos de clima saludable',
    ],
    deliverables: [
      'Guía de manejo de conversaciones sensibles y retroalimentación',
      'Autodiagnóstico de detonantes emocionales bajo presión',
      'Plan de acciones de bienestar y equilibrio vida-trabajo en el área',
    ],
    impactMetric: 'Mitiga el mal liderazgo que llevaría al 60% de Gen X y Millennials a considerar renunciar.',
  },
  {
    id: 'trabajo_equipo',
    code: 'MOD-04',
    title: 'PROMUEVE EL TRABAJO EN EQUIPO',
    name: 'Promueve el trabajo en equipo',
    shortLabel: 'Trabajo en Equipo',
    duration: '3 semanas · 5 cápsulas',
    level: 'Cultura Colaborativa',
    objective:
      'Diseñar dinámicas de colaboración interdepartamental, resolución constructiva de conflictos y metas compartidas que rompan silos operativos.',
    summary:
      'Alinea esfuerzos entre personas y áreas para sustituir fricciones cotidianas por corresponsabilidad y ejecución coordinada.',
    gapSolved:
      'Corrige la fragmentación de equipos y conflictos internos que erosionan el ambiente laboral y frenan la productividad en MiPyMEs en crecimiento.',
    formats: [
      'Cápsulas sobre cohesión de equipos y manejo de conflictos',
      'Kit de dinámicas de alineación semanal listas para aplicar en 20 minutos',
      'Evaluación asistida con IA de dinámicas colaborativas y cuellos de comunicación',
      'Seguimiento práctico con métricas de clima y colaboración',
    ],
    deliverables: [
      'Acuerdos de convivencia y colaboración del área',
      'Protocolo de mediación temprana de conflictos',
      'Agenda estandarizada de juntas productivas',
    ],
    impactMetric: 'Fortalece el ambiente colaborativo, factor clave frente al 31% de renuncias por clima laboral.',
  },
  {
    id: 'liderazgo_estrategico',
    code: 'MOD-05',
    title: 'LIDERAZGO ESTRATEGICO Y CREATIVO',
    name: 'Liderazgo estratégico y creativo',
    shortLabel: 'Liderazgo Estratégico',
    duration: '5 semanas · 7 cápsulas',
    level: 'Dirección y Crecimiento',
    objective:
      'Desarrollar pensamiento sistémico, claridad de rumbo comercial/operativo y resolución creativa de problemas para que cada líder conecte su área con la estrategia del negocio.',
    summary:
      'Lleva a tus mandos medios y directores de "apagar incendios" a diseñar mejoras de procesos, tomar decisiones con criterio y escalar resultados.',
    gapSolved:
      'Resuelve la brecha crítica observada en consultoría empresarial donde 8 de cada 10 directivos y gerentes no articulan con precisión la estrategia del negocio.',
    formats: [
      'Cápsulas ejecutivas de pensamiento estratégico e innovación aplicada',
      'Canvas de alineación entre objetivos de área y rentabilidad empresarial',
      'Retos de toma de decisiones asistidos con IA sobre escenarios MiPyME',
      'Sesión de calibración estratégica con consultor AICROOM',
    ],
    deliverables: [
      'Mapa estratégico trimestral de área con 3 prioridades medibles',
      'Matriz de toma de decisiones y priorización por impacto',
      'Plan de mejora continua de un proceso crítico',
    ],
    impactMetric: 'Cierra la brecha estratégica detectada en 8 de cada 10 líderes evaluados en consultoría.',
  },
  {
    id: 'comunicacion_asertiva',
    code: 'MOD-06',
    title: 'COMUNICACION ASERTIVA',
    name: 'Comunicación asertiva',
    shortLabel: 'Comunicación Asertiva',
    duration: '3 semanas · 5 cápsulas',
    level: 'Influencia y Claridad',
    objective:
      'Instalar una comunicación clara, respetuosa, oportuna y orientada a acuerdos tanto en feedback correctivo como en alineación con dirección y clientes internos.',
    summary:
      'Reemplaza malentendidos, silencios incómodos y mensajes ambiguos por retroalimentación directa, respetuosa y accionable.',
    gapSolved:
      'Elimina retrabajos, desgaste emocional y rumores internos causados por comunicación deficiente entre líderes y equipos.',
    formats: [
      'Microcápsulas de comunicación asertiva y estructura de feedback SBI',
      'Guiones prácticos para retroalimentación positiva y correctiva',
      'Prácticas con IA para transformar mensajes críticos en acuerdos claros',
      'Monitoreo de avance y adopción en la plataforma 24/7',
    ],
    deliverables: [
      'Guía de retroalimentación efectiva en 4 pasos',
      'Estándar de comunicación semanal del área',
      'Bitácora de acuerdos y seguimiento sin ambigüedades',
    ],
    impactMetric: 'Impulsa la comunicación clara y efectiva, habilidad #1 demandada por el talento.',
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q1',
    competency: 'conoce_equipo',
    competencyLabel: 'Conoce a tu equipo',
    scenario:
      'Un colaborador clave ha bajado su ritmo durante las últimas tres semanas, aunque cumple con entregas mínimas. ¿Cuál suele ser la reacción habitual del líder?',
    options: [
      {
        id: 'q1-a',
        label: 'Solo revisa los indicadores de entrega al cierre de mes',
        description: 'Enfoque exclusivamente operativo sin conversación individual.',
        score: 38,
      },
      {
        id: 'q1-b',
        label: 'Pregunta brevemente en pasillo si todo está bien',
        description: 'Interés informal sin explorar motivadores ni carga real.',
        score: 62,
      },
      {
        id: 'q1-c',
        label: 'Agenda una sesión 1 a 1 para escuchar motivadores, bloqueos y plan de desarrollo',
        description: 'Diagnóstico proactivo de la base humana y señales de rotación.',
        score: 92,
      },
    ],
  },
  {
    id: 'q2',
    competency: 'delegacion',
    competencyLabel: 'Cómo delegar de manera clara',
    scenario:
      'Se asigna un proyecto urgente al área con fecha límite en 10 días. ¿Cómo distribuye el líder la carga de trabajo?',
    options: [
      {
        id: 'q2-a',
        label: 'Asume personalmente las tareas críticas para evitar errores',
        description: 'Concentración técnica que genera cuello de botella y agotamiento.',
        score: 36,
      },
      {
        id: 'q2-b',
        label: 'Asigna tareas verbalmente y revisa hasta el día de la entrega',
        description: 'Delegación sin criterios claros ni puntos de control intermedios.',
        score: 60,
      },
      {
        id: 'q2-c',
        label: 'Define responsables, estándar de calidad, plazos y un chequeo breve a mitad de camino',
        description: 'Delegación estructurada que combina autonomía y seguimiento.',
        score: 90,
      },
    ],
  },
  {
    id: 'q3',
    competency: 'empatia',
    competencyLabel: 'Empatizar',
    scenario:
      'Durante un pico de presión comercial, un integrante expresa sobrecarga y frustración frente al grupo. ¿Cómo responde el líder?',
    options: [
      {
        id: 'q3-a',
        label: 'Minimiza el comentario recordando que todos tienen presión por igual',
        description: 'Invalidación emocional que deteriora la confianza y eleva riesgo de renuncia.',
        score: 34,
      },
      {
        id: 'q3-b',
        label: 'Escucha el desahogo pero continúa sin ajustar prioridades ni dar contención',
        description: 'Escucha pasiva sin traducción en apoyo o claridad.',
        score: 64,
      },
      {
        id: 'q3-c',
        label: 'Valida la carga en privado, escucha activamente y reprioriza juntos las entregas críticas',
        description: 'Equilibrio entre empatía humana y foco en resultados.',
        score: 93,
      },
    ],
  },
  {
    id: 'q4',
    competency: 'trabajo_equipo',
    competencyLabel: 'Promueve el trabajo en equipo',
    scenario:
      'Surge un roce recurrente entre dos perfiles clave que atrasa entregas entre áreas. ¿Cómo interviene el líder?',
    options: [
      {
        id: 'q4-a',
        label: 'Separa sus tareas para que no interactúen y evita abordar la fricción',
        description: 'Crea silos internos que perpetúan el mal clima.',
        score: 40,
      },
      {
        id: 'q4-b',
        label: 'Les pide por separado que mejoren su actitud para cumplir la meta',
        description: 'Intervención reactiva sin construir acuerdos compartidos.',
        score: 62,
      },
      {
        id: 'q4-c',
        label: 'Facilita una reunión orientada a acuerdos, interdependencias y objetivo común',
        description: 'Construcción deliberada de cohesión y corresponsabilidad.',
        score: 91,
      },
    ],
  },
  {
    id: 'q5',
    competency: 'liderazgo_estrategico',
    competencyLabel: 'Liderazgo estratégico y creativo',
    scenario:
      'Si dirección pidiera escribir en una hoja la estrategia del negocio y cómo su área contribuye a la rentabilidad este trimestre, ¿qué ocurriría?',
    options: [
      {
        id: 'q5-a',
        label: 'Describiría solo tareas rutinarias sin conectarlas con metas del negocio',
        description: 'Operación en modo reactivo ("apagar incendios") sin visión estratégica.',
        score: 35,
      },
      {
        id: 'q5-b',
        label: 'Mencionaría metas generales de ventas o servicio, pero sin plan de mejora propio',
        description: 'Conocimiento parcial sin iniciativa creativa de procesos.',
        score: 61,
      },
      {
        id: 'q5-c',
        label: 'Articularía objetivos clave, indicadores de impacto y propuestas concretas de mejora',
        description: 'Liderazgo estratégico alineado al crecimiento empresarial.',
        score: 92,
      },
    ],
  },
  {
    id: 'q6',
    competency: 'comunicacion_asertiva',
    competencyLabel: 'Comunicación asertiva',
    scenario:
      'Un colaborador repite un error que impactó a un cliente interno. ¿Cómo entrega el líder la retroalimentación?',
    options: [
      {
        id: 'q6-a',
        label: 'Corrige el error directamente o expresa molestia sin explicar qué cambiar',
        description: 'Comunicación reactiva o evasiva que genera miedo o confusión.',
        score: 37,
      },
      {
        id: 'q6-b',
        label: 'Señala el fallo en un mensaje escrito rápido para salir del paso',
        description: 'Retroalimentación incompleta sin confirmar comprensión ni acuerdo.',
        score: 63,
      },
      {
        id: 'q6-c',
        label: 'Expone hechos concretos, impacto y acuerda con respeto el nuevo estándar esperado',
        description: 'Comunicación asertiva, clara y orientada al desarrollo.',
        score: 94,
      },
    ],
  },
];

export const DIGITALIZATION_BY_AREA = [
  { area: 'Ventas y atención al cliente', percentage: 96.4, isHr: false },
  { area: 'Marketing y publicidad', percentage: 95.5, isHr: false },
  { area: 'Gestión administrativa / contable', percentage: 91.1, isHr: false },
  { area: 'Gestión operativa', percentage: 75.3, isHr: false },
  { area: 'Legal y Recursos Humanos', percentage: 35.9, isHr: true },
];

export const RESIGNATION_REASONS = [
  { reason: 'Mal liderazgo', percentage: 43, highlight: true },
  { reason: 'Salario o prestaciones insatisfactorias', percentage: 35, highlight: false },
  { reason: 'Ambiente laboral deficiente', percentage: 31, highlight: false },
];

export const ICP_SEGMENTS = [
  {
    tier: 'Empresas Medianas',
    employees: '51 a 250 colaboradores',
    annualRevenue: '$100.01M a $250M MXN',
    units: '~38 mil unidades (37,799)',
    digitalAdoption: '92.8% cómputo · 90.9% internet',
    fitNote:
      'Alta formalidad, mandos medios consolidados y $673.3 mil millones MXN anuales en remuneraciones.',
    priority: 'Foco Principal',
  },
  {
    tier: 'Empresas Pequeñas',
    employees: '11 a 50 colaboradores',
    annualRevenue: '$4.01M a $100M MXN',
    units: '~202 mil unidades (199,023)',
    digitalAdoption: '86.2% cómputo · 82.1% internet',
    fitNote:
      '58.5% supera los 10 años operando; crecen rápido pero rara vez cuentan con departamento de RRHH especializado.',
    priority: 'Alta Tracción',
  },
  {
    tier: 'Microempresas Digitales',
    employees: '1 a 10 colaboradores',
    annualRevenue: 'Hasta $4M MXN (o flujo superior)',
    units: '1.16M digitalizadas (22.3% de 5.21M)',
    digitalAdoption: 'Servicios profesionales y equipos formales',
    fitNote:
      'Segmento filtrado por adopción tecnológica, contratación recurrente y potencial de escalamiento.',
    priority: 'Selección Focalizada',
  },
];

export const PRIORITY_HUBS = [
  {
    state: 'Ciudad de México',
    share: '7.5% DENUE nacional',
    metric: '1,274 establecimientos (31-50) · #1 en corporativos SCIAN 551 (194)',
  },
  {
    state: 'Estado de México',
    share: '13.4% DENUE nacional',
    metric: '1,074 establecimientos (31-50) · Mayor concentración nacional de unidades',
  },
  {
    state: 'Jalisco',
    share: 'Hub Occidente',
    metric: '1,092 establecimientos (31-50) · Fuerte ecosistema industrial y servicios',
  },
  {
    state: 'Nuevo León',
    share: 'Hub Norte (Monterrey)',
    metric: '811 establecimientos (31-50) · #2 nacional en corporativos SCIAN 551 (72)',
  },
  {
    state: 'Puebla',
    share: '6.6% DENUE nacional',
    metric: '413 establecimientos (31-50) · Corredor manufacturero, comercio y servicios',
  },
];

export const INSTITUTIONAL_ALLIES = [
  {
    id: 'cetiem' as const,
    name: 'CETIEM S.C.',
    year: '2026 · Incubación Activa',
    detail:
      'Centro Estudiantil de Tecnología, Innovación y Emprendimiento, Sociedad Civil — incubación y fortalecimiento estratégico.',
  },
  {
    id: 'santander' as const,
    name: 'Santander X Explorer',
    year: '2025 · Agenda ODS 2030',
    detail:
      'Proyecto aceptado en la convocatoria orientada a impulsar soluciones alineadas a los Objetivos de Desarrollo Sostenible (ONU).',
  },
  {
    id: 'posible' as const,
    name: 'POSIBLE',
    year: '2024 · Fundación Televisa',
    detail:
      'Programa nacional de emprendimiento concluido satisfactoriamente dentro del ecosistema de democracia emprendedora en México.',
  },
  {
    id: 'bertnegocios' as const,
    name: 'BertNegocios',
    year: 'Alianzas y Venture Building',
    detail:
      'Acompañamiento de ecosistema de negocios, validación B2B y arquitectura de piloto híbrido con enfoque en Product-Market Fit.',
  },
];

export const FOUNDING_TEAM = [
  {
    name: 'Geovani Romero',
    role: 'Cofundador · Finanzas y Emprendimiento',
    focus: 'Estrategia comercial B2B, modelo de negocio y acompañamiento consultivo a MiPyMEs.',
    initials: 'GR',
  },
  {
    name: 'Emma Padilla',
    role: 'Cofundadora · Ing. en Sistemas',
    focus: 'Arquitectura y desarrollo de software de la plataforma de capacitación.',
    initials: 'EP',
  },
  {
    name: 'Daniel Durán',
    role: 'Cofundador · Ing. en Sistemas',
    focus: 'Desarrollo web e integración de modelos de Inteligencia Artificial evaluadora.',
    initials: 'DD',
  },
];

/** Busca la ficha de capacitación de una competencia (relación 1:1). */
export function getCourse(key: CompetencyKey): CourseModule {
  const course = COURSES.find((c) => c.id === key);
  if (!course) throw new Error(`Capacitación no encontrada: ${key}`);
  return course;
}

/** Título comercial (mayúsculas) de una capacitación, para textos de la landing. */
export const courseTitle = (key: CompetencyKey): string => getCourse(key).title;
