import type { Lesson } from '../../types';

export const quiL7: Lesson = {
  id: 'qui-l7',
  subjectId: 'quimica',
  order: 7,
  title: 'Conservación de la masa y métodos de separación',
  objective: 'Comprender la ley de conservación de la masa y los principales métodos de separación de mezclas.',
  explanation: [
    'Ley de conservación de la masa (Lavoisier): En una reacción química, la masa de los reactivos es igual a la masa de los productos. La materia no se crea ni se destruye, solo se transforma.',
    'Por eso, las ecuaciones químicas deben estar balanceadas: el número de átomos de cada elemento debe ser el mismo en reactivos y productos.',
    'Métodos de separación de mezclas:',
    '• Filtración: Separa un sólido de un líquido usando un filtro (ej. arena y agua).',
    '• Decantación: Separa líquidos de diferente densidad o un sólido insoluble de un líquido, dejando reposar (ej. agua y aceite).',
    '• Destilación: Separa líquidos con diferentes puntos de ebullición (ej. agua y alcohol).',
    '• Evaporación: Separa un sólido disuelto en un líquido (ej. sal y agua).',
    '• Imantación: Separa materiales magnéticos de no magnéticos (ej. limaduras de hierro y arena).',
    '• Cromatografía: Separa los componentes de una mezcla según su velocidad de desplazamiento en un medio (ej. tintas).',
    'Estos métodos se basan en propiedades físicas de las sustancias (tamaño de partícula, densidad, punto de ebullición, magnetismo).',
  ],
  keyConcepts: [
    { term: 'Conservación de la masa', definition: 'La masa de reactivos = masa de productos.' },
    { term: 'Filtración', definition: 'Separa sólido de líquido con un filtro.' },
    { term: 'Decantación', definition: 'Separa líquidos de diferente densidad.' },
    { term: 'Destilación', definition: 'Separa líquidos por punto de ebullición.' },
    { term: 'Evaporación', definition: 'Separa sólido disuelto de un líquido.' },
  ],
  workedExample: {
    statement: 'En una reacción, 10 g de reactivo A reaccionan con 5 g de reactivo B. ¿Cuánta masa de producto se forma?',
    steps: [
      'Según la ley de conservación de la masa, la masa total de reactivos es igual a la masa total de productos.',
      'Masa de reactivos = 10 g + 5 g = 15 g.',
      'Por lo tanto, la masa de productos = 15 g.',
    ],
    result: 'Se forman 15 g de producto.',
  },
  summary: [
    'Conservación de la masa: reactivos = productos.',
    'Filtración: sólido + líquido.',
    'Decantación: líquidos de diferente densidad.',
    'Destilación: líquidos por punto de ebullición.',
    'Evaporación: sólido disuelto en líquido.',
  ],
  questionIds: ['qui-l7-q1', 'qui-l7-q2', 'qui-l7-q3', 'qui-l7-q4', 'qui-l7-q5'],
  reviewTips: [
    'Memoriza la ley de conservación de la masa.',
    'Asocia cada método de separación con un ejemplo cotidiano.',
  ],
};