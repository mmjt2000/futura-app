import type { Lesson } from '../../types';

export const mateL10: Lesson = {
  id: 'mate-l10',
  subjectId: 'matematicas',
  order: 10,
  title: 'Semejanza de triángulos',
  objective: 'Identificar triángulos semejantes y aplicar los criterios de semejanza para calcular lados desconocidos.',
  explanation: [
    'Dos triángulos son semejantes si tienen la misma forma pero diferente tamaño. Sus ángulos correspondientes son iguales y sus lados correspondientes son proporcionales.',
    'Criterios de semejanza:',
    '• AA (Ángulo-Ángulo): Si dos ángulos de un triángulo son iguales a dos ángulos de otro, los triángulos son semejantes.',
    '• LAL (Lado-Ángulo-Lado): Si dos lados son proporcionales y el ángulo entre ellos es igual, los triángulos son semejantes.',
    '• LLL (Lado-Lado-Lado): Si los tres lados son proporcionales, los triángulos son semejantes.',
    'La razón de semejanza (k) es el cociente entre los lados correspondientes. Si k > 1, el segundo triángulo es más grande; si k < 1, es más pequeño.',
    'Aplicación: si conocemos la razón de semejanza, podemos calcular lados desconocidos usando proporciones.',
    'Ejemplo: si dos triángulos son semejantes con razón k = 2, y un lado del primero mide 3 cm, el lado correspondiente del segundo mide 6 cm.',
  ],
  keyConcepts: [
    { term: 'Semejanza', definition: 'Triángulos con la misma forma pero diferente tamaño.' },
    { term: 'Razón de semejanza (k)', definition: 'Cociente entre lados correspondientes.' },
    { term: 'Criterio AA', definition: 'Dos ángulos iguales → triángulos semejantes.' },
    { term: 'Criterio LAL', definition: 'Dos lados proporcionales y ángulo igual → semejantes.' },
    { term: 'Criterio LLL', definition: 'Tres lados proporcionales → semejantes.' },
  ],
  workedExample: {
    statement: 'Dos triángulos son semejantes. El primer triángulo tiene lados de 3 cm y 5 cm. El segundo tiene un lado correspondiente de 9 cm. ¿Cuánto mide el otro lado del segundo triángulo?',
    steps: [
      'Identificamos la razón de semejanza: k = 9 / 3 = 3.',
      'El lado desconocido del segundo triángulo es 5 × k = 5 × 3 = 15 cm.',
      'Verificación: 3/9 = 5/15 = 1/3. Las proporciones son iguales.',
    ],
    result: 'El otro lado mide 15 cm.',
  },
  summary: [
    'Triángulos semejantes: misma forma, diferente tamaño.',
    'Ángulos iguales, lados proporcionales.',
    'Criterios: AA, LAL, LLL.',
    'Razón de semejanza: k = lado2 / lado1.',
    'Se usa para calcular lados desconocidos.',
  ],
  questionIds: ['mate-l10-q1', 'mate-l10-q2', 'mate-l10-q3', 'mate-l10-q4', 'mate-l10-q5'],
  reviewTips: [
    'Identifica ángulos iguales y lados proporcionales.',
    'Practica con triángulos rectángulos semejantes.',
  ],
};