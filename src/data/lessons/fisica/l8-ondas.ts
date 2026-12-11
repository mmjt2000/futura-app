import type { Lesson } from '../../types';

export const fisL8: Lesson = {
  id: 'fis-l8',
  subjectId: 'fisica',
  order: 8,
  title: 'Ondas: luz, sonido y radiación electromagnética',
  objective: 'Comprender qué son las ondas, sus características y los tipos principales (luz, sonido, radiación).',
  explanation: [
    'Una onda es una perturbación que se propaga en el espacio transportando energía, sin transportar materia.',
    'Características de las ondas:',
    '• Longitud de onda (λ): Distancia entre dos crestas consecutivas.',
    '• Frecuencia (f): Número de ondas que pasan por un punto en un segundo. Se mide en Hertz (Hz).',
    '• Amplitud: Altura máxima de la onda (relacionada con la energía).',
    '• Velocidad (v): v = λ · f.',
    'Tipos de ondas:',
    '• Ondas mecánicas: Necesitan un medio para propagarse (ej. sonido, ondas en el agua).',
    '• Ondas electromagnéticas: No necesitan medio (ej. luz, rayos X, microondas). Se propagan en el vacío a la velocidad de la luz (c ≈ 300,000 km/s).',
    'El espectro electromagnético incluye: rayos gamma, rayos X, ultravioleta, luz visible, infrarrojo, microondas y ondas de radio.',
    'El sonido es una onda mecánica que se propaga en el aire a unos 343 m/s. No se propaga en el vacío.',
  ],
  keyConcepts: [
    { term: 'Onda', definition: 'Perturbación que transporta energía sin transportar materia.' },
    { term: 'Longitud de onda (λ)', definition: 'Distancia entre dos crestas consecutivas.' },
    { term: 'Frecuencia (f)', definition: 'Número de ondas por segundo (Hz).' },
    { term: 'Onda electromagnética', definition: 'Onda que no necesita medio (luz, rayos X).' },
    { term: 'Espectro electromagnético', definition: 'Conjunto de todas las ondas electromagnéticas.' },
  ],
  workedExample: {
    statement: 'Una onda tiene una frecuencia de 50 Hz y una longitud de onda de 2 m. ¿Cuál es su velocidad?',
    steps: [
      'Datos: f = 50 Hz, λ = 2 m, v = ?',
      'Fórmula: v = λ · f',
      'Sustituimos: v = 2 × 50 = 100 m/s.',
    ],
    result: 'v = 100 m/s',
  },
  summary: [
    'v = λ · f.',
    'Ondas mecánicas: necesitan medio (sonido).',
    'Ondas electromagnéticas: no necesitan medio (luz).',
    'El espectro electromagnético incluye luz, rayos X, microondas.',
  ],
  questionIds: ['fis-l8-q1', 'fis-l8-q2', 'fis-l8-q3', 'fis-l8-q4', 'fis-l8-q5'],
  reviewTips: [
    'Memoriza v = λ · f.',
    'Distingue ondas mecánicas de electromagnéticas.',
  ],
};