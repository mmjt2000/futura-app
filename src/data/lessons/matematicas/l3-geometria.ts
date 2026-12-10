import type { Lesson } from '../../types';

export const mateL3: Lesson = {
  id: 'mate-l3',
  subjectId: 'matematicas',
  order: 3,
  title: 'Geometría básica: perímetros y áreas',
  objective: 'Calcular el perímetro y el área de cuadrados, rectángulos, triángulos y círculos, utilizando las fórmulas correctas.',
  explanation: [
    'El perímetro es la distancia alrededor de una figura (la suma de todos sus lados). Se mide en unidades lineales (cm, m).',
    'El área es la medida de la superficie que ocupa una figura. Se mide en unidades cuadradas (cm², m²).',
    'Fórmulas clave:',
    '• Cuadrado: Perímetro = 4 × lado. Área = lado × lado (l²).',
    '• Rectángulo: Perímetro = 2 × (base + altura). Área = base × altura.',
    '• Triángulo: Perímetro = suma de sus 3 lados. Área = (base × altura) / 2.',
    '• Círculo: Perímetro (circunferencia) = 2 × π × radio. Área = π × radio². (Usaremos π ≈ 3.14).',
  ],
  keyConcepts: [
    { term: 'Perímetro', definition: 'La suma de las longitudes de todos los lados de una figura.' },
    { term: 'Área', definition: 'La cantidad de espacio dentro de los límites de una figura.' },
    { term: 'Radio', definition: 'La distancia desde el centro del círculo hasta cualquier punto de su borde.' },
  ],
  workedExample: {
    statement: 'Calcula el área y el perímetro de un rectángulo que mide 8 cm de base y 5 cm de altura.',
    steps: [
      'Perímetro: 2 × (base + altura) = 2 × (8 + 5) = 2 × 13 = 26 cm.',
      'Área: base × altura = 8 × 5 = 40 cm².',
      'Verificación: Las unidades del perímetro son lineales (cm) y las del área son cuadradas (cm²). ¡Correcto!',
    ],
    result: 'Perímetro = 26 cm, Área = 40 cm²',
  },
  summary: [
    'Perímetro = borde (unidades lineales).',
    'Área = superficie (unidades cuadradas).',
    'El área del triángulo siempre se divide entre 2.',
    'En el círculo, no confundas el radio (r) con el diámetro (d = 2r).',
  ],
  questionIds: ['mate-l3-q1', 'mate-l3-q2', 'mate-l3-q3', 'mate-l3-q4', 'mate-l3-q5'],
  reviewTips: [
    'Dibuja las figuras y anota las fórmulas al lado antes de resolver.',
    'Memoriza la diferencia entre el perímetro y el área con ejemplos cotidianos (cercar un terreno vs. pintar el piso).',
  ],
};