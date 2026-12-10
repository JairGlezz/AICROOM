import { buildCourse } from './builder';

export const delegacion = buildCourse({
  id: 'delegacion',
  objective: 'Mejorar la asignación de responsabilidades, la autonomía y la productividad del equipo.',
  video: [
    [
      'Gerente con el escritorio lleno de pendientes a las 8 de la noche.',
      'Si eres quien resuelve todo, eres también el cuello de botella de tu área. Delegar no es quitarte trabajo: es multiplicar lo que tu equipo puede lograr.',
      'Cómo delegar de manera clara · Fábrica de Talento AICROOM',
    ],
    [
      'Comparación: líder que asigna verbalmente vs. líder con acuerdo claro.',
      'La mayoría de los problemas al delegar no son de capacidad del equipo, sino de claridad: qué se espera, para cuándo y con qué criterio de calidad.',
      'Claridad = resultado + fecha + criterio de éxito',
    ],
    [
      'Mapa de 4 módulos.',
      'Aprenderás fundamentos, asignación efectiva, seguimiento sin microgestión y retroalimentación. Cada módulo termina con una acción real en tu área.',
      '4 módulos · 16 temas · 4 retos prácticos',
    ],
    [
      'Líder entregando una tarea con una hoja de acuerdo.',
      'Empieza hoy: anota tres tareas que haces y que alguien más podría hacer. Ahí comienza tu delegación.',
      'Convierte el conocimiento en resultados',
    ],
  ],
  modules: [
    {
      title: 'Fundamentos de la delegación',
      description: 'Qué es delegar, por qué cuesta y qué tareas sí conviene delegar.',
      objective: 'Identificar las tareas delegables del líder y diferenciarlas de las que debe conservar.',
      durationMin: 30,
      video: [
        [
          'Supervisor revisando personalmente cada pedido.',
          'Muchos líderes fueron promovidos por ser los mejores técnicos y siguen haciendo el trabajo técnico. Este módulo te ayuda a distinguir qué te corresponde y qué no.',
          'Módulo 1 · Fundamentos de la delegación',
        ],
        [
          'Lista de tareas dividida en dos columnas.',
          'Delegar no es asignar una tarea suelta: es transferir la responsabilidad de un resultado, con autoridad para decidir cómo lograrlo.',
          'Asignar tarea ≠ delegar resultado',
        ],
        [
          'Matriz de delegación en pantalla.',
          'Terminarás con tu lista personal de tareas delegables.',
          'Reto: inventario de tareas delegables',
        ],
      ],
      lessons: [
        [
          'Diferencia entre delegar y asignar tareas',
          'Asignar es pedir una acción; delegar es confiar un resultado.',
          [
            'Asignar: “Llama a estos cinco clientes”. Delegar: “Te encargo recuperar los pagos vencidos de estos cinco clientes este mes; decide el orden y el medio”. En la segunda, la persona es responsable del resultado y puede decidir cómo lograrlo.',
            'Ambas son útiles. Asignar sirve para tareas simples o personas nuevas; delegar desarrolla a la gente y libera tiempo del líder para lo estratégico.',
          ],
          'Delegar transfiere la responsabilidad de un resultado, no solo una acción.',
        ],
        [
          'Beneficios de la delegación',
          'Lo que gana el líder, el equipo y la empresa.',
          [
            'El líder recupera tiempo para planear, mejorar procesos y atender clientes clave. El equipo aprende, gana autonomía y se siente tomado en cuenta. La empresa deja de depender de una sola persona.',
            'En una MiPyME, cuando el líder se enferma o sale de vacaciones y todo se detiene, es una señal clara de que falta delegación.',
          ],
          'Si tu área se detiene cuando faltas, necesitas delegar más.',
        ],
        [
          'Errores frecuentes',
          'Por qué fallan las delegaciones.',
          [
            'Los errores más comunes: delegar solo lo que no le gusta al líder, no explicar el propósito, no dar autoridad para decidir, retomar la tarea al primer error y no definir cuándo se revisa.',
            'Otro error frecuente es pensar “lo hago más rápido yo”. Es cierto la primera vez, pero falso a partir de la tercera. Delegar es una inversión de tiempo.',
          ],
          '“Lo hago más rápido yo” es cierto hoy y falso dentro de un mes.',
        ],
        [
          'Identificación de tareas delegables',
          'Criterios para decidir qué delegar.',
          [
            'Una tarea es buena candidata si es recurrente, está documentada o se puede explicar en pocos minutos, y si alguien del equipo tiene o puede adquirir la habilidad. Conserva lo que implica información confidencial, decisiones de personal o la estrategia del área.',
            'Haz una lista de todo lo que hiciste la semana pasada y marca cada tarea: “solo yo”, “puedo delegar ya” o “puedo delegar con capacitación”.',
          ],
          'Delega lo recurrente y explicable; conserva lo confidencial y estratégico.',
        ],
      ],
      concepts: [
        ['Delegación', 'Transferir a un colaborador la responsabilidad de un resultado junto con la autoridad para lograrlo.'],
        ['Tarea delegable', 'Actividad recurrente, explicable y que alguien del equipo puede realizar.'],
        ['Cuello de botella', 'Punto del proceso donde el trabajo se acumula porque depende de una sola persona.'],
      ],
      example: [
        'Agencia de viajes en Mérida con 6 asesores.',
        'La gerente aprobaba personalmente todas las cotizaciones, incluso las sencillas; los clientes esperaban hasta dos días.',
        'Hizo su inventario de tareas y definió que las cotizaciones menores a cierto monto las aprobaran los asesores con una lista de verificación.',
        'El tiempo de respuesta bajó a menos de un día y la gerente dedicó ese tiempo a negociar con proveedores.',
      ],
      mistakes: [
        'Delegar solo las tareas que el líder no disfruta.',
        'No explicar el propósito de la tarea.',
        'Retomar la tarea al primer error.',
      ],
      practices: [
        'Revisar semanalmente qué tareas siguen concentradas en el líder.',
        'Delegar resultados, no solo acciones.',
        'Capacitar antes de delegar tareas nuevas para la persona.',
      ],
      recommendations: [
        'Haz tu inventario de tareas de la última semana.',
        'Clasifica cada tarea con la matriz de delegación.',
        'Elige tres tareas candidatas para el siguiente módulo.',
      ],
      resourceIds: ['rec-delega-matriz'],
      task: {
        name: 'Inventario de tareas delegables',
        objective: 'Identificar las tareas que puedes delegar de inmediato o con capacitación.',
        description: 'Revisa tu semana y clasifica tus actividades usando la matriz de delegación.',
        estimatedTime: '30 minutos',
        window: 'mismo-dia',
        steps: [
          'Lista todas las tareas que realizaste la semana pasada.',
          'Marca cuáles son recurrentes.',
          'Clasifica cada una: solo yo, delegar ya o delegar con capacitación.',
          'Escribe junto a cada tarea delegable quién podría hacerla.',
          'Elige tres tareas para delegar este mes.',
        ],
        example:
          'Gerente administrativa: “Conciliación bancaria semanal → delegar con capacitación a Martín; reporte de cobranza → delegar ya a Sofía”.',
        resourceIds: ['rec-delega-matriz'],
        phrases: ['“¿Esta tarea realmente necesita hacerla yo?”'],
        expectedResult: 'Lista clasificada con tres tareas elegidas para delegar.',
        successIndicators: [
          'Inventario completo de la semana.',
          'Tres tareas delegables con posible responsable.',
        ],
        reflectionPrompt: '¿Cuántas horas a la semana podrías liberar?',
      },
      expectedResult: 'El líder conoce sus tareas delegables y tiene tres candidatas seleccionadas.',
      indicators: [
        'Inventario de tareas elaborado.',
        'Tareas clasificadas con criterio.',
        'Tres tareas seleccionadas con responsable posible.',
      ],
      reflection: 'Delegar empieza por reconocer que no todo tiene que pasar por ti.',
    },
    {
      title: 'Asignación efectiva de responsabilidades',
      description: 'Cómo elegir a la persona adecuada y comunicar objetivos, resultados y plazos sin ambigüedad.',
      objective: 'Delegar tres tareas con un acuerdo claro de resultado, criterio de éxito y fecha.',
      durationMin: 35,
      video: [
        [
          'Colaborador confundido tras recibir una instrucción vaga.',
          '“Encárgate del reporte” puede significar diez cosas distintas. En este módulo aprenderás a encargar con claridad.',
          'Módulo 2 · Asignación efectiva',
        ],
        [
          'Checklist de encargo claro.',
          'Un buen encargo responde cinco preguntas: qué, para qué, cómo sabremos que está bien, para cuándo y cuándo revisamos.',
          'Qué · Para qué · Criterio · Fecha · Revisión',
        ],
        [
          'Líder confirmando comprensión con el colaborador.',
          'Al final del módulo delegarás tres tareas reales con estos acuerdos.',
          'Reto principal: delega con claridad',
        ],
      ],
      lessons: [
        [
          'Selección del colaborador adecuado',
          'Elegir según habilidad, disponibilidad y desarrollo.',
          [
            'Considera tres factores: quién tiene la habilidad (o puede aprenderla rápido), quién tiene capacidad de tiempo y a quién le sirve para crecer. Revisa tu mapa de fortalezas si lo tienes.',
            'No sobrecargues siempre a la persona más confiable: termina agotada y los demás no se desarrollan.',
          ],
          'No delegues siempre en la misma persona confiable.',
        ],
        [
          'Definición de objetivos',
          'Convertir una tarea en un resultado verificable.',
          [
            'Un objetivo claro describe el resultado final, no las acciones. “Que los 40 pedidos de la semana salgan con factura correcta” es mejor que “revisa las facturas”.',
            'Agrega el propósito: “porque los errores nos están generando notas de crédito”. Cuando la persona entiende el para qué, toma mejores decisiones.',
          ],
          'Describe el resultado final y el propósito, no solo las acciones.',
        ],
        [
          'Comunicación de resultados esperados',
          'Criterios de calidad y confirmación de comprensión.',
          [
            'Define cómo sabrán ambos que el trabajo está bien: formato, nivel de detalle, límites de decisión (“puedes autorizar descuentos hasta 5%”).',
            'Pide a la persona que explique con sus palabras lo que entendió. Si solo preguntas “¿quedó claro?”, casi siempre la respuesta será “sí”, aunque no lo esté.',
          ],
          'Pide que te expliquen lo que entendieron en lugar de preguntar “¿quedó claro?”.',
        ],
        [
          'Establecimiento de plazos',
          'Fechas realistas con puntos de control.',
          [
            'Acuerda la fecha de entrega y, para tareas de más de una semana, un punto de revisión intermedio. Pregunta si el plazo es realista considerando su carga actual.',
            'Deja la fecha por escrito: un mensaje breve con el acuerdo evita malentendidos y sirve de referencia.',
          ],
          'Fecha final + revisión intermedia + acuerdo por escrito.',
        ],
      ],
      concepts: [
        ['Encargo claro', 'Acuerdo que define resultado, propósito, criterio de éxito, fecha y momento de revisión.'],
        ['Límite de decisión', 'Hasta dónde puede decidir la persona sin consultar.'],
        ['Confirmación de comprensión', 'Pedir a la persona que explique con sus palabras lo acordado.'],
      ],
      example: [
        'Empresa de mantenimiento de equipos de aire acondicionado en Hermosillo, 15 técnicos.',
        'El coordinador pedía “arma la ruta de mañana” y cada técnico armaba rutas distintas; se perdían visitas.',
        'Definió el encargo: ruta con máximo 6 visitas, priorizando contratos con garantía, enviada a las 6 p.m. con confirmación de los clientes.',
        'Las visitas perdidas se redujeron notablemente y el coordinador dejó de rehacer rutas.',
      ],
      mistakes: [
        'Dar instrucciones verbales sin dejar registro.',
        'No definir límites de decisión.',
        'Fijar plazos sin preguntar por la carga de trabajo.',
      ],
      practices: [
        'Usar el checklist de encargo claro.',
        'Confirmar comprensión con preguntas abiertas.',
        'Enviar el acuerdo por escrito.',
      ],
      recommendations: [
        'Toma las tres tareas de tu inventario.',
        'Prepara cada encargo con la plantilla de asignación.',
        'Comunica los encargos esta semana.',
      ],
      resourceIds: ['rec-delega-plantilla', 'rec-delega-checklist'],
      task: {
        name: 'Delega con claridad',
        isMain: true,
        objective: 'Mejorar la distribución de responsabilidades.',
        description:
          'Actividad práctica principal: selecciona tres tareas laborales, asígnalas a colaboradores, comunica los objetivos y establece fechas de seguimiento.',
        estimatedTime: '20 minutos por tarea durante la semana',
        window: 'semana',
        steps: [
          'Identifica tres tareas que actualmente realizas.',
          'Selecciona colaboradores que puedan asumirlas.',
          'Explica el propósito de cada actividad.',
          'Comunica el resultado esperado.',
          'Define una fecha de entrega.',
          'Establece un punto de seguimiento.',
          'Revisa los resultados sin supervisar excesivamente.',
        ],
        example:
          'Gerente de sucursal: delega el corte de caja semanal, el pedido a proveedores y la capacitación del nuevo cajero, cada uno con fecha y punto de revisión.',
        resourceIds: ['rec-delega-plantilla', 'rec-delega-checklist'],
        phrases: [
          '“Confío en tu capacidad para desarrollar esta actividad. El resultado que necesitamos es el siguiente y revisaremos juntos el avance en la fecha acordada.”',
          '“Cuéntame con tus palabras qué vas a entregar y para cuándo.”',
        ],
        expectedResult: 'Tres tareas delegadas con acuerdos claros y seguimiento programado.',
        successIndicators: [
          'Responsabilidades comprendidas.',
          'Tareas entregadas.',
          'Menor necesidad de aclaraciones.',
          'Mayor autonomía del colaborador.',
        ],
        reflectionPrompt: '¿Qué te costó más: soltar la tarea o explicarla?',
      },
      expectedResult: 'Tres tareas delegadas con encargo claro, fecha y punto de control.',
      indicators: [
        'Tres encargos documentados.',
        'Comprensión confirmada por cada colaborador.',
        'Fechas de seguimiento agendadas.',
      ],
      reflection: 'La claridad al delegar ahorra horas de corrección.',
    },
    {
      title: 'Seguimiento sin micromanagement',
      description: 'Acompañar el avance sin quitar autonomía ni abandonar a la persona.',
      objective: 'Establecer puntos de control breves que den visibilidad sin microgestión.',
      durationMin: 30,
      video: [
        [
          'Líder preguntando “¿ya quedó?” cada hora.',
          'Revisar cada paso desmotiva; no revisar nada genera sorpresas. El punto medio son los puntos de control acordados.',
          'Módulo 3 · Seguimiento sin micromanagement',
        ],
        [
          'Ritual semanal de 15 minutos.',
          'Un ritual breve y fijo de seguimiento da visibilidad sin interrumpir el trabajo.',
          'Visibilidad sí, control excesivo no',
        ],
        [
          'Colaborador avisando de un obstáculo a tiempo.',
          'Aprenderás a crear un ambiente donde los obstáculos se avisan temprano.',
          'Reto: ritual de seguimiento semanal',
        ],
      ],
      lessons: [
        [
          'Autonomía',
          'Dar espacio para decidir el cómo.',
          [
            'Cuando delegas un resultado, la persona decide el cómo dentro de los límites acordados. Si impones cada paso, vuelves a asignar tareas y pierdes los beneficios de delegar.',
            'La autonomía se ajusta al nivel de experiencia: más acompañamiento al inicio, más libertad conforme demuestra resultados.',
          ],
          'Ajusta la autonomía a la experiencia, pero respeta el cómo de la persona.',
        ],
        [
          'Puntos de control',
          'Revisiones acordadas desde el inicio.',
          [
            'Un punto de control es un momento acordado para revisar avance: a la mitad del plazo, al terminar una fase o cada semana. Como está pactado, no se siente como desconfianza.',
            'Fuera de esos momentos, evita preguntar por el avance salvo que haya una señal de riesgo.',
          ],
          'Si la revisión está pactada, no se siente como desconfianza.',
        ],
        [
          'Gestión de obstáculos',
          'Remover bloqueos sin retomar la tarea.',
          [
            'Cuando surge un obstáculo, pregunta primero: “¿Qué opciones ves?”. Ayuda a remover lo que está fuera del alcance de la persona (permisos, recursos, otra área), pero no resuelvas por ella lo que puede resolver.',
            'Acuerda que los obstáculos se avisen en cuanto aparezcan, no el día de la entrega.',
          ],
          'Remueve bloqueos externos; no resuelvas lo que la persona puede resolver.',
        ],
        [
          'Comunicación durante la ejecución',
          'Canales y frecuencia de comunicación.',
          [
            'Define el canal: un mensaje breve diario, una revisión semanal o una hoja compartida. Lo importante es que sea simple y constante.',
            'Evita los grupos de mensajería saturados para seguimiento individual; se pierden acuerdos y generan presión innecesaria.',
          ],
          'Un canal simple y constante vale más que muchos mensajes dispersos.',
        ],
      ],
      concepts: [
        ['Microgestión', 'Supervisión excesiva de los detalles del trabajo de otra persona.'],
        ['Punto de control', 'Momento acordado para revisar avance.'],
        ['Escalamiento', 'Aviso oportuno de un obstáculo que requiere apoyo del líder.'],
      ],
      example: [
        'Imprenta digital en Toluca con 10 colaboradores.',
        'La jefa de producción revisaba cada pedido varias veces al día y el equipo dejaba de decidir por su cuenta.',
        'Instaló una revisión de 15 minutos a las 9 a.m. con un tablero de pedidos y pidió avisar obstáculos en cuanto ocurrieran.',
        'Las interrupciones bajaron, el equipo resolvía más problemas por sí mismo y los retrasos se detectaban antes.',
      ],
      mistakes: [
        'Preguntar por el avance de forma constante.',
        'Retomar la tarea cuando aparece un problema.',
        'No tener ningún seguimiento hasta la entrega.',
      ],
      practices: [
        'Acordar puntos de control al delegar.',
        'Preguntar por opciones antes de dar soluciones.',
        'Mantener un ritual semanal breve.',
      ],
      recommendations: [
        'Agenda un ritual semanal de 15 minutos con tu equipo.',
        'Usa el formato de seguimiento para registrar avances.',
        'Practica responder a obstáculos con “¿qué opciones ves?”.',
      ],
      resourceIds: ['rec-delega-seguimiento'],
      task: {
        name: 'Ritual de seguimiento semanal',
        objective: 'Instalar una revisión breve y fija de las tareas delegadas.',
        description: 'Durante dos semanas realiza un ritual de 15 minutos para revisar avances y obstáculos.',
        estimatedTime: '15 minutos por semana durante una quincena',
        window: 'quincena',
        steps: [
          'Define día, hora y lugar fijo.',
          'Prepara el formato de seguimiento con las tareas delegadas.',
          'En cada sesión revisa avance, obstáculos y siguiente paso.',
          'No resuelvas por el equipo: pregunta por opciones.',
          'Registra acuerdos en el formato.',
        ],
        example: 'Lunes 9:00 a.m., de pie junto al tablero: cada responsable dice avance, obstáculo y siguiente paso en 2 minutos.',
        resourceIds: ['rec-delega-seguimiento'],
        phrases: ['“¿Qué opciones ves para resolverlo?”', '“¿Qué necesitas de mí para avanzar?”'],
        expectedResult: 'Dos sesiones de seguimiento realizadas con acuerdos registrados.',
        successIndicators: [
          'Ritual realizado en las fechas acordadas.',
          'Menos interrupciones fuera del ritual.',
          'Obstáculos avisados antes de la fecha de entrega.',
        ],
        reflectionPrompt: '¿Notaste un cambio en la autonomía del equipo?',
      },
      expectedResult: 'Seguimiento estructurado que da visibilidad sin microgestión.',
      indicators: [
        'Ritual semanal sostenido.',
        'Obstáculos escalados a tiempo.',
        'Menos intervenciones del líder en el cómo.',
      ],
      reflection: 'El buen seguimiento acompaña; la microgestión sustituye.',
    },
    {
      title: 'Evaluación y retroalimentación',
      description: 'Cerrar el ciclo de la delegación: revisar resultados, reconocer y mejorar.',
      objective: 'Evaluar los resultados de las tareas delegadas y dar retroalimentación útil.',
      durationMin: 30,
      video: [
        [
          'Líder revisando un entregable junto al colaborador.',
          'La delegación termina cuando revisas el resultado con la persona. Ahí se aprende y se mejora el siguiente encargo.',
          'Módulo 4 · Evaluación y retroalimentación',
        ],
        [
          'Tres preguntas en pantalla.',
          'Tres preguntas cierran el ciclo: ¿qué funcionó?, ¿qué haríamos diferente?, ¿qué sigue?',
          'Funcionó · Diferente · Sigue',
        ],
        [
          'Colaborador recibiendo una responsabilidad mayor.',
          'Una delegación bien cerrada abre la puerta a responsabilidades más grandes.',
          'Reto: cierre de delegación',
        ],
      ],
      lessons: [
        [
          'Revisión de resultados',
          'Comparar lo entregado contra lo acordado.',
          [
            'Revisa el resultado contra el criterio de éxito que definieron al inicio, no contra cómo lo habrías hecho tú. Si cumple el criterio, cumple, aunque el camino haya sido distinto.',
            'Hazlo pronto: una revisión dos semanas después pierde valor para el aprendizaje.',
          ],
          'Evalúa contra el criterio acordado, no contra tu forma de hacerlo.',
        ],
        [
          'Reconocimiento',
          'Reconocer el resultado y el esfuerzo.',
          [
            'Reconoce de forma específica lo que salió bien: “La ruta quedó lista a tiempo y priorizaste bien los contratos con garantía”. Esto refuerza la conducta y la confianza para el siguiente encargo.',
            'Si el resultado fue parcial, reconoce lo logrado antes de hablar de lo pendiente.',
          ],
          'Reconoce lo logrado antes de hablar de lo pendiente.',
        ],
        [
          'Retroalimentación constructiva',
          'Hablar de mejoras sin desmotivar.',
          [
            'Describe el hecho, su impacto y la mejora esperada: “El reporte llegó sin el total de devoluciones; dirección no pudo comparar el mes. Para el próximo, incluyamos esa columna”.',
            'Pregunta primero cómo lo ve la persona: muchas veces identifica sola lo que puede mejorar.',
          ],
          'Hecho + impacto + mejora esperada, después de escuchar a la persona.',
        ],
        [
          'Mejora del proceso de delegación',
          'Aprender como líder de cada delegación.',
          [
            'Pregúntate: ¿mi encargo fue claro?, ¿di los recursos necesarios?, ¿el plazo fue realista? Muchos errores de entrega nacen en el encargo.',
            'Cuando una delegación funciona, documenta el acuerdo para reutilizarlo y considera ampliar la responsabilidad.',
          ],
          'Muchos errores de entrega nacen en un encargo poco claro.',
        ],
      ],
      concepts: [
        ['Cierre de delegación', 'Revisión final del resultado con aprendizaje y siguiente paso.'],
        ['Retroalimentación constructiva', 'Información sobre hechos e impacto orientada a mejorar.'],
        ['Ampliación de responsabilidad', 'Delegar resultados mayores tras un desempeño satisfactorio.'],
      ],
      example: [
        'Comercializadora de abarrotes en León con 12 vendedores.',
        'El gerente delegó la elaboración del pronóstico de ventas semanal a un vendedor senior.',
        'Revisaron juntos el primer pronóstico: reconoció el análisis por cliente y acordaron agregar la estacionalidad.',
        'Al tercer mes, el vendedor elaboraba el pronóstico completo y el gerente lo usaba para negociar con proveedores.',
      ],
      mistakes: [
        'No revisar el resultado o hacerlo semanas después.',
        'Evaluar contra la forma en que el líder lo habría hecho.',
        'Dar solo correcciones, sin reconocimiento.',
      ],
      practices: [
        'Revisar en los días siguientes a la entrega.',
        'Usar las tres preguntas de cierre.',
        'Documentar los encargos que funcionan.',
      ],
      recommendations: [
        'Cierra cada una de las tres delegaciones del módulo 2.',
        'Registra aprendizajes en el formato de seguimiento.',
        'Identifica una delegación que puedas ampliar.',
      ],
      resourceIds: ['rec-delega-seguimiento', 'rec-delega-checklist'],
      task: {
        name: 'Cierre de delegación',
        objective: 'Revisar con cada colaborador el resultado de la tarea delegada.',
        description: 'Realiza una conversación breve de cierre por cada tarea delegada.',
        estimatedTime: '15 minutos por tarea',
        window: 'semana',
        steps: [
          'Revisa el entregable contra el criterio acordado.',
          'Pregunta a la persona cómo lo ve.',
          'Reconoce lo que salió bien.',
          'Acuerda una mejora concreta.',
          'Define si la responsabilidad se mantiene o se amplía.',
        ],
        example: '“¿Qué funcionó? ¿Qué harías diferente? A partir del próximo mes, ¿te gustaría hacerte cargo también del pedido a proveedores?”',
        resourceIds: ['rec-delega-seguimiento'],
        phrases: ['“¿Qué funcionó y qué harías diferente?”', '“Cumpliste el criterio que acordamos; gracias.”'],
        expectedResult: 'Delegaciones cerradas con aprendizaje y siguiente paso.',
        successIndicators: [
          'Conversación de cierre por cada tarea.',
          'Reconocimiento específico entregado.',
          'Siguiente paso acordado.',
        ],
        reflectionPrompt: '¿Qué mejorarías en tu forma de encargar?',
      },
      expectedResult: 'Ciclo de delegación completo con aprendizaje para el líder y el colaborador.',
      indicators: [
        'Delegaciones cerradas en tiempo.',
        'Retroalimentación basada en hechos.',
        'Responsabilidades ampliadas cuando corresponde.',
      ],
      reflection: 'Cada delegación bien cerrada hace al equipo más capaz y al líder más libre.',
    },
  ],
  resources: [
    {
      id: 'rec-delega-matriz',
      title: 'Matriz de delegación',
      type: 'matriz',
      description: 'Clasifica tus tareas para decidir qué delegar, a quién y cuándo.',
      sections: [
        {
          heading: 'Criterios',
          items: [
            'Solo yo: confidencial, decisiones de personal, estrategia.',
            'Delegar ya: recurrente y alguien tiene la habilidad.',
            'Delegar con capacitación: recurrente, pero se requiere enseñar primero.',
          ],
        },
        {
          heading: 'Matriz',
          table: {
            columns: ['Tarea', 'Frecuencia', 'Clasificación', 'Posible responsable', 'Capacitación necesaria', 'Fecha para delegar'],
            rows: [
              ['Ejemplo: corte de caja semanal', 'Semanal', 'Delegar con capacitación', 'Martín', 'Acompañar 2 cortes', 'Día 15'],
              ['', '', '', '', '', ''],
              ['', '', '', '', '', ''],
            ],
          },
        },
      ],
    },
    {
      id: 'rec-delega-plantilla',
      title: 'Plantilla de asignación de responsabilidades',
      type: 'plantilla',
      description: 'Acuerdo de encargo claro para enviar por escrito al colaborador.',
      sections: [
        {
          heading: 'Acuerdo de encargo',
          table: {
            columns: ['Elemento', 'Descripción'],
            rows: [
              ['Responsable', ''],
              ['Resultado esperado', ''],
              ['Propósito (para qué)', ''],
              ['Criterio de éxito', ''],
              ['Límites de decisión', ''],
              ['Recursos disponibles', ''],
              ['Fecha de entrega', ''],
              ['Punto de control', ''],
            ],
          },
        },
        {
          heading: 'Mensaje sugerido',
          paragraphs: [
            '“Te encargo [resultado] porque [propósito]. Lo consideraremos terminado cuando [criterio]. Puedes decidir [límites]. Revisamos avance el [punto de control] y la entrega es el [fecha].”',
          ],
        },
      ],
    },
    {
      id: 'rec-delega-checklist',
      title: 'Checklist de delegación efectiva',
      type: 'checklist',
      description: 'Verificación rápida antes, durante y después de delegar.',
      sections: [
        {
          heading: 'Antes',
          checklist: [
            'La tarea es delegable.',
            'Elegí a la persona por habilidad, carga y desarrollo.',
            'Definí resultado, propósito y criterio de éxito.',
          ],
        },
        {
          heading: 'Al delegar',
          checklist: [
            'Expliqué límites de decisión.',
            'La persona explicó con sus palabras lo acordado.',
            'Acordamos fecha y punto de control por escrito.',
          ],
        },
        {
          heading: 'Después',
          checklist: [
            'Revisé contra el criterio acordado.',
            'Reconocí lo logrado.',
            'Acordamos mejora y siguiente paso.',
          ],
        },
      ],
    },
    {
      id: 'rec-delega-seguimiento',
      title: 'Formato de seguimiento de tareas delegadas',
      type: 'formato',
      description: 'Tabla para el ritual semanal de seguimiento.',
      sections: [
        {
          heading: 'Seguimiento semanal',
          table: {
            columns: ['Tarea', 'Responsable', 'Avance (%)', 'Obstáculo', 'Apoyo requerido', 'Siguiente paso', 'Fecha'],
            rows: [
              ['', '', '', '', '', '', ''],
              ['', '', '', '', '', '', ''],
            ],
          },
        },
        {
          heading: 'Reglas del ritual',
          items: ['15 minutos, mismo día y hora.', 'Cada responsable habla 2 minutos.', 'Los problemas largos se tratan después en privado.'],
        },
      ],
    },
  ],
});
