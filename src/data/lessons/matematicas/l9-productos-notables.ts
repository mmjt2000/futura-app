import type { Lesson } from '../../types';

export const mateL9: Lesson = {
  id: 'mate-l9',
  subjectId: 'matematicas',
  order: 9,
  title: 'Productos notables y factorización',
  objective: 'Reconocer y aplicar los productos notables (binomio al cuadrado, diferencia de cuadrados) y factorizar expresiones algebraicas simples.',
  explanation: [
    'Los productos notables son multiplicaciones de expresiones algebraicas que siguen reglas fijas y se pueden resolver sin hacer la multiplicación paso a paso.',
    'Los tres productos notables más importantes son:',
    '1. Binomio al cuadrado (suma): (a + b)² = a² + 2ab + b².',
    '2. Binomio al cuadrado (resta): (a - b)² = a² - 2ab + b².',
    '3. Diferencia de cuadrados: (a + b)(a - b) = a² - b².',
    'La factorización es el proceso inverso: escribir una expresión como producto de factores. Por ejemplo, factorizar x² - 9 da (x + 3)(x - 3).',
    'La factorización se usa para simplificar expresiones y resolver ecuaciones de segundo grado.',
    'Pasos para factorizar una diferencia de cuadrados: identificar si ambos términos son cuadrados perfectos y restarlos.',
    'Pasos para factorizar un trinomio cuadrado perfecto: verificar si el primer y tercer término son cuadrados perfectos, y si el término del medio es el doble producto de las raíces.',
  ],
  keyConcepts: [
    { term: 'Producto notable', definition: 'Multiplicación algebraica con una regla fija.' },
    { term: 'Binomio al cuadrado', definition: '(a ± b)² = a² ± 2ab + b².' },
    { term: 'Diferencia de cuadrados', definition: '(a + b)(a - b) = a² - b².' },
    { term: 'Factorización', definition: 'Escribir una expresión como producto de factores.' },
    { term: 'Trinomio cuadrado perfecto', definition: 'Expresión de la forma a² ± 2ab + b².' },
  ],
  workedExample: {
    statement: 'Desarrolla el producto notable (x + 3)².',
    steps: [
      'Identificamos a = x, b = 3.',
      'Aplicamos la fórmula: (a + b)² = a² + 2ab + b².',
      'Sustituimos: x² + 2(x)(3) + 3².',
      'Simplificamos: x² + 6x + 9.',
    ],
    result: 'x² + 6x + 9',
  },
  summary: [
    '(a + b)² = a² + 2ab + b².',
    '(a - b)² = a² - 2ab + b².',
    '(a + b)(a - b) = a² - b².',
    'Factorizar es el proceso inverso a desarrollar.',
    'La factorización se usa para resolver ecuaciones.',
  ],
  questionIds: ['mate-l9-q1', 'mate-l9-q2', 'mate-l9-q3', 'mate-l9-q4', 'mate-l9-q5'],
  reviewTips: [
    'Memoriza las tres fórmulas de productos notables.',
    'Practica factorizando diferencias de cuadrados.',
  ],
};