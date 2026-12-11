import type { Lesson } from '../../types';

export const mateL8: Lesson = {
  id: 'mate-l8',
  subjectId: 'matematicas',
  order: 8,
  title: 'Funciones trigonométricas: seno, coseno y tangente',
  objective: 'Calcular el seno, coseno y tangente de un ángulo en un triángulo rectángulo y usarlos para resolver problemas.',
  explanation: [
    'En un triángulo rectángulo, las funciones trigonométricas relacionan los ángulos con los lados del triángulo.',
    'Las tres funciones principales son:',
    '• Seno (sen θ) = cateto opuesto / hipotenusa',
    '• Coseno (cos θ) = cateto adyacente / hipotenusa',
    '• Tangente (tan θ) = cateto opuesto / cateto adyacente',
    'El "cateto opuesto" es el lado que está frente al ángulo θ. El "cateto adyacente" es el lado que forma el ángulo θ con la hipotenusa.',
    'Memoriza: SOH-CAH-TOA (Sen=Op/Hip, Cos=Ady/Hip, Tan=Op/Ady).',
    'Estas funciones se usan para calcular distancias o ángulos que no se pueden medir directamente (altura de un edificio, ancho de un río, etc.).',
  ],
  keyConcepts: [
    { term: 'Seno', definition: 'sen θ = cateto opuesto / hipotenusa.' },
    { term: 'Coseno', definition: 'cos θ = cateto adyacente / hipotenusa.' },
    { term: 'Tangente', definition: 'tan θ = cateto opuesto / cateto adyacente.' },
    { term: 'SOH-CAH-TOA', definition: 'Regla mnemotécnica para recordar las fórmulas.' },
  ],
  workedExample: {
    statement: 'En un triángulo rectángulo, el cateto opuesto a un ángulo θ mide 3 cm y la hipotenusa mide 5 cm. ¿Cuál es el seno de θ?',
    steps: [
      'Datos: cateto opuesto = 3, hipotenusa = 5.',
      'Fórmula: sen θ = opuesto / hipotenusa.',
      'Sustituimos: sen θ = 3 / 5 = 0.6.',
    ],
    result: 'sen θ = 0.6',
  },
  summary: [
    'sen θ = op / hip.',
    'cos θ = ady / hip.',
    'tan θ = op / ady.',
    'SOH-CAH-TOA.',
  ],
  questionIds: ['mate-l8-q1', 'mate-l8-q2', 'mate-l8-q3', 'mate-l8-q4', 'mate-l8-q5'],
  reviewTips: [
    'Memoriza SOH-CAH-TOA.',
    'Dibuja el triángulo y marca los catetos opuesto/adyacente antes de calcular.',
  ],
};