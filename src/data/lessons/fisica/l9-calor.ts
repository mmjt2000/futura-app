import type { Lesson } from '../../types';

export const fisL9: Lesson = {
  id: 'fis-l9',
  subjectId: 'fisica',
  order: 9,
  title: 'Calor y temperatura: modelo cinético',
  objective: 'Diferenciar calor de temperatura y comprender el modelo cinético de las partículas.',
  explanation: [
    'La temperatura es una medida de la energía cinética promedio de las partículas de un cuerpo. Se mide en grados Celsius (°C), Fahrenheit (°F) o Kelvin (K).',
    'El calor es la transferencia de energía térmica de un cuerpo a otro debido a una diferencia de temperatura. Se mide en Joules (J) o calorías (cal).',
    'Diferencia clave: la temperatura es una propiedad del cuerpo; el calor es una energía en tránsito.',
    'El modelo cinético de las partículas explica que:',
    '• Las partículas de un cuerpo están en constante movimiento.',
    '• A mayor temperatura, mayor velocidad de las partículas.',
    '• En un sólido, las partículas vibran; en un líquido, se mueven con más libertad; en un gas, se mueven rápidamente.',
    'Formas de transferencia de calor:',
    '• Conducción: Transferencia por contacto directo (ej. una cuchara metálica en agua caliente).',
    '• Convección: Transferencia por movimiento de fluidos (ej. aire caliente que sube).',
    '• Radiación: Transferencia por ondas electromagnéticas (ej. el Sol calienta la Tierra).',
    'Escalas de temperatura:',
    '• Celsius: 0 °C (congelación del agua), 100 °C (ebullición).',
    '• Kelvin: 0 K = -273.15 °C (cero absoluto).',
    '• Fahrenheit: 32 °F (congelación), 212 °F (ebullición).',
  ],
  keyConcepts: [
    { term: 'Temperatura', definition: 'Medida de la energía cinética promedio de las partículas.' },
    { term: 'Calor', definition: 'Transferencia de energía térmica entre cuerpos.' },
    { term: 'Conducción', definition: 'Transferencia de calor por contacto directo.' },
    { term: 'Convección', definition: 'Transferencia de calor por movimiento de fluidos.' },
    { term: 'Radiación', definition: 'Transferencia de calor por ondas electromagnéticas.' },
  ],
  workedExample: {
    statement: '¿Cuál es la diferencia entre calor y temperatura?',
    steps: [
      'La temperatura es una medida de la energía cinética de las partículas de un cuerpo.',
      'El calor es la energía que se transfiere de un cuerpo caliente a uno frío.',
      'Un cuerpo puede tener mucha temperatura pero poco calor (si es pequeño), o mucha cantidad de calor pero baja temperatura (si es muy grande).',
    ],
    result: 'Temperatura = energía cinética promedio. Calor = energía en tránsito.',
  },
  summary: [
    'Temperatura: energía cinética promedio.',
    'Calor: transferencia de energía.',
    'Formas de transferencia: conducción, convección, radiación.',
    'Escalas: Celsius, Kelvin, Fahrenheit.',
  ],
  questionIds: ['fis-l9-q1', 'fis-l9-q2', 'fis-l9-q3', 'fis-l9-q4', 'fis-l9-q5'],
  reviewTips: [
    'Distingue calor de temperatura con ejemplos cotidianos.',
    'Memoriza las tres formas de transferencia de calor.',
  ],
};