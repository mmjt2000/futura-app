import type { Lesson } from '../../types';

export const mateL7: Lesson = {
  id: 'mate-l7',
  subjectId: 'matematicas',
  order: 7,
  title: 'Teorema de Pitágoras',
  objective: 'Aplicar el teorema de Pitágoras para calcular lados desconocidos en triángulos rectángulos.',
  explanation: [
    'Un triángulo rectángulo es aquel que tiene un ángulo de 90° (ángulo recto).',
    'Los lados que forman el ángulo recto se llaman catetos (a y b). El lado opuesto al ángulo recto se llama hipotenusa (c) y es siempre el lado más largo.',
    'El Teorema de Pitágoras establece que: en todo triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos.',
    'Fórmula: c² = a² + b².',
    'Si conocemos dos lados, podemos calcular el tercero. Por ejemplo, si conocemos los catetos, calculamos la hipotenusa: c = √(a² + b²).',
    'Si conocemos la hipotenusa y un cateto, calculamos el otro cateto: a = √(c² - b²).',
    'Este teorema se usa en muchos contextos: calcular distancias, alturas de edificios, diagonales de pantallas, etc.',
  ],
  keyConcepts: [
    { term: 'Triángulo rectángulo', definition: 'Triángulo con un ángulo de 90°.' },
    { term: 'Cateto', definition: 'Lado que forma el ángulo recto (a y b).' },
    { term: 'Hipotenusa', definition: 'Lado opuesto al ángulo recto, el más largo (c).' },
    { term: 'Teorema de Pitágoras', definition: 'c² = a² + b², relación entre los lados de un triángulo rectángulo.' },
  ],
  workedExample: {
    statement: 'Un triángulo rectángulo tiene catetos de 3 cm y 4 cm. ¿Cuánto mide la hipotenusa?',
    steps: [
      'Datos: a = 3, b = 4, c = ?',
      'Fórmula: c² = a² + b²',
      'Sustituimos: c² = 3² + 4² = 9 + 16 = 25',
      'Despejamos: c = √25 = 5',
    ],
    result: 'c = 5 cm',
  },
  summary: [
    'c² = a² + b².',
    'c = √(a² + b²) (hipotenusa).',
    'a = √(c² - b²) (cateto).',
    'La hipotenusa es siempre el lado más largo.',
  ],
  questionIds: ['mate-l7-q1', 'mate-l7-q2', 'mate-l7-q3', 'mate-l7-q4', 'mate-l7-q5'],
  reviewTips: [
    'Memoriza la fórmula c² = a² + b².',
    'Practica con triángulos 3-4-5 y 6-8-10.',
  ],
};