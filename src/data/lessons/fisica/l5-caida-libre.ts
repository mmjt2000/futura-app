import type { Lesson } from '../../types';

export const fisL5: Lesson = {
  id: 'fis-l5',
  subjectId: 'fisica',
  order: 5,
  title: 'Caída libre y movimiento vertical',
  objective: 'Comprender el movimiento de caída libre, aplicar las fórmulas de altura y velocidad, y entender el efecto de la gravedad.',
  explanation: [
    'La caída libre es el movimiento de un objeto que se deja caer desde una altura, sin resistencia del aire (o despreciable).',
    'Todos los objetos en caída libre, independientemente de su masa, caen con la misma aceleración: la gravedad (g).',
    'En la Tierra, g ≈ 9.8 m/s². Esto significa que la velocidad aumenta 9.8 m/s por cada segundo que pasa.',
    'Fórmulas clave:',
    '• Altura caída: h = ½ · g · t² (donde t es el tiempo en segundos).',
    '• Velocidad final: v = g · t.',
    '• Si se conoce la altura, el tiempo se calcula como t = √(2h/g).',
    'La velocidad inicial es cero (v₀ = 0) porque el objeto se suelta desde el reposo.',
    'Importante: en la Luna, g ≈ 1.6 m/s², por lo que los objetos caen más lentamente. En Júpiter, g ≈ 24.8 m/s², caen más rápido.',
  ],
  keyConcepts: [
    { term: 'Caída libre', definition: 'Movimiento de un objeto que cae solo bajo la influencia de la gravedad.' },
    { term: 'Gravedad (g)', definition: 'Aceleración con la que caen los objetos. En la Tierra, g ≈ 9.8 m/s².' },
    { term: 'Velocidad inicial (v₀)', definition: 'En caída libre, es cero porque el objeto se suelta desde el reposo.' },
    { term: 'Altura (h)', definition: 'Distancia vertical recorrida por el objeto.' },
  ],
  workedExample: {
    statement: 'Se deja caer una piedra desde una altura de 20 metros. ¿Cuánto tiempo tarda en llegar al suelo? (Usa g = 9.8 m/s²)',
    steps: [
      'Datos: h = 20 m, g = 9.8 m/s², t = ?',
      'Fórmula: h = ½ · g · t²',
      'Despejamos t: t = √(2h/g)',
      'Sustituimos: t = √(2 × 20 / 9.8) = √(40 / 9.8) = √(4.08) ≈ 2.02 s.',
      'Verificación: en 2 segundos, la piedra cae ½ × 9.8 × 4 = 19.6 m. Es coherente.',
    ],
    result: 't ≈ 2.02 segundos',
  },
  summary: [
    'Caída libre: solo actúa la gravedad.',
    'Todos los objetos caen con la misma aceleración (g = 9.8 m/s² en la Tierra).',
    'Fórmulas: h = ½·g·t², v = g·t.',
    't = √(2h/g) si se conoce la altura.',
    'En la Luna (g = 1.6), los objetos caen más lentamente.',
  ],
  questionIds: ['fis-l5-q1', 'fis-l5-q2', 'fis-l5-q3', 'fis-l5-q4', 'fis-l5-q5'],
  reviewTips: [
    'Memoriza las tres fórmulas de caída libre.',
    'Practica con diferentes alturas y tiempos.',
    'Recuerda que g puede cambiar (Tierra, Luna, Júpiter).',
  ],
};