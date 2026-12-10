import type { Lesson } from '../../types';

export const mateL1: Lesson = {
  id: 'mate-l1',
  subjectId: 'matematicas',
  order: 1,
  title: 'Fracciones: suma y resta con distinto denominador',
  objective: 'Sumar y restar fracciones con denominadores distintos usando el mínimo común múltiplo (mcm), y simplificar el resultado.',
  explanation: [
    'Una fracción representa una parte de un entero. Para sumar o restar fracciones con el mismo denominador, se operan los numeradores y se conserva el denominador: 2/7 + 3/7 = 5/7.',
    'Cuando los denominadores son distintos, no se pueden sumar directamente los numeradores. Primero se busca un denominador común. El más eficiente es el mínimo común múltiplo (mcm) de los denominadores.',
    'Ejemplo: para 1/4 + 1/6, el mcm de 4 y 6 es 12. Se convierten: 1/4 = 3/12 y 1/6 = 2/12. Luego 3/12 + 2/12 = 5/12.',
    'Al terminar, simplifica si es posible dividiendo numerador y denominador entre su máximo común divisor (MCD).',
  ],
  keyConcepts: [
    { term: 'Denominador', definition: 'Número de partes iguales en que se divide el entero.' },
    { term: 'Numerador', definition: 'Número de partes que se toman.' },
    { term: 'mcm', definition: 'Mínimo común múltiplo: menor número divisible entre ambos denominadores.' },
    { term: 'Simplificar', definition: 'Dividir numerador y denominador entre su MCD para obtener una fracción equivalente más simple.' },
  ],
  workedExample: {
    statement: 'Calcula 3/8 + 1/6.',
    steps: [
      'Denominadores: 8 y 6. Calculamos el mcm: 8 = 2³, 6 = 2·3 → mcm = 2³·3 = 24.',
      'Convertimos: 3/8 = (3·3)/(8·3) = 9/24. Y 1/6 = (1·4)/(6·4) = 4/24.',
      'Sumamos: 9/24 + 4/24 = 13/24.',
      'Simplificamos: 13 y 24 no comparten divisores (13 es primo y no divide a 24). Resultado: 13/24.',
    ],
    result: '13/24',
  },
  summary: [
    'Mismo denominador → se suman/restan numeradores.',
    'Distinto denominador → se usa el mcm.',
    'Siempre simplifica al final con el MCD.',
    'Verifica: el resultado debe ser razonable.',
  ],
  questionIds: ['mate-l1-q1', 'mate-l1-q2', 'mate-l1-q3', 'mate-l1-q4', 'mate-l1-q5'],
  reviewTips: [
    'Repasa la tabla de múltiplos de 4, 6, 8 y 12.',
    'Practica el mcm con descomposición en factores primos.',
  ],
};