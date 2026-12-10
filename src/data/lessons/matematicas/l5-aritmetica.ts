import type { Lesson } from '../../types';

export const mateL5: Lesson = {
  id: 'mate-l5',
  subjectId: 'matematicas',
  order: 5,
  title: 'Aritmética avanzada: porcentajes y proporciones',
  objective: 'Resolver problemas de porcentajes, regla de tres simple y proporciones, aplicados a situaciones cotidianas.',
  explanation: [
    'Un porcentaje es una fracción de 100. Por ejemplo, 20% significa 20 de cada 100, o 20/100 = 0.20.',
    'Para calcular el porcentaje de un número, se multiplica el número por el porcentaje en forma decimal: 20% de 150 = 0.20 × 150 = 30.',
    'La regla de tres simple es un método para resolver proporciones. Si conocemos 3 valores de una proporción, podemos hallar el cuarto. Se plantea como: a es a b como c es a x (a/b = c/x), y se resuelve multiplicando en cruz: x = (b × c) / a.',
    'Las proporciones se usan para escalar recetas, calcular distancias en mapas, o ajustar cantidades.',
  ],
  keyConcepts: [
    { term: 'Porcentaje', definition: 'Una razón que compara un número con 100. Se representa con el símbolo %. ' },
    { term: 'Regla de tres', definition: 'Método para resolver problemas de proporcionalidad entre tres valores conocidos y una incógnita.' },
    { term: 'Proporción', definition: 'Igualdad entre dos razones (a/b = c/d).' },
  ],
  workedExample: {
    statement: 'Si 3 kg de manzanas cuestan $45, ¿cuánto costarán 5 kg?',
    steps: [
      'Identificamos la proporción: 3 kg → $45, entonces 5 kg → x.',
      'Planteamos la regla de tres: 3/45 = 5/x (o 3/5 = 45/x, el resultado es el mismo).',
      'Multiplicamos en cruz: 3x = 45 × 5 → 3x = 225.',
      'Despejamos x: x = 225 / 3 = 75.',
      'Respuesta: 5 kg costarán $75.',
    ],
    result: '$75',
  },
  summary: [
    'Porcentaje = (parte / total) × 100.',
    'Para obtener el porcentaje de un número, multiplica por el decimal equivalente (ej. 15% → 0.15).',
    'Regla de tres: multiplica en cruz y despeja la incógnita.',
    'Verifica que el resultado sea lógico (si compras más, pagas más).',
  ],
  questionIds: ['mate-l5-q1', 'mate-l5-q2', 'mate-l5-q3', 'mate-l5-q4', 'mate-l5-q5'],
  reviewTips: [
    'Practica convirtiendo porcentajes a decimales y fracciones.',
    'Resuelve problemas de la vida real (descuentos, propinas, aumentos).',
  ],
};