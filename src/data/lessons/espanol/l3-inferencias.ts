import type { Lesson } from '../../types';

export const espL3: Lesson = {
  id: 'esp-l3',
  subjectId: 'espanol',
  order: 3,
  title: 'Comprensión lectora avanzada: inferencias y propósito',
  objective: 'Identificar el propósito del autor y realizar inferencias a partir de información implícita en el texto.',
  explanation: [
    'La inferencia es una conclusión que sacamos a partir de la información del texto, aunque no esté escrita explícitamente. Es "leer entre líneas".',
    'Para inferir, usamos las pistas del texto y nuestro conocimiento previo. Por ejemplo, si un personaje se pone un abrigo y tiembla, inferimos que hace frío.',
    'El propósito del autor es la intención con la que escribió el texto: informar, persuadir, entretener, advertir, etc.',
    'Preguntas típicas: "¿Qué se puede inferir de...?" o "¿Cuál es el propósito del autor?"',
  ],
  keyConcepts: [
    { term: 'Inferencia', definition: 'Conclusión que se obtiene a partir de la información implícita del texto.' },
    { term: 'Propósito del autor', definition: 'La intención o motivo por el que se escribió el texto.' },
    { term: 'Información implícita', definition: 'Aquello que no se dice directamente, pero se puede deducir.' },
  ],
  workedExample: {
    statement: 'Texto: "María llegó a casa empapada, con el paraguas roto y temblando de frío." ¿Qué se puede inferir?',
    steps: [
      'Pistas: empapada, paraguas roto, temblando.',
      'Conclusión: está lloviendo muy fuerte y hace frío.',
      'No se dice directamente, pero se deduce de las pistas.',
    ],
    result: 'Se puede inferir que está lloviendo y hace frío.',
  },
  summary: [
    'Inferir = deducir lo no dicho a partir de pistas.',
    'El propósito del autor puede ser informar, persuadir, entretener o advertir.',
    'Lee con atención los detalles y el contexto.',
  ],
  questionIds: ['esp-l3-q1', 'esp-l3-q2', 'esp-l3-q3', 'esp-l3-q4', 'esp-l3-q5'],
  reviewTips: [
    'Subraya las pistas clave en el texto.',
    'Pregúntate: ¿qué me está queriendo decir el autor?',
  ],
};