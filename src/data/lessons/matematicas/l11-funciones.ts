import type { Lesson } from '../../types';

export const mateL11: Lesson = {
  id: 'mate-l11',
  subjectId: 'matematicas',
  order: 11,
  title: 'Funciones y gráficas en el plano cartesiano',
  objective: 'Comprender el concepto de función, identificar la pendiente y la ordenada al origen, y graficar funciones lineales.',
  explanation: [
    'Una función es una relación entre dos variables: una independiente (x) y una dependiente (y). A cada valor de x le corresponde un único valor de y.',
    'La forma general de una función lineal es: y = mx + b.',
    '• m es la pendiente: indica la inclinación de la recta. Si m > 0, la recta sube; si m < 0, baja.',
    '• b es la ordenada al origen: es el punto donde la recta corta el eje Y (cuando x = 0).',
    'Para graficar una función lineal, solo necesitas dos puntos. Por ejemplo, para y = 2x + 3:',
    '• Si x = 0, y = 3. Punto (0, 3).',
    '• Si x = 1, y = 5. Punto (1, 5).',
    'La pendiente también se puede calcular como el cambio en y dividido entre el cambio en x: m = (y₂ - y₁) / (x₂ - x₁).',
    'Las funciones lineales describen relaciones de proporcionalidad directa y son muy comunes en la física y la economía.',
  ],
  keyConcepts: [
    { term: 'Función', definition: 'Relación entre dos variables donde cada x tiene un único valor de y.' },
    { term: 'Pendiente (m)', definition: 'Inclinación de la recta. Indica si sube o baja.' },
    { term: 'Ordenada al origen (b)', definition: 'Punto donde la recta corta el eje Y.' },
    { term: 'Función lineal', definition: 'Función cuya gráfica es una línea recta: y = mx + b.' },
    { term: 'Variable independiente', definition: 'La variable x, que se puede elegir libremente.' },
    { term: 'Variable dependiente', definition: 'La variable y, que depende del valor de x.' },
  ],
  workedExample: {
    statement: 'Grafica la función y = 2x + 1.',
    steps: [
      'Paso 1: Identificar la pendiente (m = 2) y la ordenada al origen (b = 1).',
      'Paso 2: Elegir dos valores de x para encontrar dos puntos.',
      'Si x = 0, y = 2(0) + 1 = 1. Punto (0, 1).',
      'Si x = 1, y = 2(1) + 1 = 3. Punto (1, 3).',
      'Paso 3: Graficar los dos puntos y unirlos con una línea recta.',
    ],
    result: 'La recta pasa por (0, 1) y (1, 3).',
  },
  summary: [
    'y = mx + b.',
    'm = pendiente (inclinación).',
    'b = ordenada al origen (corte con el eje Y).',
    'Para graficar, necesitas dos puntos.',
    'La pendiente también es (y₂ - y₁) / (x₂ - x₁).',
  ],
  questionIds: ['mate-l11-q1', 'mate-l11-q2', 'mate-l11-q3', 'mate-l11-q4', 'mate-l11-q5'],
  reviewTips: [
    'Practica graficando funciones con diferentes pendientes.',
    'Identifica la pendiente y la ordenada al origen en la ecuación.',
  ],
};