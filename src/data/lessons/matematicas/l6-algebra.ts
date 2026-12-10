import type { Lesson } from '../../types';

export const mateL6: Lesson = {
  id: 'mate-l6',
  subjectId: 'matematicas',
  order: 6,
  title: 'Álgebra intermedia: ecuaciones cuadráticas y sistemas',
  objective: 'Resolver ecuaciones de segundo grado usando la fórmula general y sistemas de dos ecuaciones lineales por el método de sustitución.',
  explanation: [
    'Una ecuación de segundo grado tiene la forma ax² + bx + c = 0, donde a, b y c son números y a ≠ 0.',
    'Para resolverla, usamos la fórmula general: x = [-b ± √(b² - 4ac)] / (2a).',
    'El término b² - 4ac se llama discriminante. Si es positivo, hay dos soluciones; si es cero, una; si es negativo, no hay soluciones reales.',
    'Un sistema de ecuaciones lineales tiene dos ecuaciones con dos incógnitas (ej. 2x + y = 7, x - y = 2). El método de sustitución consiste en despejar una variable en una ecuación y reemplazarla en la otra.',
  ],
  keyConcepts: [
    { term: 'Ecuación cuadrática', definition: 'Ecuación polinómica de grado 2: ax² + bx + c = 0.' },
    { term: 'Discriminante', definition: 'Expresión b² - 4ac que indica el número de soluciones reales.' },
    { term: 'Sistema de ecuaciones', definition: 'Conjunto de dos o más ecuaciones que comparten variables.' },
  ],
  workedExample: {
    statement: 'Resuelve la ecuación x² - 5x + 6 = 0.',
    steps: [
      'Identificamos a = 1, b = -5, c = 6.',
      'Calculamos el discriminante: b² - 4ac = (-5)² - 4(1)(6) = 25 - 24 = 1.',
      'Aplicamos la fórmula: x = [-(-5) ± √1] / (2·1) = [5 ± 1] / 2.',
      'Dos soluciones: x₁ = (5+1)/2 = 3; x₂ = (5-1)/2 = 2.',
      'Verificación: 3² - 5(3) + 6 = 9 - 15 + 6 = 0 ✓; 2² - 5(2) + 6 = 4 - 10 + 6 = 0 ✓.',
    ],
    result: 'x₁ = 3, x₂ = 2',
  },
  summary: [
    'Fórmula general: x = [-b ± √(b² - 4ac)] / (2a).',
    'El discriminante dice cuántas soluciones hay.',
    'En sistemas, despeja una variable y sustituye en la otra ecuación.',
    'Siempre verifica tus soluciones en la ecuación original.',
  ],
  questionIds: ['mate-l6-q1', 'mate-l6-q2', 'mate-l6-q3', 'mate-l6-q4', 'mate-l6-q5'],
  reviewTips: [
    'Memoriza la fórmula general y practica con distintos valores de a, b, c.',
    'Para sistemas, empieza despejando la variable más sencilla (la que tiene coeficiente 1).',
  ],
};