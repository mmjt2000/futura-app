import type { Lesson } from '../../types';

export const espL10: Lesson = {
  id: 'esp-l10',
  subjectId: 'espanol',
  order: 10,
  title: 'Figuras retóricas: metáfora, hipérbole y más',
  objective: 'Identificar y comprender las principales figuras retóricas (metáfora, símil, hipérbole, personificación, anáfora, sinestesia, ironía).',
  explanation: [
    'Las figuras retóricas son recursos del lenguaje que se usan para embellecer el mensaje, darle énfasis o crear efectos especiales.',
    'Principales figuras retóricas:',
    '• Metáfora: Identifica un elemento con otro sin usar "como". Ej: "Sus ojos son dos luceros".',
    '• Símil o comparación: Compara dos elementos usando "como" o "cual". Ej: "Tus ojos son como dos estrellas".',
    '• Hipérbole: Exageración. Ej: "Te lo he dicho un millón de veces".',
    '• Personificación: Atribuye cualidades humanas a seres inanimados. Ej: "El viento susurraba entre los árboles".',
    '• Anáfora: Repetición de una palabra al inicio de frases. Ej: "Claro, muy claro, demasiado claro".',
    '• Sinestesia: Mezcla sensaciones de distintos sentidos. Ej: "El ruido blanco de la nieve".',
    '• Ironía: Decir lo contrario de lo que se piensa. Ej: "¡Qué buen día para pasear!" (durante una tormenta).',
  ],
  keyConcepts: [
    { term: 'Metáfora', definition: 'Identificación de un elemento con otro sin usar "como".' },
    { term: 'Símil', definition: 'Comparación usando "como" o "cual".' },
    { term: 'Hipérbole', definition: 'Exageración para enfatizar.' },
    { term: 'Personificación', definition: 'Atribuir cualidades humanas a seres inanimados.' },
    { term: 'Anáfora', definition: 'Repetición de una palabra al inicio de frases.' },
    { term: 'Sinestesia', definition: 'Mezcla de sensaciones de distintos sentidos.' },
    { term: 'Ironía', definition: 'Decir lo contrario de lo que se piensa.' },
  ],
  workedExample: {
    statement: '¿Qué figura retórica se usa en "Sus ojos eran dos luceros"?',
    steps: [
      'Se identifica directamente los ojos con luceros.',
      'No se usa "como" ni "cual".',
      'Es una metáfora.',
    ],
    result: 'Metáfora.',
  },
  summary: [
    'Metáfora: identifica sin comparar.',
    'Símil: compara con "como".',
    'Hipérbole: exagera.',
    'Personificación: atribuye cualidades humanas.',
    'Anáfora: repite al inicio.',
    'Sinestesia: mezcla sentidos.',
    'Ironía: dice lo contrario.',
  ],
  questionIds: ['esp-l10-q1', 'esp-l10-q2', 'esp-l10-q3', 'esp-l10-q4', 'esp-l10-q5', 'esp-l10-q6', 'esp-l10-q7', 'esp-l10-q8'],
  reviewTips: [
    'Identifica figuras retóricas en canciones y poemas.',
    'Distingue metáfora de símil (el símil usa "como").',
  ],
};