import { buildCourse } from './builder';

export const conoceEquipo = buildCourse({
  id: 'conoce_equipo',
  objective:
    'Desarrollar la capacidad del líder para comprender las fortalezas, necesidades, motivaciones y características de sus colaboradores.',
  video: [
    [
      'Supervisor en piso de una pequeña planta revisando la lista de su turno.',
      'Conoces el nombre de cada persona de tu equipo, pero ¿sabes qué la motiva, en qué es mejor y qué la haría quedarse? En esta capacitación aprenderás a leer a tu equipo más allá de su puesto.',
      'Conoce a tu equipo · Fábrica de Talento AICROOM',
    ],
    [
      'Gráfico simple: 43% de las renuncias se asocian a mal liderazgo.',
      'Muchas salidas no se deben al sueldo, sino a sentirse invisible. Cuando el líder entiende a cada persona, asigna mejor, reconoce mejor y detecta a tiempo el desgaste.',
      'Entender a tu equipo es la base de todo lo demás',
    ],
    [
      'Mapa de los 4 módulos con íconos.',
      'Recorrerás cuatro módulos: conocimiento individual, motivación, confianza y gestión estratégica del talento. Cada uno termina con una acción concreta para aplicar con tu equipo esa misma semana.',
      '4 módulos · 16 temas · 4 retos prácticos',
    ],
    [
      'Líder sentado con un colaborador en una conversación 1 a 1.',
      'Empieza hoy: elige a una persona de tu equipo y pregúntale qué parte de su trabajo disfruta más. Esa respuesta es el primer dato de tu mapa de talento.',
      'El crecimiento de tu equipo comienza con tu liderazgo',
    ],
  ],
  modules: [
    {
      title: 'Conocimiento individual del equipo',
      description:
        'Herramientas para identificar habilidades, fortalezas y áreas de oportunidad de cada colaborador sin depender solo de la intuición.',
      objective:
        'Elaborar un primer mapa de habilidades y fortalezas de cada integrante del equipo a partir de observación y conversación.',
      durationMin: 35,
      video: [
        [
          'Líder frente a un tablero con fotos de su equipo.',
          'Cada persona de tu equipo trae algo distinto. En este módulo aprenderás a identificar qué sabe hacer cada quien, en qué destaca y dónde puede crecer.',
          'Módulo 1 · Conocimiento individual',
        ],
        [
          'Ejemplo: dos vendedoras con estilos opuestos y buenos resultados.',
          'Dos personas pueden lograr el mismo resultado con estilos muy diferentes. Reconocerlo te permite asignar mejor y evitar comparaciones injustas.',
          'Mismo puesto, distintas fortalezas',
        ],
        [
          'Plantilla del mapa de fortalezas en pantalla.',
          'Al final del módulo construirás tu primer mapa de fortalezas. No necesitas pruebas complejas: observación, preguntas y registro sencillo.',
          'Reto: mapa de fortalezas del equipo',
        ],
      ],
      lessons: [
        [
          'Identificación de habilidades',
          'Distinguir entre lo que una persona sabe hacer y lo que hace bien de forma consistente.',
          [
            'Una habilidad es algo que la persona puede demostrar en el trabajo: operar un equipo, resolver una queja, armar un reporte. Para identificarlas, observa qué tareas resuelve sin ayuda, cuáles le piden sus compañeros y en cuáles comete menos errores.',
            'Evita basarte solo en el puesto o en el currículum. En una MiPyME es común que el auxiliar administrativo también sea quien mejor atiende a proveedores difíciles. Esa habilidad no aparece en su descripción de puesto, pero es valiosa.',
          ],
          'Las habilidades se observan en lo que la persona hace, no en lo que dice su puesto.',
        ],
        [
          'Reconocimiento de fortalezas',
          'Una fortaleza es una habilidad que además genera energía y buenos resultados.',
          [
            'Una fortaleza combina tres cosas: la persona lo hace bien, lo hace con frecuencia y le gusta hacerlo. Si alguien es bueno organizando inventarios pero lo vive como un castigo, es una habilidad, no necesariamente una fortaleza.',
            'Pregunta directamente: “¿Qué parte de tu trabajo se te pasa más rápido?” o “¿En qué te gustaría que te tomaran más en cuenta?”. Las respuestas suelen revelar fortalezas que el líder no había notado.',
          ],
          'Fortaleza = la haces bien + la haces seguido + te da energía.',
        ],
        [
          'Identificación de oportunidades de desarrollo',
          'Detectar áreas de mejora como puntos de crecimiento, no como defectos.',
          [
            'Una oportunidad de desarrollo es una habilidad que la persona necesita para su puesto actual o para crecer, y que aún no domina. Defínela en términos de conducta: “necesita confirmar por escrito los acuerdos con clientes”, no “es desorganizado”.',
            'Prioriza máximo dos oportunidades por persona. Si señalas cinco al mismo tiempo, la persona se abruma y no avanza en ninguna. Elige la que más impacto tiene en su trabajo de hoy.',
          ],
          'Describe la oportunidad como una conducta concreta y limita el foco a dos.',
        ],
        [
          'Diferencias individuales',
          'Comprender que cada persona aprende, se comunica y trabaja de forma distinta.',
          [
            'Algunas personas prefieren instrucciones detalladas y otras solo el objetivo; unas hablan en la junta y otras aportan mejor por escrito. Ninguna forma es mejor: son estilos distintos que el líder puede aprovechar.',
            'Ajustar tu forma de liderar a cada persona no es favoritismo, es eficacia. Tratar a todos con el mismo respeto no significa tratarlos a todos de la misma manera.',
          ],
          'Mismo respeto para todos, distinta forma de acompañar a cada uno.',
        ],
      ],
      concepts: [
        ['Habilidad', 'Capacidad demostrable para realizar una tarea con un resultado aceptable.'],
        ['Fortaleza', 'Habilidad que la persona realiza bien, con frecuencia y que le genera energía.'],
        ['Oportunidad de desarrollo', 'Conducta concreta que la persona necesita fortalecer para su puesto o crecimiento.'],
      ],
      example: [
        'Distribuidora de material eléctrico en Querétaro con 9 personas en mostrador y almacén.',
        'El encargado de almacén asignaba el inventario mensual siempre a la misma persona por antigüedad, y el conteo salía con errores.',
        'El líder observó una semana quién cometía menos errores al surtir y preguntó a cada uno qué tarea disfrutaba más. Descubrió que una auxiliar recién contratada era muy precisa y le gustaba ordenar.',
        'Reasignó el inventario a esa auxiliar con apoyo del compañero con más antigüedad; el siguiente conteo cerró sin diferencias y el compañero pudo dedicarse a atender clientes, que era lo que mejor hacía.',
      ],
      mistakes: [
        'Asumir que la antigüedad equivale a mayor habilidad.',
        'Describir a las personas con etiquetas (“flojo”, “conflictivo”) en lugar de conductas observables.',
        'Señalar muchas áreas de mejora a la vez.',
      ],
      practices: [
        'Observar durante varios días antes de concluir.',
        'Registrar fortalezas y oportunidades en un formato sencillo y actualizarlo cada mes.',
        'Validar con la propia persona lo que observaste.',
      ],
      recommendations: [
        'Dedica 10 minutos diarios esta semana a observar a una persona distinta.',
        'Usa la plantilla de mapa de fortalezas para registrar lo que encuentres.',
        'Comparte con cada colaborador una fortaleza que observaste en él.',
      ],
      resourceIds: ['rec-conoce-mapa', 'rec-conoce-preguntas'],
      task: {
        name: 'Mapa de fortalezas de tu equipo',
        objective: 'Registrar por escrito al menos una fortaleza y una oportunidad de desarrollo de cada integrante.',
        description:
          'Durante una semana observa a tu equipo y completa el mapa de fortalezas con información concreta y verificable.',
        estimatedTime: '10 minutos diarios durante 5 días',
        window: 'semana',
        steps: [
          'Descarga el mapa de fortalezas y escribe los nombres de tu equipo.',
          'Cada día observa a una o dos personas mientras trabajan.',
          'Anota una tarea que resuelven bien y sin ayuda.',
          'Pregunta a cada persona qué parte de su trabajo disfruta más.',
          'Registra una oportunidad de desarrollo descrita como conducta.',
          'Revisa el mapa completo y marca a quién podrías asignar algo nuevo.',
        ],
        example:
          'Coordinadora de servicio al cliente: “Juan resuelve quejas telefónicas con calma (fortaleza); necesita registrar los casos el mismo día (oportunidad)”.',
        resourceIds: ['rec-conoce-mapa'],
        phrases: [
          '“Me di cuenta de que resuelves muy bien este tipo de casos, ¿cómo lo haces?”',
          '“¿Qué parte de tu trabajo te gustaría hacer más seguido?”',
        ],
        expectedResult: 'Un mapa con fortalezas y oportunidades concretas de todo tu equipo.',
        successIndicators: [
          'Cada integrante tiene al menos una fortaleza registrada.',
          'Las oportunidades están escritas como conductas, sin etiquetas.',
          'Identificaste al menos una reasignación posible.',
        ],
        reflectionPrompt: '¿Qué fortaleza descubriste que no conocías?',
      },
      expectedResult: 'El líder cuenta con un mapa inicial de habilidades y fortalezas de su equipo.',
      indicators: [
        'Mapa de fortalezas completo para todo el equipo.',
        'Al menos una conversación breve con cada colaborador.',
        'Una decisión de asignación basada en fortalezas.',
      ],
      reflection: 'Conocer a tu equipo no es intuición: es observar, preguntar y registrar.',
    },
    {
      title: 'Motivación y necesidades',
      description:
        'Qué mueve a cada persona en su trabajo y cómo el líder puede influir en el compromiso diario.',
      objective:
        'Identificar los motivadores principales de cada colaborador y usar el reconocimiento de forma individual.',
      durationMin: 35,
      video: [
        [
          'Colaboradora llegando temprano; otro colaborador mirando el reloj.',
          'Dos personas con el mismo sueldo pueden tener niveles de compromiso muy distintos. La diferencia muchas veces está en lo que las motiva y en cómo su líder lo atiende.',
          'Módulo 2 · Motivación y necesidades',
        ],
        [
          'Íconos: aprendizaje, reconocimiento, estabilidad, autonomía.',
          'Algunas personas buscan aprender, otras estabilidad, otras reconocimiento o autonomía. Conocer el motivador de cada quien te permite reconocer de forma que realmente importe.',
          'No todos se motivan con lo mismo',
        ],
        [
          'Líder agradeciendo en privado a un colaborador.',
          'Terminarás este módulo con una práctica sencilla: un reconocimiento específico y personalizado para cada integrante.',
          'Reto: reconocimiento personalizado',
        ],
      ],
      lessons: [
        [
          'Motivación laboral',
          'La motivación combina factores internos y condiciones que el líder sí puede influir.',
          [
            'La motivación no se “instala” con un discurso. Surge cuando la persona siente que su trabajo tiene sentido, que puede hacerlo bien y que alguien lo nota. El líder no controla todo, pero sí controla claridad, trato y reconocimiento.',
            'Los motivadores más comunes en equipos de MiPyMEs son: aprender algo nuevo, estabilidad, reconocimiento, autonomía y buena relación con el equipo. Cada persona suele tener uno o dos dominantes.',
          ],
          'El líder no controla toda la motivación, pero sí la claridad, el trato y el reconocimiento.',
        ],
        [
          'Factores que influyen en el compromiso',
          'Señales tempranas de compromiso y de desgaste.',
          [
            'El compromiso se ve en conductas: propone mejoras, ayuda sin que se lo pidan, cuida la calidad. El desgaste también: llega justo a la hora, deja de opinar, aumentan los errores o las faltas.',
            'Cuando notes señales de desgaste, no esperes a la evaluación anual. Una conversación a tiempo puede descubrir una carga excesiva, un problema con un compañero o una situación personal que se puede acomodar.',
          ],
          'Las señales de desgaste son avisos tempranos de rotación: atiéndelas pronto.',
        ],
        [
          'Reconocimiento individual',
          'Reconocer de forma específica, oportuna y adecuada a cada persona.',
          [
            'Un buen reconocimiento es específico (“el reporte llegó completo y antes de la fecha”), oportuno (cerca del hecho) y sincero. “Buen trabajo, equipo” es amable, pero no le dice a nadie qué repetir.',
            'Ajusta la forma: a algunas personas les gusta el reconocimiento público y a otras les incomoda. Pregunta o observa cómo reacciona cada quien.',
          ],
          'Reconoce el hecho concreto, cerca del momento y en la forma que la persona prefiera.',
        ],
        [
          'Expectativas profesionales',
          'Conocer hacia dónde quiere crecer cada colaborador.',
          [
            'Muchas personas se van porque no ven futuro dentro de la empresa, aunque sí lo haya. Pregunta: “¿Dónde te gustaría estar en un año?”. No prometas puestos; muestra caminos posibles y lo que se necesita para llegar.',
            'Si la empresa es pequeña y no hay ascensos frecuentes, el crecimiento puede ser nuevas responsabilidades, aprender otra área o representar al equipo en un proyecto.',
          ],
          'El crecimiento no siempre es un ascenso; también son nuevas responsabilidades y aprendizajes.',
        ],
      ],
      concepts: [
        ['Motivador', 'Lo que impulsa a una persona a esforzarse: aprender, estabilidad, reconocimiento, autonomía o pertenencia.'],
        ['Compromiso', 'Disposición a aportar más allá de lo mínimo requerido.'],
        ['Reconocimiento específico', 'Mención de una conducta o resultado concreto y su impacto.'],
      ],
      example: [
        'Restaurante familiar en Guadalajara con 14 colaboradores entre cocina y piso.',
        'El cocinero con más experiencia empezó a faltar y a responder de mala gana; el dueño pensó que buscaba otro trabajo por sueldo.',
        'La gerente tuvo una conversación privada y descubrió que se sentía estancado: nadie le pedía opinión sobre el menú.',
        'Le asignaron proponer un platillo de temporada al mes. Sus faltas se detuvieron y el platillo propuesto se volvió uno de los más pedidos.',
      ],
      mistakes: [
        'Suponer que todos se motivan solo con dinero.',
        'Reconocer de forma genérica o solo en la evaluación anual.',
        'Prometer ascensos que no dependen del líder.',
      ],
      practices: [
        'Preguntar directamente por motivadores y expectativas.',
        'Reconocer conductas concretas en la misma semana en que ocurren.',
        'Ofrecer crecimiento mediante responsabilidades nuevas cuando no hay vacantes.',
      ],
      recommendations: [
        'Anota el motivador principal de cada persona en tu mapa de fortalezas.',
        'Da al menos un reconocimiento específico al día durante una semana.',
        'Agenda una charla de expectativas con quien muestre señales de desgaste.',
      ],
      resourceIds: ['rec-conoce-preguntas'],
      task: {
        name: 'Reconocimiento personalizado',
        objective: 'Dar un reconocimiento específico a cada integrante según su motivador.',
        description:
          'Durante la semana identifica una conducta valiosa de cada persona y reconócela de la forma que mejor se adapte a ella.',
        estimatedTime: '5 minutos por persona durante la semana',
        window: 'semana',
        steps: [
          'Revisa tu mapa y anota el motivador probable de cada persona.',
          'Observa una conducta concreta que merezca reconocimiento.',
          'Decide si conviene reconocer en público o en privado.',
          'Expresa el hecho, su impacto y tu agradecimiento.',
          'Registra la reacción de la persona.',
        ],
        example:
          '“Ana, organizaste las entregas del sábado sin que nadie te lo pidiera y salieron todas a tiempo. Eso nos evitó quejas de dos clientes. Gracias.”',
        resourceIds: ['rec-conoce-preguntas'],
        phrases: [
          '“Quiero reconocer algo concreto que hiciste esta semana…”',
          '“Gracias a lo que hiciste, logramos…”',
        ],
        expectedResult: 'Cada colaborador recibe al menos un reconocimiento específico en la semana.',
        successIndicators: [
          'Reconocimientos dados a todo el equipo.',
          'Cada reconocimiento menciona un hecho y su impacto.',
          'Observaste la reacción de cada persona.',
        ],
        reflectionPrompt: '¿Qué reacción te sorprendió más y por qué?',
      },
      expectedResult: 'El líder identifica motivadores y reconoce de forma específica y personalizada.',
      indicators: [
        'Motivador registrado para cada integrante.',
        'Reconocimientos específicos semanales.',
        'Señales de desgaste atendidas con conversación.',
      ],
      reflection: 'Reconocer bien cuesta poco y retiene mucho.',
    },
    {
      title: 'Construcción de confianza',
      description:
        'Conversaciones individuales y hábitos que generan seguridad para hablar de problemas, errores e ideas.',
      objective:
        'Instalar conversaciones de seguimiento 1 a 1 que generen confianza y seguridad psicológica.',
      durationMin: 40,
      video: [
        [
          'Colaborador dudando antes de reportar un error.',
          'Si tu equipo te oculta errores, no es porque sean irresponsables: probablemente no se sienten seguros de decirlos. La confianza se construye conversación a conversación.',
          'Módulo 3 · Construcción de confianza',
        ],
        [
          'Calendario con bloques de 15 minutos “1 a 1”.',
          'Las conversaciones individuales breves y constantes son la herramienta más efectiva para conocer a tu equipo y anticipar problemas.',
          '15 minutos cada quincena hacen la diferencia',
        ],
        [
          'Guía de conversación 1 a 1 en pantalla.',
          'En este módulo aprenderás a escuchar, a dar seguimiento y a crear un ambiente donde la gente pueda hablar sin miedo.',
          'Reto: tus primeras conversaciones 1 a 1',
        ],
      ],
      lessons: [
        [
          'Escucha individual',
          'Escuchar para entender, no para responder de inmediato.',
          [
            'En una conversación individual, el líder debería hablar menos de la mitad del tiempo. Haz una pregunta abierta, guarda silencio y deja que la persona termine. Resume lo que entendiste antes de opinar.',
            'Elige un lugar sin interrupciones y deja el celular a un lado. Para la persona, que su jefe le dedique 15 minutos de atención completa ya es un mensaje de valor.',
          ],
          'Pregunta, escucha completo y resume antes de opinar.',
        ],
        [
          'Conversaciones de seguimiento',
          'Estructura simple para conversaciones 1 a 1 periódicas.',
          [
            'Una estructura útil de 15 minutos: 1) ¿Cómo estás y cómo va tu trabajo? 2) ¿Qué te está frenando? 3) ¿En qué te puedo apoyar? 4) Acuerdo concreto para la próxima vez.',
            'La conversación pierde valor si el líder no cumple lo acordado. Anota los compromisos y empieza la siguiente sesión revisándolos.',
          ],
          'La confianza crece cuando el líder cumple lo que acuerda en el 1 a 1.',
        ],
        [
          'Seguridad psicológica',
          'Un ambiente donde equivocarse o preguntar no se castiga.',
          [
            'Seguridad psicológica significa que una persona puede decir “me equivoqué”, “no entendí” o “tengo una idea” sin temor a burlas o represalias. No significa ausencia de exigencia: se puede ser exigente y seguro a la vez.',
            'La reacción del líder ante el primer error reportado define si habrá un segundo reporte. Agradece que te lo digan, enfócate en la solución y después en cómo evitarlo.',
          ],
          'Agradece el reporte del error y enfócate primero en la solución.',
        ],
        [
          'Relaciones profesionales saludables',
          'Cercanía con límites claros.',
          [
            'Ser cercano no significa ser amigo de todos ni evitar decisiones difíciles. Una relación profesional sana combina respeto, interés genuino y claridad sobre expectativas.',
            'Evita favoritismos visibles, comentarios sobre unos frente a otros y compartir información confidencial. La confianza del equipo depende de que el líder sea justo y coherente.',
          ],
          'Cercanía con justicia y coherencia: así se sostiene la confianza.',
        ],
      ],
      concepts: [
        ['Conversación 1 a 1', 'Reunión breve y periódica entre líder y colaborador centrada en la persona y su trabajo.'],
        ['Seguridad psicológica', 'Percepción de que se puede hablar de errores, dudas o ideas sin consecuencias negativas.'],
        ['Coherencia', 'Correspondencia entre lo que el líder dice, promete y hace.'],
      ],
      example: [
        'Despacho contable en Puebla con 7 auxiliares.',
        'Los errores en declaraciones se descubrían hasta que el cliente reclamaba, porque nadie avisaba antes.',
        'El socio a cargo inició conversaciones 1 a 1 quincenales y cambió su reacción: agradecía cuando alguien avisaba de un error.',
        'En dos meses, la mayoría de los errores se reportaban internamente antes de llegar al cliente.',
      ],
      mistakes: [
        'Cancelar las conversaciones 1 a 1 cada vez que hay carga de trabajo.',
        'Convertir el 1 a 1 en una revisión de pendientes.',
        'Reaccionar con enojo cuando alguien reporta un error.',
      ],
      practices: [
        'Agendar 1 a 1 con fecha fija y respetarla.',
        'Empezar revisando los compromisos del líder.',
        'Cerrar cada conversación con un acuerdo concreto.',
      ],
      recommendations: [
        'Agenda esta semana un 1 a 1 de 15 minutos con dos personas.',
        'Usa la plantilla de conversación individual.',
        'Anota y cumple al menos un compromiso tuyo.',
      ],
      resourceIds: ['rec-conoce-plantilla-1a1', 'rec-conoce-checklist'],
      task: {
        name: 'Conversaciones individuales con tu equipo',
        isMain: true,
        objective:
          'Realizar conversaciones individuales con los integrantes del equipo para identificar sus fortalezas, motivaciones y oportunidades de crecimiento.',
        description:
          'Actividad práctica principal de la capacitación. Agenda y realiza una conversación 1 a 1 con cada integrante usando la plantilla.',
        estimatedTime: '15 minutos por persona durante la quincena',
        window: 'quincena',
        steps: [
          'Agenda un espacio de 15 minutos con cada integrante.',
          'Explica que el objetivo es conocerle mejor, no evaluarle.',
          'Pregunta qué disfruta, qué le frena y hacia dónde quiere crecer.',
          'Escucha sin interrumpir y resume lo que entendiste.',
          'Acuerda una acción concreta de apoyo.',
          'Registra los hallazgos en el mapa de fortalezas.',
        ],
        example:
          'Gerente de tienda: “Lucía dijo que disfruta capacitar a los nuevos. Acordamos que acompañe al próximo ingreso durante su primera semana”.',
        resourceIds: ['rec-conoce-plantilla-1a1', 'rec-conoce-preguntas'],
        phrases: [
          '“Esta conversación es para conocerte mejor y ver cómo te puedo apoyar.”',
          '“¿Qué es lo que más te frena hoy en tu trabajo?”',
          '“¿En qué te gustaría crecer este año?”',
        ],
        expectedResult: 'Conversación realizada con todo el equipo y un acuerdo por persona.',
        successIndicators: [
          'Todas las conversaciones realizadas en la quincena.',
          'Un acuerdo concreto por persona.',
          'Mapa de fortalezas actualizado.',
        ],
        reflectionPrompt: '¿Qué aprendiste de tu equipo que cambiará tu forma de asignar trabajo?',
      },
      expectedResult: 'Conversaciones 1 a 1 instaladas como práctica periódica del líder.',
      indicators: [
        '1 a 1 realizados con todo el equipo.',
        'Compromisos del líder cumplidos.',
        'Más errores reportados de forma temprana.',
      ],
      reflection: 'La confianza no se pide: se construye con constancia y coherencia.',
    },
    {
      title: 'Gestión estratégica del talento',
      description:
        'Usar lo que sabes de tu equipo para distribuir responsabilidades, desarrollar a las personas e identificar potencial.',
      objective:
        'Diseñar un plan de desarrollo sencillo para cada colaborador y una distribución de responsabilidades basada en fortalezas.',
      durationMin: 40,
      video: [
        [
          'Tablero de tareas reorganizándose.',
          'Ya conoces fortalezas y motivaciones. Ahora toca usar esa información para decidir quién hace qué y cómo crece cada persona.',
          'Módulo 4 · Gestión estratégica del talento',
        ],
        [
          'Matriz simple de desempeño y potencial.',
          'No todas las personas con buen desempeño quieren o pueden liderar. Aprenderás a distinguir desempeño de potencial.',
          'Desempeño hoy ≠ potencial mañana',
        ],
        [
          'Formato de plan de desarrollo individual.',
          'Cerrarás con un plan de desarrollo de una página por persona, realista y con seguimiento.',
          'Reto: plan de desarrollo individual',
        ],
      ],
      lessons: [
        [
          'Distribución de responsabilidades según fortalezas',
          'Asignar trabajo considerando lo que cada persona hace mejor.',
          [
            'Revisa las tareas recurrentes del área y compáralas con tu mapa de fortalezas. Busca desajustes: tareas críticas en manos de quien no destaca en ellas, o fortalezas que nadie está usando.',
            'No se trata de que cada persona haga solo lo que le gusta, sino de que la mayor parte de su tiempo esté donde más aporta. Las tareas que nadie disfruta se pueden rotar.',
          ],
          'Pon la mayor parte del tiempo de cada persona donde más aporta.',
        ],
        [
          'Desarrollo individual',
          'Planes de desarrollo simples y medibles.',
          [
            'Un plan de desarrollo útil cabe en una hoja: una meta de crecimiento, dos acciones concretas, quién apoya y una fecha de revisión. Ejemplo: “Aprender a cotizar proyectos; acompañar a la gerente en tres cotizaciones; revisión en 30 días”.',
            'El 70% del aprendizaje en el trabajo ocurre haciendo, no en cursos. Prioriza retos reales con acompañamiento.',
          ],
          'Un buen plan de desarrollo cabe en una hoja y se aprende haciendo.',
        ],
        [
          'Identificación de potencial',
          'Distinguir el buen desempeño de la capacidad de asumir más responsabilidad.',
          [
            'Las señales de potencial incluyen: aprende rápido, busca resolver más allá de su tarea, otros acuden a él o ella y maneja bien la presión. El mejor técnico no siempre será el mejor supervisor.',
            'Antes de promover, prueba con responsabilidades graduales: coordinar un proyecto pequeño, capacitar a un nuevo ingreso o cubrir al líder en una ausencia.',
          ],
          'Prueba el potencial con responsabilidades graduales antes de promover.',
        ],
        [
          'Aprovechamiento de capacidades',
          'Evitar que el talento se desperdicie o se vaya.',
          [
            'Cuando una persona tiene capacidades que no usa, suele aburrirse o buscar otro empleo. Revisa cada trimestre si hay talento subutilizado y crea oportunidades para usarlo.',
            'Comparte el talento con otras áreas: prestar a alguien para un proyecto interdepartamental desarrolla a la persona y fortalece a la empresa.',
          ],
          'El talento sin usar se aburre o se va: revísalo cada trimestre.',
        ],
      ],
      concepts: [
        ['Plan de desarrollo individual', 'Documento breve con una meta de crecimiento, acciones, apoyo y fecha de revisión.'],
        ['Potencial', 'Capacidad de asumir responsabilidades mayores o diferentes en el futuro.'],
        ['Talento subutilizado', 'Capacidades de una persona que no se aprovechan en su trabajo actual.'],
      ],
      example: [
        'Taller de maquinados en Monterrey con 22 operarios y 2 supervisores.',
        'El dueño quería promover al operario más rápido a supervisor, pero ese operario no disfrutaba coordinar personas.',
        'El gerente probó a tres candidatos coordinando turnos de fin de semana durante un mes.',
        'Eligieron a una operaria que coordinó mejor al equipo; el operario rápido quedó como referente técnico y capacitador, con un bono por esa función.',
      ],
      mistakes: [
        'Promover solo por desempeño técnico o antigüedad.',
        'Hacer planes de desarrollo largos que nadie revisa.',
        'Retener talento en el área por miedo a perderlo.',
      ],
      practices: [
        'Probar responsabilidades graduales antes de promover.',
        'Revisar planes de desarrollo cada 30 días.',
        'Compartir talento con otras áreas en proyectos concretos.',
      ],
      recommendations: [
        'Identifica una tarea que puedas reasignar según fortalezas.',
        'Elabora un plan de desarrollo con una persona de tu equipo.',
        'Anota quién muestra señales de potencial.',
      ],
      resourceIds: ['rec-conoce-mapa', 'rec-conoce-checklist'],
      task: {
        name: 'Plan de desarrollo de una página',
        objective: 'Acordar con un colaborador un plan de desarrollo breve y medible.',
        description:
          'Elige a una persona con potencial o con una oportunidad de desarrollo clara y construyan juntos su plan de una página.',
        estimatedTime: '30 minutos de conversación y seguimiento durante el mes',
        window: 'mes',
        steps: [
          'Elige a la persona y revisa su mapa de fortalezas.',
          'Propón una meta de crecimiento y ajústala con ella.',
          'Definan dos acciones concretas que se aprendan haciendo.',
          'Acuerden quién apoya y una fecha de revisión.',
          'Realiza la revisión en la fecha acordada.',
        ],
        example:
          '“Meta: coordinar el inventario mensual. Acciones: acompañar dos cierres y dirigir el tercero. Apoyo: encargado de almacén. Revisión: 30 de mes.”',
        resourceIds: ['rec-conoce-mapa'],
        phrases: [
          '“Veo potencial en ti para esto; ¿te interesa intentarlo?”',
          '“¿Qué apoyo necesitas para lograrlo?”',
        ],
        expectedResult: 'Un plan de desarrollo acordado y revisado en la fecha prevista.',
        successIndicators: [
          'Plan escrito y aceptado por la persona.',
          'Acciones realizadas en el periodo.',
          'Revisión efectuada.',
        ],
        reflectionPrompt: '¿Qué aprendiste sobre el potencial de esta persona?',
      },
      expectedResult: 'Responsabilidades distribuidas por fortalezas y al menos un plan de desarrollo en marcha.',
      indicators: [
        'Al menos una tarea reasignada por fortalezas.',
        'Plan de desarrollo con revisión cumplida.',
        'Talento con potencial identificado.',
      ],
      reflection: 'Un líder que desarrolla talento multiplica los resultados de su área.',
    },
  ],
  resources: [
    {
      id: 'rec-conoce-plantilla-1a1',
      title: 'Plantilla de conversación individual (1 a 1)',
      type: 'plantilla',
      description: 'Estructura de 15 minutos para conversaciones de seguimiento con cada colaborador.',
      sections: [
        {
          heading: 'Antes de la conversación',
          checklist: [
            'Reservar 15 minutos sin interrupciones.',
            'Revisar los acuerdos de la conversación anterior.',
            'Tener a mano el mapa de fortalezas.',
          ],
        },
        {
          heading: 'Guion de 15 minutos',
          table: {
            columns: ['Minuto', 'Bloque', 'Pregunta sugerida'],
            rows: [
              ['0–3', 'Apertura', '¿Cómo estás? ¿Cómo va tu semana?'],
              ['3–7', 'Trabajo actual', '¿Qué está saliendo bien? ¿Qué te está frenando?'],
              ['7–11', 'Apoyo', '¿Qué necesitas de mí para avanzar?'],
              ['11–13', 'Crecimiento', '¿Qué te gustaría aprender o hacer diferente?'],
              ['13–15', 'Acuerdo', '¿Qué haremos cada uno antes de la próxima conversación?'],
            ],
          },
        },
        {
          heading: 'Registro',
          table: {
            columns: ['Fecha', 'Colaborador', 'Hallazgo principal', 'Acuerdo', 'Responsable', 'Fecha de revisión'],
            rows: [['', '', '', '', '', '']],
          },
        },
      ],
    },
    {
      id: 'rec-conoce-mapa',
      title: 'Mapa de fortalezas del equipo',
      type: 'matriz',
      description: 'Matriz para registrar fortalezas, motivadores y oportunidades de cada integrante.',
      sections: [
        {
          heading: 'Cómo usarlo',
          items: [
            'Escribe hechos observables, no etiquetas.',
            'Máximo dos oportunidades de desarrollo por persona.',
            'Actualízalo una vez al mes.',
          ],
        },
        {
          heading: 'Mapa',
          table: {
            columns: ['Colaborador', 'Fortalezas', 'Motivador principal', 'Oportunidad de desarrollo', 'Posible nueva responsabilidad'],
            rows: [
              ['Ejemplo: Ana (almacén)', 'Precisión en conteos; orden', 'Aprender', 'Comunicar retrasos a tiempo', 'Coordinar inventario mensual'],
              ['', '', '', '', ''],
              ['', '', '', '', ''],
            ],
          },
        },
      ],
    },
    {
      id: 'rec-conoce-preguntas',
      title: 'Guía de preguntas para conocer al equipo',
      type: 'guia',
      description: 'Preguntas abiertas organizadas por tema para conversaciones individuales.',
      sections: [
        {
          heading: 'Fortalezas',
          items: [
            '¿Qué parte de tu trabajo se te pasa más rápido?',
            '¿En qué te piden ayuda tus compañeros?',
            '¿De qué logro reciente te sientes orgulloso u orgullosa?',
          ],
        },
        {
          heading: 'Motivación',
          items: [
            '¿Qué hace que un día de trabajo sea bueno para ti?',
            '¿Cómo prefieres que te reconozcan cuando haces algo bien?',
            '¿Qué te desanima en el trabajo?',
          ],
        },
        {
          heading: 'Crecimiento',
          items: [
            '¿Dónde te gustaría estar en un año?',
            '¿Qué te gustaría aprender que hoy no estás aprendiendo?',
            '¿Qué responsabilidad nueva te interesaría asumir?',
          ],
        },
        {
          heading: 'Recomendación',
          paragraphs: [
            'Haz pocas preguntas por conversación y profundiza con “¿por qué?” o “cuéntame más”. Evita preguntas sobre salud, familia o vida privada si la persona no lo trae por sí misma.',
          ],
        },
      ],
    },
    {
      id: 'rec-conoce-checklist',
      title: 'Lista de verificación de seguimiento',
      type: 'checklist',
      description: 'Control mensual para confirmar que el líder da seguimiento a su equipo.',
      sections: [
        {
          heading: 'Cada mes',
          checklist: [
            'Tuve al menos una conversación 1 a 1 con cada integrante.',
            'Cumplí los compromisos que asumí en esas conversaciones.',
            'Reconocí de forma específica a cada persona.',
            'Actualicé el mapa de fortalezas.',
            'Revisé señales de desgaste (faltas, errores, silencio).',
            'Revisé los planes de desarrollo activos.',
          ],
        },
      ],
    },
  ],
});
