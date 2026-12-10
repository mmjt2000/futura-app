import type { Lesson } from '../../types';

export const habMatL3: Lesson = {
  id: 'habmat-l3',
  subjectId: 'habilidad-matematica',
  order: 3,
  title: 'Problemas de proporciones y mezclas',
  objective: 'Resolver problemas de mezclas y proporciones usando reglas de tres y ecuaciones lineales.',
  explanation: [
    'Los problemas de mezclas consisten en combinar dos o más sustancias (o precios) para obtener una mezcla final con ciertas características (concentración, precio, etc.).',
    'La clave es plantear una ecuación donde se sumen las "partes" de cada componente. Por ejemplo, si mezclamos una cantidad "x" de una sustancia al 10% con una cantidad "y" de otra al 20%, la cantidad total de soluto será 0.10x + 0.20y.',
    'Si conocemos el total de la mezcla (x + y = total), podemos despejar una variable y sustituir en la ecuación de concentración.',
    'Para problemas de precios, se usa la misma lógica: el costo total es la suma de los costos de cada componente.',
  ],
  keyConcepts: [
    { term: 'Mezcla', definition: 'Combinación de dos o más sustancias para obtener una nueva.' },
    { term: 'Concentración', definition: 'Proporción de soluto en una disolución.' },
    { term: 'Sistema de ecuaciones', definition: 'Conjunto de dos ecuaciones que se resuelven simultáneamente.' },
  ],
  workedExample: {
    statement: 'Un comerciante mezcla 3 kg de café de $10/kg con 2 kg de café de $15/kg. ¿Cuál es el precio por kilogramo de la mezcla?',
    steps: [
      'Costo total = (3 × 10) + (2 × 15) = 30 + 30 = 60.',
      'Cantidad total = 3 + 2 = 5 kg.',
      'Precio por kg = 60 / 5 = $12/kg.',
    ],
    result: '$12 por kg',
  },
  summary: [
    'Suma los costos totales de cada componente.',
    'Suma las cantidades totales.',
    'Divide el costo total entre la cantidad total para obtener el precio medio.',
    'En mezclas con concentración, usa la misma lógica: suma las cantidades de soluto y divide entre el total.',
  ],
  questionIds: ['habmat-l3-q1', 'habmat-l3-q2', 'habmat-l3-q3', 'habmat-l3-q4', 'habmat-l3-q5'],
  reviewTips: [
    'Practica con mezclas de café, pintura o jugos.',
    'Dibuja una tabla con las columnas: componente, cantidad, precio/concentración, total.',
  ],
};