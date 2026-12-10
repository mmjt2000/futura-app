import type { Lesson } from '../../types';

export const fisL3: Lesson = {
  id: 'fis-l3',
  subjectId: 'fisica',
  order: 3,
  title: 'Energía, trabajo y potencia',
  objective: 'Comprender los conceptos de trabajo, energía cinética, energía potencial y potencia, y aplicar sus fórmulas.',
  explanation: [
    'El trabajo (W) se realiza cuando una fuerza mueve un objeto en la dirección de la fuerza. Fórmula: W = F · d · cos(θ). Si la fuerza es en la misma dirección del movimiento, W = F · d. Se mide en Joules (J).',
    'La energía es la capacidad de realizar un trabajo. Se mide en Joules (J).',
    'Energía cinética (Ec): Es la energía del movimiento. Fórmula: Ec = ½ · m · v².',
    'Energía potencial gravitatoria (Ep): Es la energía almacenada por la posición. Fórmula: Ep = m · g · h.',
    'Potencia (P): Es la rapidez con que se realiza un trabajo. Fórmula: P = W / t. Se mide en Watts (W).',
    'Principio de conservación de la energía: La energía no se crea ni se destruye, solo se transforma.',
  ],
  keyConcepts: [
    { term: 'Trabajo', definition: 'Fuerza aplicada a lo largo de una distancia (W = F·d). Se mide en Joules.' },
    { term: 'Energía cinética', definition: 'Energía del movimiento (Ec = ½·m·v²).' },
    { term: 'Energía potencial', definition: 'Energía almacenada por la posición (Ep = m·g·h).' },
    { term: 'Potencia', definition: 'Rapidez con que se realiza un trabajo (P = W/t). Se mide en Watts.' },
  ],
  workedExample: {
    statement: 'Un objeto de 4 kg se mueve a 3 m/s. ¿Cuál es su energía cinética?',
    steps: [
      'Datos: m = 4 kg, v = 3 m/s, Ec = ?',
      'Fórmula: Ec = ½ · m · v²',
      'Sustitución: Ec = ½ · 4 · (3)² = 2 · 9 = 18 J.',
    ],
    result: '18 J',
  },
  summary: [
    'Trabajo = Fuerza × distancia (W = F·d).',
    'Energía cinética = ½ · masa · velocidad².',
    'Energía potencial = masa · gravedad · altura.',
    'Potencia = Trabajo / tiempo.',
    'La energía se transforma, no se destruye.',
  ],
  questionIds: ['fis-l3-q1', 'fis-l3-q2', 'fis-l3-q3', 'fis-l3-q4', 'fis-l3-q5'],
  reviewTips: [
    'Memoriza las fórmulas y sus unidades.',
    'Distingue entre energía cinética (movimiento) y potencial (posición).',
  ],
};