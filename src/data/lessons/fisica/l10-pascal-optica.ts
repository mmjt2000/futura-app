import type { Lesson } from '../../types';

export const fisL10: Lesson = {
  id: 'fis-l10',
  subjectId: 'fisica',
  order: 10,
  title: 'Principio de Pascal, inducción y refracción',
  objective: 'Comprender el principio de Pascal, la inducción electromagnética y el fenómeno de la refracción de la luz.',
  explanation: [
    'Principio de Pascal: La presión ejercida sobre un fluido encerrado se transmite con la misma intensidad en todas las direcciones. Aplicación: la prensa hidráulica.',
    'Fórmula de la prensa hidráulica: F₁/A₁ = F₂/A₂, donde F es fuerza y A es área.',
    'Inducción electromagnética: Un campo magnético variable puede generar una corriente eléctrica en un conductor. Fue descubierta por Michael Faraday.',
    'Aplicaciones: generadores eléctricos, transformadores, motores.',
    'Ley de Faraday: La fuerza electromotriz inducida es proporcional a la variación del flujo magnético.',
    'Refracción de la luz: Es el cambio de dirección que experimenta la luz al pasar de un medio a otro con diferente índice de refracción (por ejemplo, del aire al agua).',
    'Ley de Snell: n₁ · sen(θ₁) = n₂ · sen(θ₂), donde n es el índice de refracción y θ es el ángulo.',
    'La refracción explica fenómenos como el arcoíris (descomposición de la luz blanca en colores) y la apariencia quebrada de un lápiz en un vaso de agua.',
    'Los prismas descomponen la luz blanca en sus colores (espectro visible) debido a la refracción.',
  ],
  keyConcepts: [
    { term: 'Principio de Pascal', definition: 'La presión en un fluido se transmite en todas las direcciones.' },
    { term: 'Inducción electromagnética', definition: 'Generación de corriente por un campo magnético variable.' },
    { term: 'Refracción', definition: 'Cambio de dirección de la luz al pasar de un medio a otro.' },
    { term: 'Ley de Snell', definition: 'n₁·sen(θ₁) = n₂·sen(θ₂).' },
    { term: 'Prisma', definition: 'Objeto que descompone la luz blanca en colores.' },
  ],
  workedExample: {
    statement: 'En una prensa hidráulica, se aplica una fuerza de 100 N sobre un émbolo de 0.01 m². ¿Qué fuerza se genera en un émbolo de 0.1 m²?',
    steps: [
      'Fórmula: F₁/A₁ = F₂/A₂.',
      'Sustituimos: 100/0.01 = F₂/0.1.',
      'Despejamos: F₂ = (100 × 0.1) / 0.01 = 1000 N.',
    ],
    result: 'La fuerza generada es de 1000 N.',
  },
  summary: [
    'Pascal: presión se transmite en todas direcciones.',
    'F₁/A₁ = F₂/A₂ (prensa hidráulica).',
    'Inducción: campo magnético variable genera corriente.',
    'Refracción: cambio de dirección de la luz.',
    'Ley de Snell: n₁·sen(θ₁) = n₂·sen(θ₂).',
  ],
  questionIds: ['fis-l10-q1', 'fis-l10-q2', 'fis-l10-q3', 'fis-l10-q4', 'fis-l10-q5'],
  reviewTips: [
    'Memoriza la fórmula de la prensa hidráulica.',
    'Distingue inducción (electricidad) de refracción (luz).',
  ],
};