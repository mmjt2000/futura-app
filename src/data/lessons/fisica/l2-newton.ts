import type { Lesson } from '../../types';

export const fisL2: Lesson = {
  id: 'fis-l2',
  subjectId: 'fisica',
  order: 2,
  title: 'Fuerzas y leyes de Newton',
  objective: 'Comprender las tres leyes de Newton y aplicarlas para resolver problemas de fuerza y movimiento.',
  explanation: [
    'Una fuerza es una interacción capaz de modificar el estado de movimiento o la forma de un cuerpo. Se mide en Newtons (N).',
    'Primera ley de Newton (Ley de la inercia): Un cuerpo en reposo o en movimiento rectilíneo uniforme permanece así a menos que una fuerza neta actúe sobre él. La inercia es la resistencia al cambio.',
    'Segunda ley de Newton (Ley fundamental de la dinámica): La aceleración de un cuerpo es directamente proporcional a la fuerza neta aplicada e inversamente proporcional a su masa. Fórmula: F = m · a.',
    'Tercera ley de Newton (Ley de acción y reacción): A toda acción corresponde una reacción de igual magnitud y en sentido opuesto.',
    'El peso es la fuerza con la que la gravedad atrae a un cuerpo: P = m · g, donde g ≈ 9.8 m/s² en la Tierra.',
  ],
  keyConcepts: [
    { term: 'Fuerza', definition: 'Interacción que puede cambiar el movimiento o la forma de un cuerpo. Se mide en Newtons (N).' },
    { term: 'Inercia', definition: 'Resistencia de un cuerpo a cambiar su estado de movimiento.' },
    { term: 'Aceleración', definition: 'Cambio de velocidad en un intervalo de tiempo (a = Δv/Δt).' },
    { term: 'Peso', definition: 'Fuerza de atracción gravitacional sobre un cuerpo (P = m·g).' },
  ],
  workedExample: {
    statement: 'Un carrito de 10 kg recibe una fuerza neta de 30 N. ¿Cuál es su aceleración?',
    steps: [
      'Datos: F = 30 N, m = 10 kg, a = ?',
      'Segunda ley de Newton: F = m · a',
      'Despejamos: a = F / m = 30 N / 10 kg = 3 m/s².',
    ],
    result: '3 m/s²',
  },
  summary: [
    '1ª Ley: Inercia (todo cuerpo permanece en su estado si no hay fuerza neta).',
    '2ª Ley: F = m · a.',
    '3ª Ley: Acción y reacción.',
    'El peso es una fuerza: P = m · g (g ≈ 9.8 m/s²).',
  ],
  questionIds: ['fis-l2-q1', 'fis-l2-q2', 'fis-l2-q3', 'fis-l2-q4', 'fis-l2-q5'],
  reviewTips: [
    'Practica despejando variables en F = m · a.',
    'Distingue masa (kg) de peso (N).',
  ],
};