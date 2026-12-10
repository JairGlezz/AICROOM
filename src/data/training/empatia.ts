import { buildCourse } from './builder';

export const empatia = buildCourse({
  id: "empatia",
  objective: "Comprender lo que vive el equipo y acordar apoyos que se puedan cumplir.",
  video: [
    [
      "Escena en una taller de reparación en León.",
      "Un técnico tarda más en cerrar órdenes después de un cambio de sistema. En la capacitación trabajarás con situaciones como esta.",
      "Comprender lo que vive el equipo y acordar apoyos que se puedan cumplir."
    ],
    [
      "Mapa de la capacitación.",
      "Recorrerás inteligencia emocional, escucha activa, empatía en situaciones laborales, gestión empática de conflictos. Cada módulo termina con una acción para tu área.",
      "Cuatro módulos y cuatro retos prácticos"
    ],
    [
      "El equipo prepara una actividad en su lugar de trabajo.",
      "La encargada escucha, confirma que necesita practicar el cierre y acuerda acompañar dos órdenes. El reto principal te invita a practicar con un caso de tu equipo.",
      "Haz una conversación de escucha activa"
    ]
  ],
  modules: [
    {
      title: "Inteligencia emocional",
      description: "Detecta el momento en que te tensas y revisa qué sabes en situaciones del trabajo diario.",
      objective: "Reconocer tus emociones y regular la reacción bajo presión.",
      durationMin: 30,
      video: [
        [
          "Panadería de Puebla en plena jornada.",
          "Un pedido grande sale tarde y la encargada está a punto de reprender al turno frente a clientes.",
          "Inteligencia emocional"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "Pausa, pregunta cuándo se recibió el pedido y distingue el retraso del supuesto de falta de interés.",
          "Describe lo que viste y deja espacio para la versión del otro."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "Se detecta un aviso de pedidos que no llegó y se corrige con el turno. Para practicar: Anota lo que ocurrió y qué interpretación le diste.",
          "Registra una reacción bajo presión"
        ]
      ],
      lessons: [
        [
          "Señales del cuerpo",
          "Detecta el momento en que te tensas",
          [
            "Antes de responder, observa mandíbula, volumen y respiración.",
            "En un turno con fila, baja el volumen antes de pedir una explicación."
          ],
          "Una señal física permite actuar antes del impulso."
        ],
        [
          "Hechos e interpretaciones",
          "Revisa qué sabes",
          [
            "“Faltó la nota del pedido” se puede verificar. “Nunca les importa” es una interpretación.",
            "Contrasta la nota con quien recibió el pedido antes de atribuir motivos."
          ],
          "Describe lo que viste y deja espacio para la versión del otro."
        ],
        [
          "Regular la respuesta",
          "Haz una pausa con regreso acordado",
          [
            "Si estás muy alterado, pide cinco minutos y fija la hora para retomar.",
            "Cuando vuelvas, empieza por una pregunta concreta sobre lo sucedido."
          ],
          "La pausa funciona cuando vuelves a la conversación."
        ],
        [
          "Emociones del equipo",
          "Pregunta sin diagnosticar",
          [
            "Observa cambios de conducta, como silencio en una junta, y pregunta en privado.",
            "Da espacio para que la persona prefiera hablar en otro momento."
          ],
          "Ofrece una oportunidad de hablar sin exigir una explicación."
        ]
      ],
      concepts: [
        [
          "Señales del cuerpo",
          "Antes de responder, observa mandíbula, volumen y respiración."
        ],
        [
          "Hechos e interpretaciones",
          "“Faltó la nota del pedido” se puede verificar. “Nunca les importa” es una interpretación."
        ],
        [
          "Regular la respuesta",
          "Si estás muy alterado, pide cinco minutos y fija la hora para retomar."
        ]
      ],
      example: [
        "MiPyME ficticia: panadería de Puebla.",
        "Un pedido grande sale tarde y la encargada está a punto de reprender al turno frente a clientes.",
        "Pausa, pregunta cuándo se recibió el pedido y distingue el retraso del supuesto de falta de interés.",
        "Se detecta un aviso de pedidos que no llegó y se corrige con el turno."
      ],
      mistakes: [
        "Regañar en público.",
        "Atribuir intenciones sin verificar.",
        "Tomar una pausa sin volver."
      ],
      practices: [
        "Una señal física permite actuar antes del impulso.",
        "Describe lo que viste y deja espacio para la versión del otro.",
        "La pausa funciona cuando vuelves a la conversación."
      ],
      recommendations: [
        "Anota lo que ocurrió y qué interpretación le diste.",
        "Ten a la mano el recurso «Checklist de inteligencia emocional» al preparar el ejercicio.",
        "Ofrece una oportunidad de hablar sin exigir una explicación."
      ],
      resourceIds: [
        "rec-empatia-3"
      ],
      task: {
        name: "Registra una reacción bajo presión",
        objective: "Reconocer tus emociones y regular la reacción bajo presión.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Checklist de inteligencia emocional» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Anota lo que ocurrió y qué interpretación le diste.",
          "Usa el checklist para identificar una señal de tensión y ensaya una respuesta.",
          "Vuelve a conversar a la hora acordada y verifica el hecho."
        ],
        example: "Pausa, pregunta cuándo se recibió el pedido y distingue el retraso del supuesto de falta de interés.",
        resourceIds: [
          "rec-empatia-3"
        ],
        phrases: [
          "Dame cinco minutos. Vuelvo a las 11.",
          "¿Cuándo entró el aviso?"
        ],
        expectedResult: "Una respuesta alternativa ensayada.",
        successIndicators: [
          "Un hecho comprobado",
          "Una señal de tensión identificada",
          "Una respuesta alternativa ensayada"
        ],
        reflectionPrompt: "¿Qué señal notaste antes de responder?"
      },
      expectedResult: "Se detecta un aviso de pedidos que no llegó y se corrige con el turno.",
      indicators: [
        "Un hecho comprobado",
        "Una señal de tensión identificada",
        "Una respuesta alternativa ensayada"
      ],
      reflection: "¿Qué señal notaste antes de responder?"
    },
    {
      title: "Escucha activa",
      description: "Invita a contar hechos y escucha antes de ofrecer soluciones en situaciones del trabajo diario.",
      objective: "Identificar una necesidad mediante una conversación y acordar una acción de apoyo.",
      durationMin: 40,
      video: [
        [
          "Taller de reparación en León en plena jornada.",
          "Un técnico tarda más en cerrar órdenes después de un cambio de sistema.",
          "Escucha activa"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La encargada escucha, confirma que necesita practicar el cierre y acuerda acompañar dos órdenes.",
          "Dar tiempo es parte de escuchar."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "Ambos fijan el viernes para revisar si ya puede cerrar órdenes por su cuenta. Para practicar: Reserva 15 minutos en privado y pide un ejemplo reciente de trabajo.",
          "Haz una conversación de escucha activa"
        ]
      ],
      lessons: [
        [
          "Preguntas abiertas",
          "Invita a contar hechos",
          [
            "Empieza con “¿Qué te está dificultando cerrar las órdenes?”. Una pregunta así permite descubrir pasos que el líder no ve.",
            "Si responde con una queja amplia, pide un caso reciente en vez de interrogar por cada error."
          ],
          "Una buena pregunta abre espacio para un ejemplo."
        ],
        [
          "Deja terminar",
          "Escucha antes de ofrecer soluciones",
          [
            "Reserva unos segundos de silencio cuando la otra persona haga una pausa.",
            "Si te descubres preparando tu respuesta, vuelve al último detalle que escuchaste."
          ],
          "Dar tiempo es parte de escuchar."
        ],
        [
          "Parafrasea y confirma",
          "Comprueba qué entendiste",
          [
            "Resume una idea con tus palabras: “Entendí que el cierre se atora al validar el folio”.",
            "Pregunta si falta algo. Deja que la persona corrija el resumen sin defenderlo."
          ],
          "La comprobación evita resolver el problema equivocado."
        ],
        [
          "Necesidad y apoyo",
          "Aterriza una acción compartida",
          [
            "Diferencia la petición inicial de su necesidad. Pedir otro turno puede revelar que falta apoyo al cierre.",
            "Valida la necesidad y acuerda una acción, un responsable y una fecha de revisión."
          ],
          "Escuchar se traduce en un apoyo concreto y verificable."
        ]
      ],
      concepts: [
        [
          "Preguntas abiertas",
          "Empieza con “¿Qué te está dificultando cerrar las órdenes?”. Una pregunta así permite descubrir pasos que el líder no ve."
        ],
        [
          "Deja terminar",
          "Reserva unos segundos de silencio cuando la otra persona haga una pausa."
        ],
        [
          "Parafrasea y confirma",
          "Resume una idea con tus palabras: “Entendí que el cierre se atora al validar el folio”."
        ]
      ],
      example: [
        "MiPyME ficticia: taller de reparación en León.",
        "Un técnico tarda más en cerrar órdenes después de un cambio de sistema.",
        "La encargada escucha, confirma que necesita practicar el cierre y acuerda acompañar dos órdenes.",
        "Ambos fijan el viernes para revisar si ya puede cerrar órdenes por su cuenta."
      ],
      mistakes: [
        "Interrumpir con consejos.",
        "Confundir petición con necesidad.",
        "Prometer apoyo sin fecha."
      ],
      practices: [
        "Una buena pregunta abre espacio para un ejemplo.",
        "Dar tiempo es parte de escuchar.",
        "La comprobación evita resolver el problema equivocado."
      ],
      recommendations: [
        "Reserva 15 minutos en privado y pide un ejemplo reciente de trabajo.",
        "Ten a la mano el recurso «Guía de escucha activa» al preparar el ejercicio.",
        "Escuchar se traduce en un apoyo concreto y verificable."
      ],
      resourceIds: [
        "rec-empatia-1",
        "rec-empatia-2"
      ],
      task: {
        name: "Haz una conversación de escucha activa",
        isMain: true,
        objective: "Identificar una necesidad mediante una conversación y acordar una acción de apoyo.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Guía de escucha activa» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "30 minutos más una revisión breve",
        window: "semana",
        steps: [
          "Reserva 15 minutos en privado y pide un ejemplo reciente de trabajo.",
          "Deja terminar, parafrasea y confirma qué necesita la persona.",
          "Acordad una acción de apoyo, quién la hará y cuándo revisarán si sirvió."
        ],
        example: "La encargada escucha, confirma que necesita practicar el cierre y acuerda acompañar dos órdenes.",
        resourceIds: [
          "rec-empatia-1",
          "rec-empatia-2"
        ],
        phrases: [
          "Entendí que el cierre se atora al validar el folio. ¿Es así?",
          "¿Qué apoyo te serviría esta semana?"
        ],
        expectedResult: "Fecha para verificar si el apoyo sirvió.",
        successIndicators: [
          "Necesidad laboral confirmada por la persona",
          "Acción de apoyo con responsable",
          "Fecha para verificar si el apoyo sirvió"
        ],
        reflectionPrompt: "¿Qué necesidad apareció cuando escuchaste sin interrumpir?"
      },
      expectedResult: "Ambos fijan el viernes para revisar si ya puede cerrar órdenes por su cuenta.",
      indicators: [
        "Necesidad laboral confirmada por la persona",
        "Acción de apoyo con responsable",
        "Fecha para verificar si el apoyo sirvió"
      ],
      reflection: "¿Qué necesidad apareció cuando escuchaste sin interrumpir?"
    },
    {
      title: "Empatía en situaciones laborales",
      description: "Comprende el trabajo desde otro puesto y haz visible el trabajo en competencia en situaciones del trabajo diario.",
      objective: "Ajustar el apoyo a situaciones de trabajo con criterios claros.",
      durationMin: 35,
      video: [
        [
          "Despacho contable de Mérida en plena jornada.",
          "Durante el cierre mensual, una auxiliar recibe dos entregas urgentes de jefaturas distintas.",
          "Empatía en situaciones laborales"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La coordinadora valida la presión, acuerda prioridades y consigue que ambas jefaturas confirmen el orden.",
          "El apoyo puede ser quitar un obstáculo."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "La auxiliar puede terminar la entrega más urgente y sabe cuándo retomar la segunda. Para practicar: Identifica las tareas que compiten por el mismo tiempo.",
          "Acuerda un ajuste de apoyo laboral"
        ]
      ],
      lessons: [
        [
          "Perspectivas distintas",
          "Comprende el trabajo desde otro puesto",
          [
            "Pregunta qué decisión y qué información llegan tarde a ese puesto.",
            "Dibuja junto a la persona un paso del proceso para comparar versiones."
          ],
          "La perspectiva se contrasta con ejemplos."
        ],
        [
          "Cargas y prioridades",
          "Haz visible el trabajo en competencia",
          [
            "Enumera los pedidos activos y las fechas que compiten por las mismas horas.",
            "Acordad qué cambia de prioridad y quién avisará a las personas afectadas."
          ],
          "El apoyo puede ser quitar un obstáculo."
        ],
        [
          "Límites del apoyo",
          "Ofrece opciones que puedas sostener",
          [
            "Aclara qué horario, tiempo o recurso puedes aportar y durante cuánto.",
            "Si te piden un cambio que no puedes autorizar, indica con quién se revisa y cuándo habrá respuesta."
          ],
          "La empatía admite límites claros."
        ],
        [
          "Seguimiento respetuoso",
          "Revisa el efecto sin exponer a nadie",
          [
            "Pregunta en privado si el ajuste ayudó con el problema acordado.",
            "Conserva solo acuerdos de trabajo y evita guardar asuntos personales."
          ],
          "Da seguimiento al acuerdo con discreción."
        ]
      ],
      concepts: [
        [
          "Perspectivas distintas",
          "Pregunta qué decisión y qué información llegan tarde a ese puesto."
        ],
        [
          "Cargas y prioridades",
          "Enumera los pedidos activos y las fechas que compiten por las mismas horas."
        ],
        [
          "Límites del apoyo",
          "Aclara qué horario, tiempo o recurso puedes aportar y durante cuánto."
        ]
      ],
      example: [
        "MiPyME ficticia: despacho contable de Mérida.",
        "Durante el cierre mensual, una auxiliar recibe dos entregas urgentes de jefaturas distintas.",
        "La coordinadora valida la presión, acuerda prioridades y consigue que ambas jefaturas confirmen el orden.",
        "La auxiliar puede terminar la entrega más urgente y sabe cuándo retomar la segunda."
      ],
      mistakes: [
        "Suponer cómo trabaja otro puesto.",
        "Aceptar dos plazos incompatibles.",
        "Registrar asuntos personales innecesarios."
      ],
      practices: [
        "La perspectiva se contrasta con ejemplos.",
        "El apoyo puede ser quitar un obstáculo.",
        "La empatía admite límites claros."
      ],
      recommendations: [
        "Identifica las tareas que compiten por el mismo tiempo.",
        "Ten a la mano el recurso «Plantilla de conversación empática» al preparar el ejercicio.",
        "Da seguimiento al acuerdo con discreción."
      ],
      resourceIds: [
        "rec-empatia-2"
      ],
      task: {
        name: "Acuerda un ajuste de apoyo laboral",
        objective: "Ajustar el apoyo a situaciones de trabajo con criterios claros.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Plantilla de conversación empática» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Identifica las tareas que compiten por el mismo tiempo.",
          "Pregunta qué ajuste aliviaría la carga y confirma qué puedes autorizar.",
          "Avisa el nuevo orden y revisa el resultado en la fecha acordada."
        ],
        example: "La coordinadora valida la presión, acuerda prioridades y consigue que ambas jefaturas confirmen el orden.",
        resourceIds: [
          "rec-empatia-2"
        ],
        phrases: [
          "¿Qué entrega se complica si movemos la otra?",
          "Puedo ayudarte a validar hasta el viernes."
        ],
        expectedResult: "Seguimiento sin registrar asuntos personales.",
        successIndicators: [
          "Dos prioridades ordenadas",
          "Un ajuste de apoyo con duración definida",
          "Seguimiento sin registrar asuntos personales"
        ],
        reflectionPrompt: "¿Qué apoyo redujo la carga y qué debería ajustarse?"
      },
      expectedResult: "La auxiliar puede terminar la entrega más urgente y sabe cuándo retomar la segunda.",
      indicators: [
        "Dos prioridades ordenadas",
        "Un ajuste de apoyo con duración definida",
        "Seguimiento sin registrar asuntos personales"
      ],
      reflection: "¿Qué apoyo redujo la carga y qué debería ajustarse?"
    },
    {
      title: "Gestión empática de conflictos",
      description: "Encuentra qué necesita cada lado y da tiempo equivalente a cada parte en situaciones del trabajo diario.",
      objective: "Facilitar un acuerdo entre personas que comparten un problema de trabajo.",
      durationMin: 30,
      video: [
        [
          "Pequeña fábrica de uniformes en Toluca en plena jornada.",
          "Corte y costura se culpan por lotes incompletos al cambiar de turno.",
          "Gestión empática de conflictos"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La supervisora da turnos para explicar hechos y las áreas acuerdan verificar cantidades al entregar.",
          "El turno de palabra ayuda a bajar la tensión."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "El turno siguiente puede levantar faltantes antes de empezar a coser. Para practicar: Pide a ambas partes un hecho, su efecto y una necesidad.",
          "Facilita un acuerdo de coordinación"
        ]
      ],
      lessons: [
        [
          "Intereses detrás de posiciones",
          "Encuentra qué necesita cada lado",
          [
            "“Quiero que firmen todo” puede reflejar una necesidad de trazabilidad.",
            "Pregunta qué problema se repite y qué les serviría para evitarlo."
          ],
          "Las necesidades permiten abrir más de una solución."
        ],
        [
          "Turnos de conversación",
          "Da tiempo equivalente a cada parte",
          [
            "Pide un hecho, un efecto y una necesidad por turno.",
            "Intervén cuando aparezcan etiquetas o interrupciones y vuelve al ejemplo."
          ],
          "El turno de palabra ayuda a bajar la tensión."
        ],
        [
          "Reglas de prueba",
          "Diseña un acuerdo pequeño",
          [
            "Elijan una conducta que ambas partes puedan sostener durante una semana.",
            "Si la entrega requiere conteo, escriban cuándo y quién lo confirma."
          ],
          "Un acuerdo concreto se puede comprobar."
        ],
        [
          "Revisión del acuerdo",
          "Ajusta con las dos partes",
          [
            "Trae dos ejemplos de cuándo funcionó y cuándo falló la regla.",
            "Si quedan asuntos fuera de tu función, acuerda el canal adecuado para tratarlos."
          ],
          "El seguimiento permite ajustar antes de que vuelva el conflicto."
        ]
      ],
      concepts: [
        [
          "Intereses detrás de posiciones",
          "“Quiero que firmen todo” puede reflejar una necesidad de trazabilidad."
        ],
        [
          "Turnos de conversación",
          "Pide un hecho, un efecto y una necesidad por turno."
        ],
        [
          "Reglas de prueba",
          "Elijan una conducta que ambas partes puedan sostener durante una semana."
        ]
      ],
      example: [
        "MiPyME ficticia: pequeña fábrica de uniformes en Toluca.",
        "Corte y costura se culpan por lotes incompletos al cambiar de turno.",
        "La supervisora da turnos para explicar hechos y las áreas acuerdan verificar cantidades al entregar.",
        "El turno siguiente puede levantar faltantes antes de empezar a coser."
      ],
      mistakes: [
        "Pedir que alguien acepte la versión del otro.",
        "Discutir intenciones.",
        "Imponer una regla a un solo turno."
      ],
      practices: [
        "Las necesidades permiten abrir más de una solución.",
        "El turno de palabra ayuda a bajar la tensión.",
        "Un acuerdo concreto se puede comprobar."
      ],
      recommendations: [
        "Pide a ambas partes un hecho, su efecto y una necesidad.",
        "Ten a la mano el recurso «Guía de resolución de conflictos» al preparar el ejercicio.",
        "El seguimiento permite ajustar antes de que vuelva el conflicto."
      ],
      resourceIds: [
        "rec-empatia-4"
      ],
      task: {
        name: "Facilita un acuerdo de coordinación",
        objective: "Facilitar un acuerdo entre personas que comparten un problema de trabajo.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Guía de resolución de conflictos» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Pide a ambas partes un hecho, su efecto y una necesidad.",
          "Resume la necesidad compartida y acuerden una conducta para probar.",
          "Revisen una entrega de cada turno con la nueva regla."
        ],
        example: "La supervisora da turnos para explicar hechos y las áreas acuerdan verificar cantidades al entregar.",
        resourceIds: [
          "rec-empatia-4"
        ],
        phrases: [
          "¿Qué necesitabas para aceptar ese lote?",
          "¿Qué comprobación pueden hacer ambos turnos?"
        ],
        expectedResult: "Regla de ensayo con revisión.",
        successIndicators: [
          "Hecho aportado por cada parte",
          "Necesidad compartida",
          "Regla de ensayo con revisión"
        ],
        reflectionPrompt: "¿Qué cambió al preguntar por una necesidad de cada parte?"
      },
      expectedResult: "El turno siguiente puede levantar faltantes antes de empezar a coser.",
      indicators: [
        "Hecho aportado por cada parte",
        "Necesidad compartida",
        "Regla de ensayo con revisión"
      ],
      reflection: "¿Qué cambió al preguntar por una necesidad de cada parte?"
    }
  ],
  resources: [
    {
      id: "rec-empatia-1",
      title: "Guía de escucha activa",
      type: "guia",
      description: "Material de trabajo para escucha activa.",
      sections: [
        {
          heading: "Antes",
          paragraphs: [
            "Aparta 15 minutos y silencia el teléfono."
          ]
        },
        {
          heading: "Durante",
          paragraphs: [
            "Pregunta qué ocurrió, deja terminar y confirma con tus palabras."
          ]
        },
        {
          heading: "Después",
          paragraphs: [
            "Acordad qué apoyo es posible y cuándo revisar."
          ]
        }
      ]
    },
    {
      id: "rec-empatia-2",
      title: "Plantilla de conversación empática",
      type: "plantilla",
      description: "Material de trabajo para empatía en situaciones laborales.",
      sections: [
        {
          heading: "Registro",
          paragraphs: [
            "Situación observable / Lo que entendí / Necesidad confirmada / Apoyo / Fecha de revisión."
          ]
        }
      ]
    },
    {
      id: "rec-empatia-3",
      title: "Checklist de inteligencia emocional",
      type: "checklist",
      description: "Material de trabajo para inteligencia emocional.",
      sections: [
        {
          heading: "Antes de responder",
          checklist: [
            "Identifiqué mi emoción.",
            "Separé hechos de interpretaciones.",
            "Puedo hablar sin alzar la voz.",
            "Sé cuándo pedir una pausa."
          ]
        }
      ]
    },
    {
      id: "rec-empatia-4",
      title: "Guía de resolución de conflictos",
      type: "guia",
      description: "Material de trabajo para gestión empática de conflictos.",
      sections: [
        {
          heading: "Escuchar",
          paragraphs: [
            "Pide a cada parte un hecho y un efecto, sin interrupciones."
          ]
        },
        {
          heading: "Acordar",
          paragraphs: [
            "Identifica una necesidad compartida y elige una regla que puedan probar una semana."
          ]
        },
        {
          heading: "Revisar",
          paragraphs: [
            "Comprueba qué funcionó con ambas partes."
          ]
        }
      ]
    }
  ]
});
