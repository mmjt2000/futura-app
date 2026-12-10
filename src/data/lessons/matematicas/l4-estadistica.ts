import type { Lesson } from '../../types';

export const mateL4: Lesson = {
  id: 'mate-l4',
  subjectId: 'matematicas',
  order: 4,
  title: 'Estadística y probabilidad básica',
  objective: 'Calcular la media (promedio), la moda y la mediana de un conjunto de datos, y determinar la probabilidad simple de un evento.',
  explanation: [
    'La estadística nos ayuda a resumir y entender conjuntos de datos. Las tres medidas más comunes son:',
    '• Media (promedio): Se suman todos los datos y se dividen entre el número total de datos.',
    '• Moda: Es el dato que más se repite (el que tiene mayor frecuencia).',
    '• Mediana: Es el valor central cuando los datos están ordenados de menor a mayor. Si hay dos valores centrales (número par de datos), se saca el promedio de ambos.',
    'La probabilidad mide la posibilidad de que ocurra un evento. Se calcula como: Probabilidad = (Casos favorables) / (Casos totales posibles).',
    'El resultado de una probabilidad siempre está entre 0 (imposible) y 1 (seguro), o entre 0% y 100%.',
  ],
  keyConcepts: [
    { term: 'Media', definition: 'El promedio aritmético de un conjunto de datos.' },
    { term: 'Moda', definition: 'El valor que aparece con más frecuencia en un conjunto de datos.' },
    { term: 'Mediana', definition: 'El valor que se encuentra en el centro de un conjunto de datos ordenados.' },
    { term: 'Probabilidad', definition: 'La medida de la certeza de que ocurra un evento.' },
  ],
  workedExample: {
    statement: 'En un salón de clases, las calificaciones de 5 alumnos son: 7, 8, 8, 9, 10. Calcula la media, la moda y la mediana.',
    steps: [
      'Media: Sumamos todas las calificaciones (7 + 8 + 8 + 9 + 10 = 42) y dividimos entre 5 (total de alumnos): 42 / 5 = 8.4.',
      'Moda: La calificación que más se repite es el 8 (aparece dos veces).',
      'Mediana: Ya están ordenados (7, 8, 8, 9, 10). El número central (el tercero) es el 8.',
    ],
    result: 'Media = 8.4, Moda = 8, Mediana = 8',
  },
  summary: [
    'Media = Suma de datos / número de datos.',
    'Moda = El dato más frecuente.',
    'Mediana = El dato central (con datos ordenados).',
    'Probabilidad = Casos favorables / Casos totales.',
  ],
  questionIds: ['mate-l4-q1', 'mate-l4-q2', 'mate-l4-q3', 'mate-l4-q4', 'mate-l4-q5'],
  reviewTips: [
    'Siempre ordena los datos antes de buscar la mediana.',
    'Recuerda que la media, moda y mediana pueden ser diferentes (o iguales, como en el ejemplo).',
    'Para la probabilidad, asegúrate de que el numerador (favorables) sea menor o igual al denominador (totales).',
  ],
};