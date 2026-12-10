import type { Lesson } from '../../types';

export const mateL2: Lesson = {
  id: 'mate-l2',
  subjectId: 'matematicas',
  order: 2,
  title: 'Ecuaciones de primer grado',
  objective: 'Resolver ecuaciones lineales de la forma ax + b = c, despejando la incógnita y verificando el resultado.',
  explanation: [
    'Una ecuación de primer grado es una igualdad matemática donde la incógnita (generalmente "x") está elevada a la potencia 1.',
    'El objetivo es "despejar" la x, es decir, dejarla sola de un lado de la igualdad.',
    'Regla de oro: lo que se hace de un lado de la ecuación, se debe hacer del otro lado para mantener el equilibrio.',
    'Para despejar, se realizan operaciones inversas: si está sumando, pasa restando; si está multiplicando, pasa dividiendo.',
  ],
  keyConcepts: [
    { term: 'Incógnita', definition: 'El valor desconocido que se busca, usualmente representado por una letra.' },
    { term: 'Miembro', definition: 'Cada una de las dos partes de la igualdad (izquierda y derecha del signo =).' },
    { term: 'Despejar', definition: 'Aislar la incógnita para encontrar su valor numérico.' },
  ],
  workedExample: {
    statement: 'Resuelve la ecuación: 3x + 5 = 20',
    steps: [
      'Paso 1: Restar 5 en ambos lados para eliminar el término independiente del lado de la x. (3x + 5 - 5 = 20 - 5) → 3x = 15',
      'Paso 2: Dividir ambos lados entre 3 para despejar x. (3x / 3 = 15 / 3) → x = 5',
      'Verificación: 3(5) + 5 = 15 + 5 = 20. ¡Es correcto!',
    ],
    result: 'x = 5',
  },
  summary: [
    'Pasar los términos independientes al otro lado con signo opuesto.',
    'Pasar los coeficientes de la x dividiendo.',
    'Siempre verifica tu resultado sustituyendo la x en la ecuación original.',
  ],
  questionIds: ['mate-l2-q1', 'mate-l2-q2', 'mate-l2-q3', 'mate-l2-q4', 'mate-l2-q5'],
  reviewTips: [
    'Practica con ecuaciones más largas, por ejemplo: 4x - 2 = 2x + 8.',
  ],
};