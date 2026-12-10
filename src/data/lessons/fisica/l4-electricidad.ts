import type { Lesson } from '../../types';

export const fisL4: Lesson = {
  id: 'fis-l4',
  subjectId: 'fisica',
  order: 4,
  title: 'Electricidad y magnetismo: circuitos básicos',
  objective: 'Comprender los conceptos de corriente eléctrica, voltaje, resistencia y la Ley de Ohm, y aplicarlos en circuitos simples.',
  explanation: [
    'La corriente eléctrica es el flujo de electrones a través de un conductor. Se mide en Amperios (A).',
    'El voltaje (o tensión) es la diferencia de potencial que impulsa a los electrones. Se mide en Voltios (V).',
    'La resistencia es la oposición al paso de la corriente. Se mide en Ohmios (Ω).',
    'La Ley de Ohm establece la relación entre estas tres magnitudes: V = I · R (Voltaje = Corriente × Resistencia).',
    'En un circuito en serie, la corriente es la misma en todos los componentes y las resistencias se suman: R_total = R1 + R2 + ...',
    'En un circuito en paralelo, el voltaje es el mismo y la corriente se divide. La resistencia total se calcula como: 1/R_total = 1/R1 + 1/R2 + ...',
    'El magnetismo está relacionado con la electricidad: una corriente eléctrica genera un campo magnético (electromagnetismo).',
  ],
  keyConcepts: [
    { term: 'Corriente', definition: 'Flujo de electrones. Se mide en Amperios (A).' },
    { term: 'Voltaje', definition: 'Diferencia de potencial que impulsa la corriente. Se mide en Voltios (V).' },
    { term: 'Resistencia', definition: 'Oposición al paso de la corriente. Se mide en Ohmios (Ω).' },
    { term: 'Ley de Ohm', definition: 'V = I · R.' },
  ],
  workedExample: {
    statement: 'Un circuito tiene una resistencia de 10 Ω y una corriente de 2 A. ¿Cuál es el voltaje?',
    steps: [
      'Datos: R = 10 Ω, I = 2 A, V = ?',
      'Ley de Ohm: V = I · R',
      'Sustitución: V = 2 A × 10 Ω = 20 V.',
    ],
    result: '20 V',
  },
  summary: [
    'Corriente (I) en Amperios, Voltaje (V) en Voltios, Resistencia (R) en Ohmios.',
    'Ley de Ohm: V = I · R.',
    'Circuito en serie: R_total = R1 + R2.',
    'Circuito en paralelo: 1/R_total = 1/R1 + 1/R2.',
    'La corriente eléctrica genera magnetismo.',
  ],
  questionIds: ['fis-l4-q1', 'fis-l4-q2', 'fis-l4-q3', 'fis-l4-q4', 'fis-l4-q5'],
  reviewTips: [
    'Memoriza la Ley de Ohm y sus despejes (I = V/R, R = V/I).',
    'Practica con circuitos simples.',
  ],
};