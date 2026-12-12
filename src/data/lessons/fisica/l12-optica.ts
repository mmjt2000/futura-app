import type { Lesson } from '../../types';

export const fisL12: Lesson = {
  id: 'fis-l12',
  subjectId: 'fisica',
  order: 12,
  title: 'Óptica y luz: reflexión, refracción y lentes',
  objective: 'Comprender los fenómenos de reflexión y refracción de la luz, y el funcionamiento de espejos y lentes.',
  explanation: [
    'La luz es una onda electromagnética que viaja a 300,000 km/s en el vacío.',
    'Reflexión: La luz rebota en una superficie. En un espejo plano, la imagen es virtual, derecha y del mismo tamaño. Los espejos convexos amplían el campo de visión (retrovisores). Los cóncavos pueden formar imágenes reales o virtuales.',
    'Refracción: La luz cambia de dirección al pasar de un medio a otro con diferente densidad (ej. aire a agua). Esto explica por qué un lápiz parece doblarse en un vaso de agua.',
    'Ley de Snell: n₁·senθ₁ = n₂·senθ₂, donde n es el índice de refracción.',
    'Reflexión total interna: Ocurre cuando la luz pasa de un medio más denso a uno menos denso con un ángulo mayor al crítico. Se usa en fibras ópticas.',
    'Lentes:',
    '• Convergentes (convexas): Corrigen la hipermetropía. Concentran la luz.',
    '• Divergentes (cóncavas): Corrigen la miopía. Dispersan la luz.',
    'Colores primarios de la luz: rojo, verde y azul (RGB).',
    'Espectro electromagnético: Incluye ondas de radio, microondas, infrarrojo, luz visible, UV, rayos X y gamma. Los rayos gamma tienen mayor energía.',
  ],
  keyConcepts: [
    { term: 'Reflexión', definition: 'La luz rebota en una superficie.' },
    { term: 'Refracción', definition: 'La luz cambia de dirección al pasar de un medio a otro.' },
    { term: 'Ley de Snell', definition: 'n₁·senθ₁ = n₂·senθ₂.' },
    { term: 'Reflexión total interna', definition: 'La luz se refleja completamente al pasar a un medio menos denso.' },
    { term: 'Lente convergente', definition: 'Corrige la hipermetropía.' },
    { term: 'Lente divergente', definition: 'Corrige la miopía.' },
  ],
  workedExample: {
    statement: '¿Por qué un lápiz parece doblarse al sumergirlo en agua?',
    steps: [
      'La luz que refleja el lápiz pasa del agua (medio más denso) al aire (medio menos denso).',
      'Al cambiar de medio, la luz se refracta (cambia de dirección).',
      'Nuestro cerebro interpreta esa desviación como un doblez.',
    ],
    result: 'Por la refracción de la luz al pasar del agua al aire.',
  },
  summary: [
    'Reflexión: rebote de la luz.',
    'Refracción: cambio de dirección al cambiar de medio.',
    'Ley de Snell: n₁·senθ₁ = n₂·senθ₂.',
    'Lentes convergentes corrigen hipermetropía.',
    'Lentes divergentes corrigen miopía.',
    'Colores primarios: RGB.',
  ],
  questionIds: ['fis-l12-q1', 'fis-l12-q2', 'fis-l12-q3', 'fis-l12-q4', 'fis-l12-q5', 'fis-l12-q6', 'fis-l12-q7', 'fis-l12-q8', 'fis-l12-q9', 'fis-l12-q10', 'fis-l12-q11', 'fis-l12-q12'],
  reviewTips: [
    'Distingue reflexión (rebote) de refracción (cambio de dirección).',
    'Memoriza qué lente corrige cada problema visual.',
  ],
};