import type { Lesson } from '../../types';

export const fisL6: Lesson = {
  id: 'fis-l6',
  subjectId: 'fisica',
  order: 6,
  title: 'Fuerzas en un plano inclinado',
  objective: 'Comprender cómo se descomponen las fuerzas en un plano inclinado y aplicar las fórmulas de fuerza paralela y normal.',
  explanation: [
    'Un plano inclinado es una superficie que forma un ángulo con la horizontal. Es una máquina simple que permite subir objetos con menos esfuerzo.',
    'Cuando un objeto está sobre un plano inclinado, su peso (P = m·g) se descompone en dos fuerzas:',
    '• Fuerza paralela al plano (F∥): Es la que tiende a hacer caer el objeto hacia abajo. Fórmula: F∥ = P · sen(θ).',
    '• Fuerza normal (N): Es la fuerza perpendicular al plano que ejerce la superficie. Fórmula: N = P · cos(θ).',
    'Donde θ es el ángulo de inclinación del plano.',
    'La aceleración del objeto se calcula como: a = g · sen(θ) (si no hay fricción).',
    'Cuanto mayor sea el ángulo, mayor será la fuerza paralela y mayor la aceleración. Si el ángulo es 0°, el objeto no se mueve. Si es 90°, cae libremente.',
  ],
  keyConcepts: [
    { term: 'Plano inclinado', definition: 'Superficie con un ángulo respecto a la horizontal.' },
    { term: 'Fuerza paralela (F∥)', definition: 'Componente del peso que actúa a lo largo del plano: F∥ = P·sen(θ).' },
    { term: 'Fuerza normal (N)', definition: 'Fuerza perpendicular al plano: N = P·cos(θ).' },
    { term: 'Ángulo (θ)', definition: 'Inclinación del plano respecto a la horizontal.' },
  ],
  workedExample: {
    statement: 'Un objeto de 10 kg está sobre un plano inclinado a 30°. ¿Cuál es la fuerza paralela y la fuerza normal? (Usa g = 9.8 m/s²)',
    steps: [
      'Peso: P = m·g = 10 × 9.8 = 98 N.',
      'Fuerza paralela: F∥ = P · sen(30°) = 98 × 0.5 = 49 N.',
      'Fuerza normal: N = P · cos(30°) = 98 × 0.866 = 84.9 N.',
      'Verificación: F∥² + N² = 49² + 84.9² ≈ 2401 + 7208 = 9609 → √9609 ≈ 98 N (el peso original).',
    ],
    result: 'F∥ = 49 N, N = 84.9 N',
  },
  summary: [
    'F∥ = P · sen(θ).',
    'N = P · cos(θ).',
    'A mayor ángulo, mayor F∥ y menor N.',
    'La aceleración (sin fricción) es a = g · sen(θ).',
  ],
  questionIds: ['fis-l6-q1', 'fis-l6-q2', 'fis-l6-q3', 'fis-l6-q4', 'fis-l6-q5'],
  reviewTips: [
    'Memoriza las fórmulas de seno y coseno.',
    'Dibuja el plano inclinado y marca las fuerzas.',
  ],
};