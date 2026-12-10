import { buildCourse } from './builder';

export const comunicacionAsertiva = buildCourse({
  id: "comunicacion_asertiva",
  objective: "Expresar necesidades y límites con claridad y conducir conversaciones que terminen con acuerdos.",
  video: [
    [
      "Escena en una clínica dental de Culiacán.",
      "Recepción interpreta una instrucción escrita sobre horarios como un reclamo público. En la capacitación trabajarás con situaciones como esta.",
      "Expresar necesidades y límites con claridad y conducir conversaciones que terminen con acuerdos."
    ],
    [
      "Mapa de la capacitación.",
      "Recorrerás fundamentos de la comunicación asertiva, comunicación verbal y no verbal, retroalimentación constructiva, conversaciones difíciles. Cada módulo termina con una acción para tu área.",
      "Cuatro módulos y cuatro retos prácticos"
    ],
    [
      "El equipo prepara una actividad en su lugar de trabajo.",
      "Describe una conducta de trabajo, escucha el contexto y acuerda con la persona qué hará distinto y cuándo lo revisarán.",
      "Da retroalimentación constructiva y cierra con acuerdos"
    ]
  ],
  modules: [
    {
      title: "Fundamentos de la comunicación asertiva",
      description: "Detecta peticiones demasiado indirectas y sustituye acusaciones por hechos en situaciones del trabajo diario.",
      objective: "Distinguir pasividad, agresión y asertividad al formular un mensaje claro.",
      durationMin: 30,
      video: [
        [
          "Tienda de abarrotes de Veracruz en plena jornada.",
          "Dos turnos no entregan sus cortes a tiempo y el encargado alterna silencio con regaños.",
          "Fundamentos de la comunicación asertiva"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "El encargado describe el retraso y pide confirmar el corte antes de las 6, con un aviso si hay dificultades.",
          "Un hecho específico abre una conversación que una etiqueta cierra."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "Ambos turnos entienden el plazo y cómo avisar cuando no pueden cumplirlo. Para practicar: Elige una petición pendiente y describe el hecho sin etiquetas.",
          "Reformula una petición pendiente"
        ]
      ],
      lessons: [
        [
          "Estilo pasivo",
          "Detecta peticiones demasiado indirectas",
          [
            "Decir “a ver si luego lo revisamos” deja sin plazo una petición urgente.",
            "Si evitas hablar por miedo al desacuerdo, escribe primero la conducta que necesitas pedir."
          ],
          "Una petición ambigua suele dejar el problema intacto."
        ],
        [
          "Estilo agresivo",
          "Sustituye acusaciones por hechos",
          [
            "“Siempre dejas todo mal” mezcla varios problemas y ataca a la persona.",
            "Elige un caso y describe qué pasó, cuándo y qué efecto tuvo."
          ],
          "Un hecho específico abre una conversación que una etiqueta cierra."
        ],
        [
          "Estilo asertivo",
          "Pide con claridad y escucha la respuesta",
          [
            "Di qué necesitas, para cuándo y por qué importa al trabajo.",
            "Pregunta qué obstáculo ve la otra persona antes de cerrar un acuerdo."
          ],
          "La asertividad combina claridad y respeto."
        ],
        [
          "Claridad del mensaje",
          "Comprueba qué recibió la otra persona",
          [
            "Tras explicar un plazo o regla, pide que la persona confirme el siguiente paso con sus palabras.",
            "Aclara diferencias y deja registro cuando afectan a más turnos."
          ],
          "El mensaje queda claro cuando ambos entienden la misma acción."
        ]
      ],
      concepts: [
        [
          "Estilo pasivo",
          "Decir “a ver si luego lo revisamos” deja sin plazo una petición urgente."
        ],
        [
          "Estilo agresivo",
          "“Siempre dejas todo mal” mezcla varios problemas y ataca a la persona."
        ],
        [
          "Estilo asertivo",
          "Di qué necesitas, para cuándo y por qué importa al trabajo."
        ]
      ],
      example: [
        "MiPyME ficticia: tienda de abarrotes de Veracruz.",
        "Dos turnos no entregan sus cortes a tiempo y el encargado alterna silencio con regaños.",
        "El encargado describe el retraso y pide confirmar el corte antes de las 6, con un aviso si hay dificultades.",
        "Ambos turnos entienden el plazo y cómo avisar cuando no pueden cumplirlo."
      ],
      mistakes: [
        "Pedir con indirectas.",
        "Acusar con “siempre” o “nunca”.",
        "Prometer un plazo inviable."
      ],
      practices: [
        "Una petición ambigua suele dejar el problema intacto.",
        "Un hecho específico abre una conversación que una etiqueta cierra.",
        "La asertividad combina claridad y respeto."
      ],
      recommendations: [
        "Elige una petición pendiente y describe el hecho sin etiquetas.",
        "Ten a la mano el recurso «Ejemplos de frases asertivas» al preparar el ejercicio.",
        "El mensaje queda claro cuando ambos entienden la misma acción."
      ],
      resourceIds: [
        "rec-comunicacion_asertiva-3"
      ],
      task: {
        name: "Reformula una petición pendiente",
        objective: "Distinguir pasividad, agresión y asertividad al formular un mensaje claro.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Ejemplos de frases asertivas» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Elige una petición pendiente y describe el hecho sin etiquetas.",
          "Formula la conducta y el plazo. Ensaya con voz calmada.",
          "Haz la petición y confirma lo que la otra persona puede cumplir."
        ],
        example: "El encargado describe el retraso y pide confirmar el corte antes de las 6, con un aviso si hay dificultades.",
        resourceIds: [
          "rec-comunicacion_asertiva-3"
        ],
        phrases: [
          "Ayer el corte llegó a las 7. Lo necesito antes de las 6.",
          "Si no alcanzas, ¿a qué hora puedes avisarme?"
        ],
        expectedResult: "Confirmación de lo entendido.",
        successIndicators: [
          "Hecho descrito sin ofensas",
          "Petición con acción y plazo",
          "Confirmación de lo entendido"
        ],
        reflectionPrompt: "¿Qué aclaraste al quitar las etiquetas?"
      },
      expectedResult: "Ambos turnos entienden el plazo y cómo avisar cuando no pueden cumplirlo.",
      indicators: [
        "Hecho descrito sin ofensas",
        "Petición con acción y plazo",
        "Confirmación de lo entendido"
      ],
      reflection: "¿Qué aclaraste al quitar las etiquetas?"
    },
    {
      title: "Comunicación verbal y no verbal",
      description: "Cambia instrucciones vagas por acciones y habla a una velocidad que permita responder en situaciones del trabajo diario.",
      objective: "Ajustar lenguaje, tono, postura y canal al tipo de mensaje.",
      durationMin: 40,
      video: [
        [
          "Clínica dental de Culiacán en plena jornada.",
          "Recepción interpreta una instrucción escrita sobre horarios como un reclamo público.",
          "Comunicación verbal y no verbal"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La coordinadora aclara por llamada el motivo, usa tono calmado y envía por escrito solo el acuerdo de horarios.",
          "El ritmo también comunica disposición a escuchar."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "El equipo conoce el nuevo procedimiento sin confundirlo con una llamada de atención. Para practicar: Elige un mensaje del turno que haya generado una duda.",
          "Verifica un mensaje del equipo"
        ]
      ],
      lessons: [
        [
          "Palabras concretas",
          "Cambia instrucciones vagas por acciones",
          [
            "“Atiende eso pronto” puede significar cosas distintas según el turno.",
            "Indica la tarea, quién la recibe y la hora en que se necesita."
          ],
          "Las palabras claras reducen trabajo de interpretación."
        ],
        [
          "Tono y ritmo",
          "Habla a una velocidad que permita responder",
          [
            "Haz una pausa después de una pregunta importante y deja que la persona termine.",
            "Si notas que estás elevando el volumen, baja el tono antes de repetir."
          ],
          "El ritmo también comunica disposición a escuchar."
        ],
        [
          "Gestos y postura",
          "Revisa si tu conducta acompaña el mensaje",
          [
            "Si invitas al diálogo mientras miras el teléfono, la atención parece dividida.",
            "Apártalo y pregunta directamente si no entiendes una reacción; un gesto admite varias lecturas."
          ],
          "Observa un gesto sin asumir automáticamente su significado."
        ],
        [
          "Elección de canal",
          "Ajusta el canal al impacto y a la urgencia",
          [
            "Una confirmación breve puede ir en el chat del turno. Un desacuerdo merece conversación privada.",
            "Después de hablar, resume los acuerdos que otras personas necesitan conocer."
          ],
          "El canal ayuda a cuidar a las personas y el seguimiento."
        ]
      ],
      concepts: [
        [
          "Palabras concretas",
          "“Atiende eso pronto” puede significar cosas distintas según el turno."
        ],
        [
          "Tono y ritmo",
          "Haz una pausa después de una pregunta importante y deja que la persona termine."
        ],
        [
          "Gestos y postura",
          "Si invitas al diálogo mientras miras el teléfono, la atención parece dividida."
        ]
      ],
      example: [
        "MiPyME ficticia: clínica dental de Culiacán.",
        "Recepción interpreta una instrucción escrita sobre horarios como un reclamo público.",
        "La coordinadora aclara por llamada el motivo, usa tono calmado y envía por escrito solo el acuerdo de horarios.",
        "El equipo conoce el nuevo procedimiento sin confundirlo con una llamada de atención."
      ],
      mistakes: [
        "Dar instrucciones distrayéndose con el teléfono.",
        "Interpretar gestos como prueba de desacuerdo.",
        "Corregir desde el chat general."
      ],
      practices: [
        "Las palabras claras reducen trabajo de interpretación.",
        "El ritmo también comunica disposición a escuchar.",
        "Observa un gesto sin asumir automáticamente su significado."
      ],
      recommendations: [
        "Elige un mensaje del turno que haya generado una duda.",
        "Ten a la mano el recurso «Checklist de comunicación efectiva» al preparar el ejercicio.",
        "El canal ayuda a cuidar a las personas y el seguimiento."
      ],
      resourceIds: [
        "rec-comunicacion_asertiva-4"
      ],
      task: {
        name: "Verifica un mensaje del equipo",
        objective: "Ajustar lenguaje, tono, postura y canal al tipo de mensaje.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Checklist de comunicación efectiva» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Elige un mensaje del turno que haya generado una duda.",
          "Acláralo por un canal apropiado y pide que la persona confirme el siguiente paso.",
          "Comunica el acuerdo a los puestos que necesitan conocerlo."
        ],
        example: "La coordinadora aclara por llamada el motivo, usa tono calmado y envía por escrito solo el acuerdo de horarios.",
        resourceIds: [
          "rec-comunicacion_asertiva-4"
        ],
        phrases: [
          "¿Qué paso va antes de confirmar el horario?",
          "¿Te sirve que deje escrito el acuerdo?"
        ],
        expectedResult: "Acuerdo compartido con quien corresponde.",
        successIndicators: [
          "Canal adecuado al mensaje",
          "Siguiente paso confirmado",
          "Acuerdo compartido con quien corresponde"
        ],
        reflectionPrompt: "¿Qué cambió al dar tiempo para contestar?"
      },
      expectedResult: "El equipo conoce el nuevo procedimiento sin confundirlo con una llamada de atención.",
      indicators: [
        "Canal adecuado al mensaje",
        "Siguiente paso confirmado",
        "Acuerdo compartido con quien corresponde"
      ],
      reflection: "¿Qué cambió al dar tiempo para contestar?"
    },
    {
      title: "Retroalimentación constructiva",
      description: "Prepara un ejemplo verificable y da espacio a la versión de la otra persona en situaciones del trabajo diario.",
      objective: "Conducir una conversación de retroalimentación y establecer acuerdos verificables.",
      durationMin: 35,
      video: [
        [
          "Pequeña fábrica de muebles en Durango en plena jornada.",
          "Una orden llega a embalaje sin marcar el acabado y debe regresar a revisión.",
          "Retroalimentación constructiva"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La líder explica el efecto, escucha la causa y acuerda verificar el campo antes de entregar las próximas cinco órdenes.",
          "Escuchar ayuda a distinguir un error de una barrera repetida."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "Se fija una revisión el jueves y se conoce qué apoyo puede pedir el turno. Para practicar: Elige una conducta observable y aparta un momento para hablar en privado.",
          "Da retroalimentación constructiva y cierra con acuerdos"
        ]
      ],
      lessons: [
        [
          "Hecho e impacto",
          "Prepara un ejemplo verificable",
          [
            "Usa un pedido concreto y describe qué fue necesario corregir.",
            "Explica el impacto sin exagerar: volvió a revisión y se movió el horario de entrega."
          ],
          "El ejemplo delimita lo que se necesita cambiar."
        ],
        [
          "Escuchar contexto",
          "Da espacio a la versión de la otra persona",
          [
            "Pregunta “¿Qué pasó en ese paso?” y escucha antes de explicar la solución.",
            "Si aparece una barrera del proceso, considera un ajuste además de la conducta individual."
          ],
          "Escuchar ayuda a distinguir un error de una barrera repetida."
        ],
        [
          "Petición y apoyo",
          "Acuerda la próxima conducta",
          [
            "Pide una conducta comprobable, como validar un campo antes de cerrar cada orden.",
            "Pregunta qué apoyo facilitaría cumplirla y confirma quién lo dará."
          ],
          "Una petición útil incluye una conducta y condiciones para cumplirla."
        ],
        [
          "Seguimiento",
          "Pauta cuándo revisar el acuerdo",
          [
            "Fija una fecha y qué se mirará en la revisión.",
            "Reconoce lo que mejoró y ajusta la acción si la evidencia muestra una dificultad distinta."
          ],
          "La retroalimentación se completa con la revisión."
        ]
      ],
      concepts: [
        [
          "Hecho e impacto",
          "Usa un pedido concreto y describe qué fue necesario corregir."
        ],
        [
          "Escuchar contexto",
          "Pregunta “¿Qué pasó en ese paso?” y escucha antes de explicar la solución."
        ],
        [
          "Petición y apoyo",
          "Pide una conducta comprobable, como validar un campo antes de cerrar cada orden."
        ]
      ],
      example: [
        "MiPyME ficticia: pequeña fábrica de muebles en Durango.",
        "Una orden llega a embalaje sin marcar el acabado y debe regresar a revisión.",
        "La líder explica el efecto, escucha la causa y acuerda verificar el campo antes de entregar las próximas cinco órdenes.",
        "Se fija una revisión el jueves y se conoce qué apoyo puede pedir el turno."
      ],
      mistakes: [
        "Corregir frente al equipo.",
        "Mezclar varios casos en un solo reclamo.",
        "Pedir que mejore sin especificar cómo."
      ],
      practices: [
        "El ejemplo delimita lo que se necesita cambiar.",
        "Escuchar ayuda a distinguir un error de una barrera repetida.",
        "Una petición útil incluye una conducta y condiciones para cumplirla."
      ],
      recommendations: [
        "Elige una conducta observable y aparta un momento para hablar en privado.",
        "Ten a la mano el recurso «Guía de retroalimentación» al preparar el ejercicio.",
        "La retroalimentación se completa con la revisión."
      ],
      resourceIds: [
        "rec-comunicacion_asertiva-1",
        "rec-comunicacion_asertiva-2"
      ],
      task: {
        name: "Da retroalimentación constructiva y cierra con acuerdos",
        isMain: true,
        objective: "Conducir una conversación de retroalimentación y establecer acuerdos verificables.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Guía de retroalimentación» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "30 minutos más una revisión breve",
        window: "semana",
        steps: [
          "Elige una conducta observable y aparta un momento para hablar en privado.",
          "Describe el hecho y su impacto, pregunta qué pasó y escucha qué apoyo se necesita.",
          "Acuerden una acción de mejora, responsable, apoyo y fecha para revisar su cumplimiento."
        ],
        example: "La líder explica el efecto, escucha la causa y acuerda verificar el campo antes de entregar las próximas cinco órdenes.",
        resourceIds: [
          "rec-comunicacion_asertiva-1",
          "rec-comunicacion_asertiva-2"
        ],
        phrases: [
          "La orden volvió a revisión porque faltaba el acabado. ¿Qué ocurrió en ese paso?",
          "¿Probamos validar ese campo en cinco órdenes y lo vemos el jueves?"
        ],
        expectedResult: "Acuerdo verificable en fecha definida.",
        successIndicators: [
          "Hecho y efecto expresados en privado",
          "Acción de mejora con apoyo",
          "Acuerdo verificable en fecha definida"
        ],
        reflectionPrompt: "¿Qué cambió en el acuerdo al escuchar el contexto?"
      },
      expectedResult: "Se fija una revisión el jueves y se conoce qué apoyo puede pedir el turno.",
      indicators: [
        "Hecho y efecto expresados en privado",
        "Acción de mejora con apoyo",
        "Acuerdo verificable en fecha definida"
      ],
      reflection: "¿Qué cambió en el acuerdo al escuchar el contexto?"
    },
    {
      title: "Conversaciones difíciles",
      description: "Aclara qué necesitas resolver y recupera el tema cuando sube el tono en situaciones del trabajo diario.",
      objective: "Preparar una conversación tensa, poner límites y cerrar con un siguiente paso.",
      durationMin: 30,
      video: [
        [
          "Despacho administrativo de Ciudad de México en plena jornada.",
          "Otra área pide entregas urgentes al final de cada jornada y retrasa el cierre interno.",
          "Conversaciones difíciles"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La coordinadora explica el efecto de los pedidos tardíos y acuerda un horario de corte con una vía para urgencias justificadas.",
          "Una pausa con regreso protege la conversación."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "Las dos áreas tienen un canal para excepciones y una fecha de revisión. Para practicar: Escribe el hecho, su impacto y el límite que puedes cumplir.",
          "Conduce una conversación para fijar un límite"
        ]
      ],
      lessons: [
        [
          "Preparación",
          "Aclara qué necesitas resolver",
          [
            "Escribe el hecho, el impacto y la petición que puedes sostener.",
            "Elige un lugar y tiempo que permitan conversar sin público ni interrupciones."
          ],
          "Lleva una petición concreta al encuentro."
        ],
        [
          "Manejo de tensión",
          "Recupera el tema cuando sube el tono",
          [
            "Reconoce la preocupación y vuelve al caso que se intenta resolver.",
            "Si hace falta una pausa, acuerda cuándo se retomará y conserva el punto en discusión."
          ],
          "Una pausa con regreso protege la conversación."
        ],
        [
          "Límites y alternativas",
          "Explica qué puedes ofrecer",
          [
            "Si hay dos urgencias y capacidad para una, muestra las opciones y pide decidir prioridad.",
            "Evita aceptar un plazo que no puedes cumplir para cerrar rápido el intercambio."
          ],
          "Un límite claro permite elegir entre opciones reales."
        ],
        [
          "Cierre y registro",
          "Resume la decisión y qué pasa si cambia algo",
          [
            "Confirma plazo, responsable y canal de aviso en caso de imprevisto.",
            "Si queda un asunto pendiente, fija quién lo resolverá y para cuándo."
          ],
          "Una conversación difícil puede cerrar con un paso acordado."
        ]
      ],
      concepts: [
        [
          "Preparación",
          "Escribe el hecho, el impacto y la petición que puedes sostener."
        ],
        [
          "Manejo de tensión",
          "Reconoce la preocupación y vuelve al caso que se intenta resolver."
        ],
        [
          "Límites y alternativas",
          "Si hay dos urgencias y capacidad para una, muestra las opciones y pide decidir prioridad."
        ]
      ],
      example: [
        "MiPyME ficticia: despacho administrativo de Ciudad de México.",
        "Otra área pide entregas urgentes al final de cada jornada y retrasa el cierre interno.",
        "La coordinadora explica el efecto de los pedidos tardíos y acuerda un horario de corte con una vía para urgencias justificadas.",
        "Las dos áreas tienen un canal para excepciones y una fecha de revisión."
      ],
      mistakes: [
        "Improvisar un límite en plena discusión.",
        "Aceptar más trabajo del que cabe en el turno.",
        "Dejar excepciones sin un canal definido."
      ],
      practices: [
        "Lleva una petición concreta al encuentro.",
        "Una pausa con regreso protege la conversación.",
        "Un límite claro permite elegir entre opciones reales."
      ],
      recommendations: [
        "Escribe el hecho, su impacto y el límite que puedes cumplir.",
        "Ten a la mano el recurso «Plantilla de conversación difícil» al preparar el ejercicio.",
        "Una conversación difícil puede cerrar con un paso acordado."
      ],
      resourceIds: [
        "rec-comunicacion_asertiva-2"
      ],
      task: {
        name: "Conduce una conversación para fijar un límite",
        objective: "Preparar una conversación tensa, poner límites y cerrar con un siguiente paso.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Plantilla de conversación difícil» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Escribe el hecho, su impacto y el límite que puedes cumplir.",
          "Habla en privado, escucha la versión de la otra persona y formula una alternativa.",
          "Acordad un canal para excepciones y una fecha de revisión."
        ],
        example: "La coordinadora explica el efecto de los pedidos tardíos y acuerda un horario de corte con una vía para urgencias justificadas.",
        resourceIds: [
          "rec-comunicacion_asertiva-2"
        ],
        phrases: [
          "Hoy puedo entregar una de las dos solicitudes. ¿Cuál priorizamos?",
          "Si surge una urgencia después de las 5, usemos el canal acordado."
        ],
        expectedResult: "Revisión acordada.",
        successIndicators: [
          "Límite expresado con claridad",
          "Alternativa o excepción definida",
          "Revisión acordada"
        ],
        reflectionPrompt: "¿Qué límite pudiste sostener y cómo lo explicaste?"
      },
      expectedResult: "Las dos áreas tienen un canal para excepciones y una fecha de revisión.",
      indicators: [
        "Límite expresado con claridad",
        "Alternativa o excepción definida",
        "Revisión acordada"
      ],
      reflection: "¿Qué límite pudiste sostener y cómo lo explicaste?"
    }
  ],
  resources: [
    {
      id: "rec-comunicacion_asertiva-1",
      title: "Guía de retroalimentación",
      type: "guia",
      description: "Material de trabajo para retroalimentación constructiva.",
      sections: [
        {
          heading: "Preparación",
          paragraphs: [
            "Elige una conducta de trabajo verificable y un espacio privado."
          ]
        },
        {
          heading: "Conversación",
          paragraphs: [
            "Describe el hecho y su impacto, pregunta por el contexto y escucha."
          ]
        },
        {
          heading: "Cierre",
          paragraphs: [
            "Pide una acción específica y acuerda fecha de revisión."
          ]
        }
      ]
    },
    {
      id: "rec-comunicacion_asertiva-2",
      title: "Plantilla de conversación difícil",
      type: "plantilla",
      description: "Material de trabajo para conversaciones difíciles.",
      sections: [
        {
          heading: "Antes de hablar",
          items: [
            "Hecho observable / Motivo de la conversación / Petición concreta.",
            "Al cerrar",
            "Acuerdo / Apoyo / Responsable / Fecha."
          ]
        }
      ]
    },
    {
      id: "rec-comunicacion_asertiva-3",
      title: "Ejemplos de frases asertivas",
      type: "conversacion",
      description: "Material de trabajo para fundamentos de la comunicación asertiva.",
      sections: [
        {
          heading: "Pedir",
          paragraphs: [
            "Necesito la orden validada antes de las 12. ¿Puedes confirmarla?"
          ]
        },
        {
          heading: "Poner un límite",
          paragraphs: [
            "Hoy alcanzo a terminar uno de los dos pedidos. ¿Cuál priorizamos?"
          ]
        },
        {
          heading: "Verificar",
          paragraphs: [
            "¿Cómo quedó el acuerdo en tus palabras?"
          ]
        }
      ]
    },
    {
      id: "rec-comunicacion_asertiva-4",
      title: "Checklist de comunicación efectiva",
      type: "checklist",
      description: "Material de trabajo para comunicación verbal y no verbal.",
      sections: [
        {
          heading: "Después del mensaje",
          checklist: [
            "Dije qué y para cuándo.",
            "Elegí un canal adecuado.",
            "Confirmé lo que se entendió.",
            "Dejé por escrito el acuerdo cuando hacía falta."
          ]
        }
      ]
    }
  ]
});
