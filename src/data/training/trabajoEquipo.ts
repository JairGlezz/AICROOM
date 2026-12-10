import { buildCourse } from './builder';

export const trabajoEquipo = buildCourse({
  id: "trabajo_equipo",
  objective: "Organizar el trabajo del equipo para que todas las personas contribuyan y los acuerdos se traduzcan en resultados.",
  video: [
    [
      "Escena en una servicio de limpieza de Guadalajara.",
      "El equipo llega a algunos servicios sin insumos porque los cambios de ruta se confirman tarde. En la capacitación trabajarás con situaciones como esta.",
      "Organizar el trabajo del equipo para que todas las personas contribuyan y los acuerdos se traduzcan en resultados."
    ],
    [
      "Mapa de la capacitación.",
      "Recorrerás fundamentos del trabajo colaborativo, integración y participación, gestión de conflictos y coordinación, productividad colectiva. Cada módulo termina con una acción para tu área.",
      "Cuatro módulos y cuatro retos prácticos"
    ],
    [
      "El equipo prepara una actividad en su lugar de trabajo.",
      "La coordinadora pide propuestas por escrito, las escucha en ronda y somete dos opciones a criterios comunes. El reto principal te invita a practicar con un caso de tu equipo.",
      "Dirige una reunión colaborativa"
    ]
  ],
  modules: [
    {
      title: "Fundamentos del trabajo colaborativo",
      description: "Pon el resultado del cliente en el centro y nombra a quien ejecuta y a quien confirma en situaciones del trabajo diario.",
      objective: "Definir una meta compartida y aclarar responsabilidades.",
      durationMin: 30,
      video: [
        [
          "Ferretería de Oaxaca en plena jornada.",
          "Mostrador promete fechas sin saber cuándo almacén puede surtir.",
          "Fundamentos del trabajo colaborativo"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "Los dos turnos fijan una hora de corte y usan una matriz para aclarar quién confirma existencias.",
          "Cada entrega necesita un responsable identificable."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "El cliente recibe una fecha que el equipo puede sostener. Para practicar: Dibuja una entrega que involucre a dos puestos.",
          "Dibuja una entrega entre puestos"
        ]
      ],
      lessons: [
        [
          "Meta compartida",
          "Pon el resultado del cliente en el centro",
          [
            "Formula una meta que ambos puestos puedan influir, como confirmar disponibilidad antes de cobrar.",
            "Precisad el plazo y qué cuenta como confirmación para comprobar el cumplimiento."
          ],
          "Una meta compartida guía decisiones entre puestos."
        ],
        [
          "Responsables",
          "Nombra a quien ejecuta y a quien confirma",
          [
            "Una tarea sin dueño en un turno termina en el turno siguiente sin aviso.",
            "Usa la matriz para aclarar responsables, consultas y avisos."
          ],
          "Cada entrega necesita un responsable identificable."
        ],
        [
          "Dependencias",
          "Identifica qué información pasa de mano en mano",
          [
            "Dibuja los pasos desde que se solicita hasta que se entrega el producto.",
            "Marca en qué punto un puesto se queda esperando datos de otro."
          ],
          "Las esperas revelan dependencias que vale la pena acordar."
        ],
        [
          "Reglas comunes",
          "Define cómo cerrar cada entrega",
          [
            "Acordad un canal, una hora y el dato mínimo necesario para seguir.",
            "Si falta un dato, avisa en el canal acordado antes de que venza el plazo."
          ],
          "Un cierre visible reduce las suposiciones."
        ]
      ],
      concepts: [
        [
          "Meta compartida",
          "Formula una meta que ambos puestos puedan influir, como confirmar disponibilidad antes de cobrar."
        ],
        [
          "Responsables",
          "Una tarea sin dueño en un turno termina en el turno siguiente sin aviso."
        ],
        [
          "Dependencias",
          "Dibuja los pasos desde que se solicita hasta que se entrega el producto."
        ]
      ],
      example: [
        "MiPyME ficticia: ferretería de Oaxaca.",
        "Mostrador promete fechas sin saber cuándo almacén puede surtir.",
        "Los dos turnos fijan una hora de corte y usan una matriz para aclarar quién confirma existencias.",
        "El cliente recibe una fecha que el equipo puede sostener."
      ],
      mistakes: [
        "Definir metas que compiten.",
        "Dejar dos responsables sin una decisión final.",
        "Olvidar el aviso de faltantes."
      ],
      practices: [
        "Una meta compartida guía decisiones entre puestos.",
        "Cada entrega necesita un responsable identificable.",
        "Las esperas revelan dependencias que vale la pena acordar."
      ],
      recommendations: [
        "Dibuja una entrega que involucre a dos puestos.",
        "Ten a la mano el recurso «Matriz de responsabilidades» al preparar el ejercicio.",
        "Un cierre visible reduce las suposiciones."
      ],
      resourceIds: [
        "rec-trabajo_equipo-2"
      ],
      task: {
        name: "Dibuja una entrega entre puestos",
        objective: "Definir una meta compartida y aclarar responsabilidades.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Matriz de responsabilidades» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Dibuja una entrega que involucre a dos puestos.",
          "Define con ambos el resultado y quién aporta cada dato.",
          "Prueba la matriz en la próxima entrega y confirma quién la cierra."
        ],
        example: "Los dos turnos fijan una hora de corte y usan una matriz para aclarar quién confirma existencias.",
        resourceIds: [
          "rec-trabajo_equipo-2"
        ],
        phrases: [
          "¿Quién confirma existencias antes de cobrar?",
          "¿Qué información necesita el siguiente turno?"
        ],
        expectedResult: "Canal para avisar un faltante.",
        successIndicators: [
          "Meta compartida escrita",
          "Responsable por entrega",
          "Canal para avisar un faltante"
        ],
        reflectionPrompt: "¿Qué responsabilidad estaba menos clara?"
      },
      expectedResult: "El cliente recibe una fecha que el equipo puede sostener.",
      indicators: [
        "Meta compartida escrita",
        "Responsable por entrega",
        "Canal para avisar un faltante"
      ],
      reflection: "¿Qué responsabilidad estaba menos clara?"
    },
    {
      title: "Integración y participación",
      description: "Da tiempo para pensar antes de la ronda y mantén la reunión en una sola pregunta en situaciones del trabajo diario.",
      objective: "Dirigir una reunión donde cada persona propone una solución a un problema real.",
      durationMin: 40,
      video: [
        [
          "Servicio de limpieza de Guadalajara en plena jornada.",
          "El equipo llega a algunos servicios sin insumos porque los cambios de ruta se confirman tarde.",
          "Integración y participación"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "La coordinadora pide propuestas por escrito, las escucha en ronda y somete dos opciones a criterios comunes.",
          "Una pregunta concreta protege el tiempo del grupo."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "El grupo elige probar una revisión de insumos antes de salir y define quién la hará cada mañana. Para practicar: Trae un problema real y presenta un ejemplo con datos del turno.",
          "Dirige una reunión colaborativa"
        ]
      ],
      lessons: [
        [
          "Entrada de todas las voces",
          "Da tiempo para pensar antes de la ronda",
          [
            "Presenta un problema real y deja dos minutos para que cada persona escriba una propuesta.",
            "Invita a cada quien a aportar por turno, con la posibilidad de leer una idea escrita."
          ],
          "Dar varias formas de participar amplía las propuestas."
        ],
        [
          "Facilitación",
          "Mantén la reunión en una sola pregunta",
          [
            "Formula una pregunta específica: “¿Cómo salimos con todos los insumos de cada ruta?”.",
            "Si surge otra preocupación, regístrala para otra sesión y vuelve al objetivo."
          ],
          "Una pregunta concreta protege el tiempo del grupo."
        ],
        [
          "Selección de ideas",
          "Compara con criterios acordados",
          [
            "Antes de elegir, acuerden qué importa: tiempo, costo, seguridad o impacto en el cliente.",
            "Pide que relacionen cada preferencia con un criterio para evitar decidir por jerarquía."
          ],
          "El criterio común vuelve entendible la decisión."
        ],
        [
          "Acuerdos visibles",
          "Cierra con el siguiente paso",
          [
            "Lee en voz alta qué se probará, quién se hace cargo y cuándo se revisa.",
            "Pide a alguien distinto de la persona que facilita que confirme el acuerdo en sus palabras."
          ],
          "Todos deben poder explicar qué pasa al salir de la reunión."
        ]
      ],
      concepts: [
        [
          "Entrada de todas las voces",
          "Presenta un problema real y deja dos minutos para que cada persona escriba una propuesta."
        ],
        [
          "Facilitación",
          "Formula una pregunta específica: “¿Cómo salimos con todos los insumos de cada ruta?”."
        ],
        [
          "Selección de ideas",
          "Antes de elegir, acuerden qué importa: tiempo, costo, seguridad o impacto en el cliente."
        ]
      ],
      example: [
        "MiPyME ficticia: servicio de limpieza de Guadalajara.",
        "El equipo llega a algunos servicios sin insumos porque los cambios de ruta se confirman tarde.",
        "La coordinadora pide propuestas por escrito, las escucha en ronda y somete dos opciones a criterios comunes.",
        "El grupo elige probar una revisión de insumos antes de salir y define quién la hará cada mañana."
      ],
      mistakes: [
        "Evaluar antes de escuchar todas las ideas.",
        "Elegir por jerarquía.",
        "Cerrar sin responsable."
      ],
      practices: [
        "Dar varias formas de participar amplía las propuestas.",
        "Una pregunta concreta protege el tiempo del grupo.",
        "El criterio común vuelve entendible la decisión."
      ],
      recommendations: [
        "Trae un problema real y presenta un ejemplo con datos del turno.",
        "Ten a la mano el recurso «Agenda de reunión productiva» al preparar el ejercicio.",
        "Todos deben poder explicar qué pasa al salir de la reunión."
      ],
      resourceIds: [
        "rec-trabajo_equipo-1",
        "rec-trabajo_equipo-2"
      ],
      task: {
        name: "Dirige una reunión colaborativa",
        isMain: true,
        objective: "Dirigir una reunión donde cada persona propone una solución a un problema real.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Agenda de reunión productiva» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "30 minutos más una revisión breve",
        window: "semana",
        steps: [
          "Trae un problema real y presenta un ejemplo con datos del turno.",
          "Da tiempo para escribir ideas y registra una propuesta de cada integrante en una ronda.",
          "Elegid una solución con criterios comunes y acordad responsable, fecha y comprobación."
        ],
        example: "La coordinadora pide propuestas por escrito, las escucha en ronda y somete dos opciones a criterios comunes.",
        resourceIds: [
          "rec-trabajo_equipo-1",
          "rec-trabajo_equipo-2"
        ],
        phrases: [
          "¿Qué propones para resolver esto en tu turno?",
          "¿Qué idea podemos probar esta semana?"
        ],
        expectedResult: "Responsable, fecha y señal de éxito.",
        successIndicators: [
          "Una propuesta de cada integrante",
          "Solución elegida con criterio acordado",
          "Responsable, fecha y señal de éxito"
        ],
        reflectionPrompt: "¿Qué idea surgió al dar tiempo a todas las personas?"
      },
      expectedResult: "El grupo elige probar una revisión de insumos antes de salir y define quién la hará cada mañana.",
      indicators: [
        "Una propuesta de cada integrante",
        "Solución elegida con criterio acordado",
        "Responsable, fecha y señal de éxito"
      ],
      reflection: "¿Qué idea surgió al dar tiempo a todas las personas?"
    },
    {
      title: "Gestión de conflictos y coordinación",
      description: "Separa la diferencia de las personas y define qué significa listo en situaciones del trabajo diario.",
      objective: "Resolver desacuerdos de trabajo y aclarar entregas entre áreas.",
      durationMin: 35,
      video: [
        [
          "Imprenta de Aguascalientes en plena jornada.",
          "Diseño entrega archivos sin validar tamaños y producción devuelve los trabajos con prisa.",
          "Gestión de conflictos y coordinación"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "Ambas áreas revisan un pedido reciente y acuerdan un requisito de entrada por escrito.",
          "La definición de listo se acuerda entre los dos roles."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "Se puede detectar un archivo incompleto antes de reservar tiempo en máquina. Para practicar: Reconstruye una entrega devuelta con las dos áreas.",
          "Ajusta un traspaso entre áreas"
        ]
      ],
      lessons: [
        [
          "Desacuerdos sobre el trabajo",
          "Separa la diferencia de las personas",
          [
            "Identifica en qué paso y sobre qué dato discrepan dos roles.",
            "Revisa un caso real juntos para evitar discutir a partir de rumores."
          ],
          "Un caso verificable ayuda a elegir el cambio."
        ],
        [
          "Negociación de entregas",
          "Define qué significa listo",
          [
            "Quien recibe explica qué datos necesita para continuar sin pedir aclaraciones.",
            "Quien entrega propone una confirmación que le tome poco tiempo."
          ],
          "La definición de listo se acuerda entre los dos roles."
        ],
        [
          "Ruta de escalamiento",
          "Avisa antes de que el problema crezca",
          [
            "Definan cuándo una demora requiere apoyo y quién puede tomar una decisión.",
            "Pongan el aviso en el canal que las personas de ambos turnos consultan."
          ],
          "Escalar a tiempo permite actuar antes del vencimiento."
        ],
        [
          "Prueba del acuerdo",
          "Observa un traspaso completo",
          [
            "Acompaña la primera entrega con la regla y anota qué instrucción fue dudosa.",
            "Corrijan la regla entre áreas y revisen de nuevo en el siguiente turno."
          ],
          "Las reglas se validan al usarlas."
        ]
      ],
      concepts: [
        [
          "Desacuerdos sobre el trabajo",
          "Identifica en qué paso y sobre qué dato discrepan dos roles."
        ],
        [
          "Negociación de entregas",
          "Quien recibe explica qué datos necesita para continuar sin pedir aclaraciones."
        ],
        [
          "Ruta de escalamiento",
          "Definan cuándo una demora requiere apoyo y quién puede tomar una decisión."
        ]
      ],
      example: [
        "MiPyME ficticia: imprenta de Aguascalientes.",
        "Diseño entrega archivos sin validar tamaños y producción devuelve los trabajos con prisa.",
        "Ambas áreas revisan un pedido reciente y acuerdan un requisito de entrada por escrito.",
        "Se puede detectar un archivo incompleto antes de reservar tiempo en máquina."
      ],
      mistakes: [
        "Pedir más cuidado sin definir la entrega.",
        "Escalar después del vencimiento.",
        "Usar reglas distintas por turno."
      ],
      practices: [
        "Un caso verificable ayuda a elegir el cambio.",
        "La definición de listo se acuerda entre los dos roles.",
        "Escalar a tiempo permite actuar antes del vencimiento."
      ],
      recommendations: [
        "Reconstruye una entrega devuelta con las dos áreas.",
        "Ten a la mano el recurso «Plantilla de acuerdos de equipo» al preparar el ejercicio.",
        "Las reglas se validan al usarlas."
      ],
      resourceIds: [
        "rec-trabajo_equipo-3"
      ],
      task: {
        name: "Ajusta un traspaso entre áreas",
        objective: "Resolver desacuerdos de trabajo y aclarar entregas entre áreas.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Plantilla de acuerdos de equipo» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Reconstruye una entrega devuelta con las dos áreas.",
          "Escriban qué datos son indispensables y a quién avisar si falta alguno.",
          "Prueben el acuerdo con la siguiente entrega y aclaren cualquier duda."
        ],
        example: "Ambas áreas revisan un pedido reciente y acuerdan un requisito de entrada por escrito.",
        resourceIds: [
          "rec-trabajo_equipo-3"
        ],
        phrases: [
          "¿Qué necesitas para aceptar el pedido a la primera?",
          "Si falta el tamaño, avísame antes de reservar la máquina."
        ],
        expectedResult: "Una entrega validada entre áreas.",
        successIndicators: [
          "Requisito de entrega escrito",
          "Plazo de aviso acordado",
          "Una entrega validada entre áreas"
        ],
        reflectionPrompt: "¿Qué requisito evitó más devoluciones?"
      },
      expectedResult: "Se puede detectar un archivo incompleto antes de reservar tiempo en máquina.",
      indicators: [
        "Requisito de entrega escrito",
        "Plazo de aviso acordado",
        "Una entrega validada entre áreas"
      ],
      reflection: "¿Qué requisito evitó más devoluciones?"
    },
    {
      title: "Productividad colectiva",
      description: "Mira dónde se acumula el trabajo y limita lo que se abre a la vez en situaciones del trabajo diario.",
      objective: "Revisar cuellos de botella y acordar una mejora del flujo de trabajo.",
      durationMin: 30,
      video: [
        [
          "Oficina administrativa de Saltillo en plena jornada.",
          "Cinco personas preparan facturas, pero solo una puede corregir datos faltantes.",
          "Productividad colectiva"
        ],
        [
          "El equipo pone en práctica un ajuste.",
          "El equipo identifica las devoluciones por dato y acuerda validar el campo más frecuente al recibir la orden.",
          "Cerrar trabajo libera capacidad para lo siguiente."
        ],
        [
          "La persona a cargo confirma el siguiente paso.",
          "La revisión semanal muestra si pasan más órdenes completas al primer intento. Para practicar: Cuenta las solicitudes que esperan y las que pasan completas.",
          "Mide una mejora de flujo"
        ]
      ],
      lessons: [
        [
          "Cuellos de botella",
          "Mira dónde se acumula el trabajo",
          [
            "Cuenta cuántas solicitudes esperan delante de cada paso a la misma hora.",
            "Pregunta qué condición impide seguir y distingue falta de datos de falta de capacidad."
          ],
          "El punto de acumulación orienta la primera mejora."
        ],
        [
          "Trabajo en curso",
          "Limita lo que se abre a la vez",
          [
            "Si cada persona abre varias órdenes y espera confirmaciones, es difícil saber qué urge.",
            "Acordad terminar primero dos órdenes listas antes de iniciar más."
          ],
          "Cerrar trabajo libera capacidad para lo siguiente."
        ],
        [
          "Indicadores compartidos",
          "Mide una salida que el equipo controle",
          [
            "Usa un indicador sencillo, como órdenes completas a la primera de cada diez.",
            "Mide antes y durante la prueba con el mismo criterio."
          ],
          "Un indicador de equipo ayuda a decidir juntos."
        ],
        [
          "Revisión semanal",
          "Ajusta con evidencia del turno",
          [
            "Dediquen diez minutos a ver qué cambió y qué esfuerzo extra implicó.",
            "Decidan mantener, modificar o retirar la regla y anoten el motivo."
          ],
          "El equipo aprende al revisar el resultado de su propio acuerdo."
        ]
      ],
      concepts: [
        [
          "Cuellos de botella",
          "Cuenta cuántas solicitudes esperan delante de cada paso a la misma hora."
        ],
        [
          "Trabajo en curso",
          "Si cada persona abre varias órdenes y espera confirmaciones, es difícil saber qué urge."
        ],
        [
          "Indicadores compartidos",
          "Usa un indicador sencillo, como órdenes completas a la primera de cada diez."
        ]
      ],
      example: [
        "MiPyME ficticia: oficina administrativa de Saltillo.",
        "Cinco personas preparan facturas, pero solo una puede corregir datos faltantes.",
        "El equipo identifica las devoluciones por dato y acuerda validar el campo más frecuente al recibir la orden.",
        "La revisión semanal muestra si pasan más órdenes completas al primer intento."
      ],
      mistakes: [
        "Abrir más órdenes cuando se atasca el cierre.",
        "Cambiar el indicador durante la prueba.",
        "Mover el atasco a otro puesto."
      ],
      practices: [
        "El punto de acumulación orienta la primera mejora.",
        "Cerrar trabajo libera capacidad para lo siguiente.",
        "Un indicador de equipo ayuda a decidir juntos."
      ],
      recommendations: [
        "Cuenta las solicitudes que esperan y las que pasan completas.",
        "Ten a la mano el recurso «Guía de dinámicas colaborativas» al preparar el ejercicio.",
        "El equipo aprende al revisar el resultado de su propio acuerdo."
      ],
      resourceIds: [
        "rec-trabajo_equipo-4"
      ],
      task: {
        name: "Mide una mejora de flujo",
        objective: "Revisar cuellos de botella y acordar una mejora del flujo de trabajo.",
        description: "Aplica el ejercicio a una situación real de tu área. Usa el recurso «Guía de dinámicas colaborativas» para preparar la actividad y registra únicamente acuerdos de trabajo.",
        estimatedTime: "20 a 30 minutos",
        window: "semana",
        steps: [
          "Cuenta las solicitudes que esperan y las que pasan completas.",
          "Prueba un cambio acotado en el punto de acumulación.",
          "Repite la medición y decide con el equipo si mantener el cambio."
        ],
        example: "El equipo identifica las devoluciones por dato y acuerda validar el campo más frecuente al recibir la orden.",
        resourceIds: [
          "rec-trabajo_equipo-4"
        ],
        phrases: [
          "¿Dónde se acumula más trabajo?",
          "¿Cuántas órdenes pasan completas a la primera?"
        ],
        expectedResult: "Decisión de mantener, ajustar o retirar.",
        successIndicators: [
          "Indicador inicial y final comparable",
          "Cambio probado en un punto del flujo",
          "Decisión de mantener, ajustar o retirar"
        ],
        reflectionPrompt: "¿El cambio alivió el atasco o lo movió a otro puesto?"
      },
      expectedResult: "La revisión semanal muestra si pasan más órdenes completas al primer intento.",
      indicators: [
        "Indicador inicial y final comparable",
        "Cambio probado en un punto del flujo",
        "Decisión de mantener, ajustar o retirar"
      ],
      reflection: "¿El cambio alivió el atasco o lo movió a otro puesto?"
    }
  ],
  resources: [
    {
      id: "rec-trabajo_equipo-1",
      title: "Agenda de reunión productiva",
      type: "plantilla",
      description: "Material de trabajo para integración y participación.",
      sections: [
        {
          heading: "Agenda de 30 minutos",
          items: [
            "5 min: presentar hechos.",
            "5 min: ideas en silencio.",
            "10 min: ronda y selección.",
            "10 min: acciones, responsables y fecha."
          ]
        }
      ]
    },
    {
      id: "rec-trabajo_equipo-2",
      title: "Matriz de responsabilidades",
      type: "matriz",
      description: "Material de trabajo para fundamentos del trabajo colaborativo.",
      sections: [
        {
          heading: "Para cada actividad",
          table: {
            columns: [
              "Responsable de ejecutarla",
              "Persona que confirma",
              "Personas consultadas",
              "Personas informadas"
            ],
            rows: [
              [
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
      id: "rec-trabajo_equipo-3",
      title: "Plantilla de acuerdos de equipo",
      type: "plantilla",
      description: "Material de trabajo para gestión de conflictos y coordinación.",
      sections: [
        {
          heading: "Para completar",
          paragraphs: [
            "Acción / Responsable / Fecha / Señal de cumplimiento / Próxima revisión."
          ]
        }
      ]
    },
    {
      id: "rec-trabajo_equipo-4",
      title: "Guía de dinámicas colaborativas",
      type: "guia",
      description: "Material de trabajo para productividad colectiva.",
      sections: [
        {
          heading: "Elige según el objetivo",
          items: [
            "Ronda por turno para escuchar a todos.",
            "Ideas por escrito para trabajar sin interrupciones.",
            "Mapa de entregas para hallar dependencias."
          ]
        }
      ]
    }
  ]
});
