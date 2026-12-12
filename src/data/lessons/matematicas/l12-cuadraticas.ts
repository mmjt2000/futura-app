import type { Lesson } from '../../types';

export const mateL12: Lesson = {
  id: 'mate-l12',
  subjectId: 'matematicas',
  order: 12,
  title: 'Funciones cuadráticas: parábolas, raíces y vértice',
  objective: 'Comprender la gráfica de una función cuadrática (parábola), identificar sus raíces y calcular su vértice.',
  explanation: [
    'Una función cuadrática tiene la forma f(x) = ax² + bx + c, donde a, b y c son números y a ≠ 0.',
    'Su gráfica es una curva llamada parábola. Si a > 0, la parábola abre hacia arriba (forma de U). Si a < 0, abre hacia abajo (forma de ∩).',
    'Las raíces (o ceros) de la función son los valores de x donde la parábola corta el eje X (es decir, donde f(x) = 0). Se calculan resolviendo la ecuación ax² + bx + c = 0.',
    'El vértice es el punto más alto o más bajo de la parábola. Su coordenada x se calcula con la fórmula: x_v = -b / (2a).',
    'Para encontrar la coordenada y del vértice, se sustituye x_v en la función: y_v = f(x_v).',
    'Ejemplo: para f(x) = x² - 4x + 3, el vértice está en x = -(-4)/(2·1) = 2. Sustituyendo: y = 2² - 4(2) + 3 = -1. El vértice es (2, -1).',
    'Las raíces se pueden encontrar factorizando o usando la fórmula general. Para el mismo ejemplo: x² - 4x + 3 = 0 → (x-1)(x-3) = 0 → x = 1 y x = 3.',
  ],
  keyConcepts: [
    { term: 'Función cuadrática', definition: 'Función de la forma f(x) = ax² + bx + c.' },
    { term: 'Parábola', definition: 'Gráfica de una función cuadrática (curva en forma de U).' },
    { term: 'Raíces', definition: 'Valores de x donde la parábola corta el eje X.' },
    { term: 'Vértice', definition: 'Punto más alto o más bajo de la parábola.' },
    { term: 'Fórmula del vértice', definition: 'x_v = -b / (2a).' },
  ],
  workedExample: {
    statement: 'Dada la función f(x) = x² - 4x + 3, ¿cuáles son sus raíces y su vértice?',
    steps: [
      'Raíces: resolvemos x² - 4x + 3 = 0. Factorizamos: (x - 1)(x - 3) = 0. Entonces, x = 1 y x = 3.',
      'Vértice: x_v = -b / (2a) = -(-4) / (2·1) = 2.',
      'Sustituimos x = 2 en la función: y_v = 2² - 4(2) + 3 = 4 - 8 + 3 = -1.',
      'El vértice es (2, -1).',
    ],
    result: 'Raíces: x = 1 y x = 3. Vértice: (2, -1).',
  },
  summary: [
    'f(x) = ax² + bx + c.',
    'Parábola: abre hacia arriba si a > 0, hacia abajo si a < 0.',
    'Raíces: donde f(x) = 0 (corta el eje X).',
    'Vértice: x_v = -b/(2a), y_v = f(x_v).',
  ],
  questionIds: ['mate-l12-q1', 'mate-l12-q2', 'mate-l12-q3', 'mate-l12-q4', 'mate-l12-q5'],
  reviewTips: [
    'Practica factorizando ecuaciones cuadráticas.',
    'Memoriza la fórmula del vértice.',
  ],
};