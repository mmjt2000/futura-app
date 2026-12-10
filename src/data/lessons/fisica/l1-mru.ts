import type { Lesson } from '../../types';

export const fisL1: Lesson = {
  id: 'fis-l1',
  subjectId: 'fisica',
  order: 1,
  title: 'Movimiento rectilíneo uniforme (MRU)',
  objective: 'Aplicar la fórmula v = d/t para resolver problemas de movimiento con velocidad constante, usando unidades coherentes.',
  explanation: [
    'En el movimiento rectilíneo uniforme (MRU), un objeto se desplaza en línea recta con velocidad constante.',
    'La fórmula fundamental es v = d / t. Se puede despejar d = v·t o t = d/v.',
    'Las unidades deben ser coherentes: si la velocidad está en m/s, la distancia en metros y el tiempo en segundos.',
    'Conversión útil: 1 km = 1000 m; 1 h = 3600 s. Por ejemplo, 36 km/h = 10 m/s.',
  ],
  keyConcepts: [
    { term: 'Velocidad', definition: 'Distancia recorrida por unidad de tiempo (v = d/t).' },
    { term: 'MRU', definition: 'Movimiento en línea recta con velocidad constante.' },
  ],
  workedExample: {
    statement: 'Un ciclista viaja a 5 m/s durante 12 s. ¿Qué distancia recorre?',
    steps: [
      'Datos: v = 5 m/s, t = 12 s. Incógnita: d.',
      'Despejamos: d = v·t.',
      'Sustituimos: d = 5 m/s × 12 s = 60 m.',
    ],
    result: '60 m',
  },
  summary: [
    'MRU: velocidad constante, aceleración = 0.',
    'v = d/t; d = v·t; t = d/v.',
  ],
  questionIds: ['fis-l1-q1', 'fis-l1-q2', 'fis-l1-q3', 'fis-l1-q4', 'fis-l1-q5'],
  reviewTips: [
    'Escribe siempre datos, fórmula, sustitución y resultado.',
  ],
};