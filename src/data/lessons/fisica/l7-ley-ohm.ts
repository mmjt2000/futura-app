import type { Lesson } from '../../types';

export const fisL7: Lesson = {
  id: 'fis-l7',
  subjectId: 'fisica',
  order: 7,
  title: 'Ley de Ohm y circuitos eléctricos',
  objective: 'Comprender la relación entre voltaje, corriente y resistencia, y distinguir circuitos en serie y en paralelo.',
  explanation: [
    'La Ley de Ohm establece que la corriente eléctrica (I) que pasa por un conductor es directamente proporcional al voltaje (V) e inversamente proporcional a la resistencia (R).',
    'Fórmula: I = V / R. También se puede escribir como V = I · R o R = V / I.',
    '• Corriente (I): Flujo de electrones. Se mide en Amperios (A).',
    '• Voltaje (V): Diferencia de potencial. Se mide en Voltios (V).',
    '• Resistencia (R): Oposición al paso de la corriente. Se mide en Ohmios (Ω).',
    'Circuitos en serie: Los componentes están en una sola línea. La corriente es la misma en todos, y el voltaje se reparte. Si un componente falla, todo el circuito se apaga.',
    'Circuitos en paralelo: Los componentes están en ramas separadas. El voltaje es el mismo en todas, y la corriente se reparte. Si un componente falla, los demás siguen funcionando.',
  ],
  keyConcepts: [
    { term: 'Ley de Ohm', definition: 'I = V / R. Relaciona corriente, voltaje y resistencia.' },
    { term: 'Corriente (I)', definition: 'Flujo de electrones. Se mide en Amperios.' },
    { term: 'Voltaje (V)', definition: 'Diferencia de potencial. Se mide en Voltios.' },
    { term: 'Resistencia (R)', definition: 'Oposición al paso de la corriente. Se mide en Ohmios.' },
    { term: 'Circuito en serie', definition: 'Componentes en una sola línea; corriente constante.' },
    { term: 'Circuito en paralelo', definition: 'Componentes en ramas separadas; voltaje constante.' },
  ],
  workedExample: {
    statement: 'Un circuito tiene un voltaje de 12 V y una resistencia de 4 Ω. ¿Cuál es la corriente?',
    steps: [
      'Datos: V = 12 V, R = 4 Ω, I = ?',
      'Fórmula: I = V / R',
      'Sustituimos: I = 12 / 4 = 3 A.',
    ],
    result: 'I = 3 A',
  },
  summary: [
    'I = V / R.',
    'En serie: corriente constante.',
    'En paralelo: voltaje constante.',
    'Si aumenta V, aumenta I. Si aumenta R, disminuye I.',
  ],
  questionIds: ['fis-l7-q1', 'fis-l7-q2', 'fis-l7-q3', 'fis-l7-q4', 'fis-l7-q5'],
  reviewTips: [
    'Memoriza la fórmula I = V / R.',
    'Dibuja un circuito en serie y otro en paralelo.',
  ],
};