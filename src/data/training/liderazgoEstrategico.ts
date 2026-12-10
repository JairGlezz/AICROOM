import { buildCourse } from './builder';

export const liderazgoEstrategico = buildCourse({
  id: "liderazgo_estrategico",
  objective: "Elegir prioridades y probar mejoras de productividad con el equipo y con evidencia del trabajo.",
  video: [
    [
      "Escena en una taller de maquinado de San Luis Potosí.",
      "Se pierden minutos cada vez que cambia el tipo de pieza porque faltan herramientas junto a la máquina. En la capacitación trabajarás con situaciones como esta.",
      "Elegir prioridades y probar mejoras de productividad con el equipo y con evidencia del trabajo."
    ],
    [
      "Mapa de la capacitación.",
      "Recorrerás pensamiento estratégico, creatividad e innovación, toma de decisiones, gestión del cambio. Cada módulo termina con una acción para tu área.",
      "Cuatro módulos y cuatro retos prácticos"
    ],
    [
      "El equipo prepara una actividad en su lugar de trabajo.",
      "El equipo propone un carro de preparación, una lista y un horario escalonado. Decide probar el carro en una máquina. El reto principal te invita a practicar con un caso de tu equipo.",
      "Prueba una iniciativa de mejora con tu equipo"
    ]
  ],
  modules: [
    {
      title: "Pensamiento estratégico",
      description: "Elige dónde vale la pena invertir tiempo y define cómo se verá el cambio en situaciones del trabajo diario.",
      objective: "Convertir una prioridad de negocio en una meta operativa medible.",
      durationMin: 30,
      video: [
        [
          "Tienda de refacciones de Monterrey en plena jornada.",
          "Se prometen entregas el mismo día, pero faltan datos de existencias.",
          "Pensamiento estratégico"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "El dueño prioriza confirmar disponibilidad antes de prometer y mide pedidos confirmados por turno.",
          "Fija un resultado que el equipo pueda reconocer."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "El equipo tiene un criterio común para responder al cliente. Para practicar: Compara dos problemas recurrentes por su impacto sobre clientes y tiempo.",
          "Define una prioridad medible"
        ]
      ],
      lessons: [
        [
          "Prioridades",
          "Elige dónde vale la pena invertir tiempo",
          [
            "Compara el impacto de dos problemas frecuentes sobre clientes y horas del equipo.",
            "Escoge uno que el área pueda mover en el siguiente mes."
          ],
          "Priorizar implica decidir qué esperará."
        ],
        [
          "Metas observables",
          "Define cómo se verá el cambio",
          [
            "Cambia “mejorar entregas” por “confirmar existencia antes de prometer fecha”.",
            "Cuenta diez pedidos por turno y comprueba cuántos respetan el criterio."
          ],
          "Fija un resultado que el equipo pueda reconocer."
        ],
        [
          "Horizontes de trabajo",
          "Distingue el turno de las próximas semanas",
          [
            "Resuelve la urgencia de hoy y reserva tiempo para evitar que se repita.",
            "Incluye un hito semanal que acerque a la meta del mes."
          ],
          "La agenda muestra qué prioridad vas a sostener."
        ],
        [
          "Recursos y límites",
          "Planea con recursos disponibles",
          [
            "Identifica las horas, herramientas y permisos necesarios para la primera prueba.",
            "Si falta capacidad, reduce el alcance antes de sumar compromisos."
          ],
          "Una prioridad sin capacidad reservada se queda en intención."
        ]
      ],
      concepts: [
        [
          "Prioridades",
          "Compara el impacto de dos problemas frecuentes sobre clientes y horas del equipo."
        ],
        [
          "Metas observables",
          "Cambia “mejorar entregas” por “confirmar existencia antes de prometer fecha”."
        ],
        [
          "Horizontes de trabajo",
          "Resuelve la urgencia de hoy y reserva tiempo para evitar que se repita."
        ]
      ],
      example: [
        "MiPyME ficticia: tienda de refacciones de Monterrey.",
        "Se prometen entregas el mismo día, pero faltan datos de existencias.",
        "El dueño prioriza confirmar disponibilidad antes de prometer y mide pedidos confirmados por turno.",
        "El equipo tiene un criterio común para responder al cliente."
      ],
      mistakes: [
        "Elegir demasiadas prioridades.",
        "Confundir tareas con resultados.",
        "Contar con horas ya comprometidas."
      ],
      practices: [
        "Priorizar implica decidir qué esperará.",
        "Fija un resultado que el equipo pueda reconocer.",
        "La agenda muestra qué prioridad vas a sostener."
      ],
      recommendations: [
        "Compara dos problemas recurrentes por su impacto sobre clientes y tiempo.",
        "Ten a la mano el recurso «Formato de planificación estratégica» al preparar el ejercicio.",
        "Una prioridad sin capacidad reservada se queda en intención."
      ],
      resourceIds: [
        "rec-liderazgo_estrategico-3"
      ],
      task: {
        name: "Define una prioridad medible",
        objective: "Convertir una prioridad de negocio en una meta operativa medible.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Formato de planificación estratégica» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Compara dos problemas recurrentes por su impacto sobre clientes y tiempo.",
          "Elige una prioridad, escribe el resultado esperado y registra su punto de partida.",
          "Reserva tiempo para la primera acción y acuerda la revisión."
        ],
        example: "El dueño prioriza confirmar disponibilidad antes de prometer y mide pedidos confirmados por turno.",
        resourceIds: [
          "rec-liderazgo_estrategico-3"
        ],
        phrases: [
          "¿Qué resultado podemos mejorar este mes?",
          "¿Qué puede esperar si elegimos esto?"
        ],
        expectedResult: "Tiempo reservado para actuar.",
        successIndicators: [
          "Prioridad vinculada a un resultado",
          "Dato inicial del indicador",
          "Tiempo reservado para actuar"
        ],
        reflectionPrompt: "¿Qué tarea dejaste para después al elegir esta prioridad?"
      },
      expectedResult: "El equipo tiene un criterio común para responder al cliente.",
      indicators: [
        "Prioridad vinculada a un resultado",
        "Dato inicial del indicador",
        "Tiempo reservado para actuar"
      ],
      reflection: "¿Qué tarea dejaste para después al elegir esta prioridad?"
    },
    {
      title: "Creatividad e innovación",
      description: "Define el problema sin prescribir la solución y pide propuestas desde distintos puestos en situaciones del trabajo diario.",
      objective: "Generar y probar alternativas con el equipo para un problema real de productividad.",
      durationMin: 40,
      video: [
        [
          "Taller de maquinado de San Luis Potosí en plena jornada.",
          "Se pierden minutos cada vez que cambia el tipo de pieza porque faltan herramientas junto a la máquina.",
          "Creatividad e innovación"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "El equipo propone un carro de preparación, una lista y un horario escalonado. Decide probar el carro en una máquina.",
          "Primero amplía las opciones, después evalúalas."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "La prueba permite comparar tiempos de cambio antes de decidir si se extiende. Para practicar: Mide un problema real de productividad y formula una pregunta de mejora.",
          "Prueba una iniciativa de mejora con tu equipo"
        ]
      ],
      lessons: [
        [
          "Pregunta de mejora",
          "Define el problema sin prescribir la solución",
          [
            "Usa “¿Cómo reducimos el tiempo de cambio de pieza en la máquina 2?”.",
            "Incluye el momento, el lugar y el dato disponible para que el equipo pueda proponer."
          ],
          "La pregunta orienta ideas sin elegirlas por adelantado."
        ],
        [
          "Generación de alternativas",
          "Pide propuestas desde distintos puestos",
          [
            "Dale tiempo a cada persona para escribir una idea antes de hacer la ronda.",
            "Agrupa ideas parecidas y pide una opción que se pueda probar con recursos actuales."
          ],
          "Primero amplía las opciones, después evalúalas."
        ],
        [
          "Diseño de pruebas",
          "Prueba una idea a escala pequeña",
          [
            "Limita el cambio a una máquina, una ruta o un turno y define la duración.",
            "Compara el indicador con el dato inicial manteniendo el mismo criterio de medición."
          ],
          "Una prueba pequeña permite corregir con rapidez."
        ],
        [
          "Aprender del resultado",
          "Decide qué hacer con lo observado",
          [
            "Revisa con el equipo qué ayudó, qué esfuerzo agregó y qué quedó fuera del control del turno.",
            "Documenta si se amplía, se ajusta o se retira el cambio y por qué."
          ],
          "Innovar incluye aprender de una idea que no funcionó."
        ]
      ],
      concepts: [
        [
          "Pregunta de mejora",
          "Usa “¿Cómo reducimos el tiempo de cambio de pieza en la máquina 2?”."
        ],
        [
          "Generación de alternativas",
          "Dale tiempo a cada persona para escribir una idea antes de hacer la ronda."
        ],
        [
          "Diseño de pruebas",
          "Limita el cambio a una máquina, una ruta o un turno y define la duración."
        ]
      ],
      example: [
        "MiPyME ficticia: taller de maquinado de San Luis Potosí.",
        "Se pierden minutos cada vez que cambia el tipo de pieza porque faltan herramientas junto a la máquina.",
        "El equipo propone un carro de preparación, una lista y un horario escalonado. Decide probar el carro en una máquina.",
        "La prueba permite comparar tiempos de cambio antes de decidir si se extiende."
      ],
      mistakes: [
        "Presentar una solución como única opción.",
        "Descartar ideas durante la lluvia.",
        "Cambiar varias cosas a la vez."
      ],
      practices: [
        "La pregunta orienta ideas sin elegirlas por adelantado.",
        "Primero amplía las opciones, después evalúalas.",
        "Una prueba pequeña permite corregir con rapidez."
      ],
      recommendations: [
        "Mide un problema real de productividad y formula una pregunta de mejora.",
        "Ten a la mano el recurso «Plantilla de lluvia de ideas» al preparar el ejercicio.",
        "Innovar incluye aprender de una idea que no funcionó."
      ],
      resourceIds: [
        "rec-liderazgo_estrategico-2",
        "rec-liderazgo_estrategico-3"
      ],
      task: {
        name: "Prueba una iniciativa de mejora con tu equipo",
        isMain: true,
        objective: "Generar y probar alternativas con el equipo para un problema real de productividad.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Plantilla de lluvia de ideas» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "30 minutos más una revisión breve",
        window: "semana",
        steps: [
          "Mide un problema real de productividad y formula una pregunta de mejora.",
          "Genera alternativas con el equipo y elige una iniciativa pequeña.",
          "Prueba el cambio en un turno o proceso, compara el indicador y decide con el equipo qué ajustar."
        ],
        example: "El equipo propone un carro de preparación, una lista y un horario escalonado. Decide probar el carro en una máquina.",
        resourceIds: [
          "rec-liderazgo_estrategico-2",
          "rec-liderazgo_estrategico-3"
        ],
        phrases: [
          "¿Qué nos haría perder menos tiempo entre lotes?",
          "¿Cómo podemos probarlo en una sola máquina?"
        ],
        expectedResult: "Una iniciativa probada y comparada con el dato inicial.",
        successIndicators: [
          "Problema real con dato inicial",
          "Alternativas propuestas por el equipo",
          "Una iniciativa probada y comparada con el dato inicial"
        ],
        reflectionPrompt: "¿Qué aportó el equipo que no habrías descubierto por tu cuenta?"
      },
      expectedResult: "La prueba permite comparar tiempos de cambio antes de decidir si se extiende.",
      indicators: [
        "Problema real con dato inicial",
        "Alternativas propuestas por el equipo",
        "Una iniciativa probada y comparada con el dato inicial"
      ],
      reflection: "¿Qué aportó el equipo que no habrías descubierto por tu cuenta?"
    },
    {
      title: "Toma de decisiones",
      description: "Define qué importa antes de puntuar y distingue los datos de lo que imaginas en situaciones del trabajo diario.",
      objective: "Comparar alternativas y justificar una decisión considerando evidencia e incertidumbre.",
      durationMin: 35,
      video: [
        [
          "Servicio de mensajería de Tijuana en plena jornada.",
          "Hay retrasos en una ruta extensa y el personal propone dividirla o ajustar las ventanas.",
          "Toma de decisiones"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La supervisora compara costo, entregas a tiempo y horas disponibles, y prueba ajustar ventanas en una zona.",
          "Un supuesto visible puede ponerse a prueba."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "El equipo conoce el criterio para decidir si mantener el cambio. Para practicar: Escribe dos alternativas y el resultado que deben resolver.",
          "Compara dos alternativas con una matriz"
        ]
      ],
      lessons: [
        [
          "Criterios de decisión",
          "Define qué importa antes de puntuar",
          [
            "Escribe qué resultado esperas, cuánto tiempo puedes invertir y qué límites debes respetar.",
            "Si la seguridad es indispensable, usa ese criterio como requisito de entrada."
          ],
          "Los criterios evitan elegir solo por preferencia."
        ],
        [
          "Evidencia e hipótesis",
          "Distingue los datos de lo que imaginas",
          [
            "Anota el tiempo actual de cada ruta y marca con claridad las estimaciones.",
            "Pregunta qué dato barato se puede conseguir antes de elegir."
          ],
          "Un supuesto visible puede ponerse a prueba."
        ],
        [
          "Costos y riesgos",
          "Considera el trabajo que la decisión desplaza",
          [
            "Una opción barata en dinero puede ocupar más tiempo del turno.",
            "Registra qué podría salir mal y cuándo sería necesario parar."
          ],
          "Compara esfuerzo, impacto y riesgo de cada alternativa."
        ],
        [
          "Decisión revisable",
          "Explica la elección y fija su revisión",
          [
            "Comunica qué alternativa eliges y los datos que inclinaron la decisión.",
            "Define la señal que justificaría cambiar de rumbo."
          ],
          "Una decisión revisable tiene un criterio de salida."
        ]
      ],
      concepts: [
        [
          "Criterios de decisión",
          "Escribe qué resultado esperas, cuánto tiempo puedes invertir y qué límites debes respetar."
        ],
        [
          "Evidencia e hipótesis",
          "Anota el tiempo actual de cada ruta y marca con claridad las estimaciones."
        ],
        [
          "Costos y riesgos",
          "Una opción barata en dinero puede ocupar más tiempo del turno."
        ]
      ],
      example: [
        "MiPyME ficticia: servicio de mensajería de Tijuana.",
        "Hay retrasos en una ruta extensa y el personal propone dividirla o ajustar las ventanas.",
        "La supervisora compara costo, entregas a tiempo y horas disponibles, y prueba ajustar ventanas en una zona.",
        "El equipo conoce el criterio para decidir si mantener el cambio."
      ],
      mistakes: [
        "Modificar los criterios al ver los resultados.",
        "Tratar una estimación como un dato.",
        "Decidir sin revisar riesgos."
      ],
      practices: [
        "Los criterios evitan elegir solo por preferencia.",
        "Un supuesto visible puede ponerse a prueba.",
        "Compara esfuerzo, impacto y riesgo de cada alternativa."
      ],
      recommendations: [
        "Escribe dos alternativas y el resultado que deben resolver.",
        "Ten a la mano el recurso «Matriz de toma de decisiones» al preparar el ejercicio.",
        "Una decisión revisable tiene un criterio de salida."
      ],
      resourceIds: [
        "rec-liderazgo_estrategico-1"
      ],
      task: {
        name: "Compara dos alternativas con una matriz",
        objective: "Comparar alternativas y justificar una decisión considerando evidencia e incertidumbre.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Matriz de toma de decisiones» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Escribe dos alternativas y el resultado que deben resolver.",
          "Usa la matriz para comparar impacto, esfuerzo y riesgo. Señala los supuestos.",
          "Explica tu decisión y qué dato o fecha hará que la revises."
        ],
        example: "La supervisora compara costo, entregas a tiempo y horas disponibles, y prueba ajustar ventanas en una zona.",
        resourceIds: [
          "rec-liderazgo_estrategico-1"
        ],
        phrases: [
          "¿En qué dato basamos esta calificación?",
          "¿Qué haría que cambiemos la decisión?"
        ],
        expectedResult: "Motivo y condición de revisión registrados.",
        successIndicators: [
          "Criterios aplicados a todas las opciones",
          "Datos separados de supuestos",
          "Motivo y condición de revisión registrados"
        ],
        reflectionPrompt: "¿Qué supuesto podría cambiar la decisión?"
      },
      expectedResult: "El equipo conoce el criterio para decidir si mantener el cambio.",
      indicators: [
        "Criterios aplicados a todas las opciones",
        "Datos separados de supuestos",
        "Motivo y condición de revisión registrados"
      ],
      reflection: "¿Qué supuesto podría cambiar la decisión?"
    },
    {
      title: "Gestión del cambio",
      description: "Explica qué problema concreto resuelve y identifica de dónde viene la objeción en situaciones del trabajo diario.",
      objective: "Introducir un cambio de proceso en pasos cortos y ajustar con el equipo.",
      durationMin: 30,
      video: [
        [
          "Oficina de compras de Morelia en plena jornada.",
          "La nueva solicitud digital se anunció por correo y algunos pedidos siguen llegando en papel.",
          "Gestión del cambio"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La jefa demuestra el formulario en un turno, acompaña los primeros pedidos y elimina un campo innecesario.",
          "Una objeción puede señalar una barrera real."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "Se registra cuántos pedidos entran completos y a quién acudir si falla el formulario. Para practicar: Demuestra el nuevo proceso con un ejemplo y acompaña las primeras ejecuciones.",
          "Acompaña el primer ciclo de un cambio"
        ]
      ],
      lessons: [
        [
          "Propósito del cambio",
          "Explica qué problema concreto resuelve",
          [
            "Empieza con un caso reciente que las personas conozcan y el costo que tuvo para el equipo.",
            "Indica desde cuándo aplica y dónde conseguir apoyo el primer día."
          ],
          "La gente necesita entender qué hará distinto y para qué."
        ],
        [
          "Dudas y resistencia",
          "Identifica de dónde viene la objeción",
          [
            "Pregunta qué parte cuesta más y observa una ejecución real.",
            "Distingue dudas de capacitación, dificultades del proceso y preocupaciones sobre la carga."
          ],
          "Una objeción puede señalar una barrera real."
        ],
        [
          "Acompañamiento inicial",
          "Practica junto al equipo",
          [
            "Modela la tarea con un ejemplo breve y deja que alguien la repita con ayuda.",
            "Pon un contacto y horario para resolver dudas durante la transición."
          ],
          "La práctica guiada facilita las primeras ejecuciones."
        ],
        [
          "Adopción y ajuste",
          "Observa el uso en el siguiente ciclo",
          [
            "Cuenta cuántas solicitudes pasan por el proceso nuevo y por qué se usó el anterior cuando ocurrió.",
            "Elige un ajuste con el equipo y comunica qué quedó vigente."
          ],
          "La adopción se observa en el trabajo, no en el anuncio."
        ]
      ],
      concepts: [
        [
          "Propósito del cambio",
          "Empieza con un caso reciente que las personas conozcan y el costo que tuvo para el equipo."
        ],
        [
          "Dudas y resistencia",
          "Pregunta qué parte cuesta más y observa una ejecución real."
        ],
        [
          "Acompañamiento inicial",
          "Modela la tarea con un ejemplo breve y deja que alguien la repita con ayuda."
        ]
      ],
      example: [
        "MiPyME ficticia: oficina de compras de Morelia.",
        "La nueva solicitud digital se anunció por correo y algunos pedidos siguen llegando en papel.",
        "La jefa demuestra el formulario en un turno, acompaña los primeros pedidos y elimina un campo innecesario.",
        "Se registra cuántos pedidos entran completos y a quién acudir si falla el formulario."
      ],
      mistakes: [
        "Confundir anuncios con adopción.",
        "Ignorar barreras del proceso.",
        "Cambiar una regla sin indicar cuándo aplica."
      ],
      practices: [
        "La gente necesita entender qué hará distinto y para qué.",
        "Una objeción puede señalar una barrera real.",
        "La práctica guiada facilita las primeras ejecuciones."
      ],
      recommendations: [
        "Demuestra el nuevo proceso con un ejemplo y acompaña las primeras ejecuciones.",
        "Ten a la mano el recurso «Guía de mejora continua» al preparar el ejercicio.",
        "La adopción se observa en el trabajo, no en el anuncio."
      ],
      resourceIds: [
        "rec-liderazgo_estrategico-4"
      ],
      task: {
        name: "Acompaña el primer ciclo de un cambio",
        objective: "Introducir un cambio de proceso en pasos cortos y ajustar con el equipo.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Guía de mejora continua» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Demuestra el nuevo proceso con un ejemplo y acompaña las primeras ejecuciones.",
          "Pregunta qué impide usarlo y reúne ejemplos del turno.",
          "Mide la adopción y acuerden un ajuste para el siguiente ciclo."
        ],
        example: "La jefa demuestra el formulario en un turno, acompaña los primeros pedidos y elimina un campo innecesario.",
        resourceIds: [
          "rec-liderazgo_estrategico-4"
        ],
        phrases: [
          "¿Qué parte te obliga a volver al proceso anterior?",
          "Mañana revisamos qué solicitudes entraron completas."
        ],
        expectedResult: "Indicador de adopción revisado.",
        successIndicators: [
          "Demostración del nuevo paso",
          "Una barrera del turno identificada",
          "Indicador de adopción revisado"
        ],
        reflectionPrompt: "¿Qué dificultad apareció al practicar que no se vio al anunciar el cambio?"
      },
      expectedResult: "Se registra cuántos pedidos entran completos y a quién acudir si falla el formulario.",
      indicators: [
        "Demostración del nuevo paso",
        "Una barrera del turno identificada",
        "Indicador de adopción revisado"
      ],
      reflection: "¿Qué dificultad apareció al practicar que no se vio al anunciar el cambio?"
    }
  ],
  resources: [
    {
      id: "rec-liderazgo_estrategico-1",
      title: "Matriz de toma de decisiones",
      type: "matriz",
      description: "Material de trabajo para toma de decisiones.",
      sections: [
        {
          heading: "Comparación",
          table: {
            columns: [
              "Alternativa",
              "Impacto en el problema",
              "Esfuerzo",
              "Riesgo",
              "Evidencia"
            ],
            rows: [
              [
                "___",
                "___",
                "___",
                "___",
                "___"
              ]
            ]
          }
        }
      ]
    },
    {
      id: "rec-liderazgo_estrategico-2",
      title: "Plantilla de lluvia de ideas",
      type: "plantilla",
      description: "Material de trabajo para creatividad e innovación.",
      sections: [
        {
          heading: "Antes de evaluar",
          items: [
            "Escribe el problema como pregunta.",
            "Recoge una idea por tarjeta y agrupa las similares.",
            "Conserva una alternativa que se pueda probar esta semana."
          ]
        }
      ]
    },
    {
      id: "rec-liderazgo_estrategico-3",
      title: "Formato de planificación estratégica",
      type: "formato",
      description: "Material de trabajo para pensamiento estratégico.",
      sections: [
        {
          heading: "Plan de una hoja",
          paragraphs: [
            "Resultado esperado / Indicador y dato inicial / Prioridad / Responsable / Fecha de revisión."
          ]
        }
      ]
    },
    {
      id: "rec-liderazgo_estrategico-4",
      title: "Guía de mejora continua",
      type: "guia",
      description: "Material de trabajo para gestión del cambio.",
      sections: [
        {
          heading: "Ciclo de prueba",
          items: [
            "Mide el punto de partida.",
            "Prueba un cambio pequeño durante un periodo definido.",
            "Compara los resultados y decide si se mantiene, ajusta o retira."
          ]
        }
      ]
    }
  ]
});
