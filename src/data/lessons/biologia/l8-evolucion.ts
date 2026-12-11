import type { Lesson } from '../../types';

export const bioL8: Lesson = {
  id: 'bio-l8',
  subjectId: 'biologia',
  order: 8,
  title: 'Evolución y selección natural',
  objective: 'Comprender la teoría de la evolución de Darwin y el mecanismo de la selección natural.',
  explanation: [
    'La evolución es el cambio gradual de las especies a lo largo del tiempo. Fue propuesta por Charles Darwin en su libro "El origen de las especies" (1859).',
    'La selección natural es el mecanismo principal de la evolución. Se basa en tres principios:',
    '1. Variación: Los individuos de una población tienen características diferentes (variabilidad genética).',
    '2. Herencia: Las características se transmiten de padres a hijos.',
    '3. Selección: Los individuos con características más favorables para el ambiente tienen más probabilidades de sobrevivir y reproducirse, transmitiendo esas características a la siguiente generación.',
    'Ejemplo clásico: las polillas de Inglaterra. Antes de la Revolución Industrial, las polillas claras eran más comunes porque se camuflaban en los árboles claros. Con la contaminación, los árboles se oscurecieron, y las polillas oscuras sobrevivieron mejor. La población cambió de color.',
    'La adaptación es el resultado de la selección natural: las especies desarrollan características que les permiten sobrevivir en su entorno.',
    'Importante: la evolución no es un proceso intencional ni dirigido. Ocurre por la supervivencia diferencial de individuos con variaciones favorables.',
  ],
  keyConcepts: [
    { term: 'Evolución', definition: 'Cambio gradual de las especies a lo largo del tiempo.' },
    { term: 'Selección natural', definition: 'Mecanismo por el cual los individuos mejor adaptados sobreviven y se reproducen.' },
    { term: 'Adaptación', definition: 'Característica que mejora la supervivencia en un ambiente.' },
    { term: 'Variabilidad', definition: 'Diferencias entre individuos de una misma especie.' },
    { term: 'Darwin', definition: 'Naturalista que propuso la teoría de la evolución por selección natural.' },
  ],
  workedExample: {
    statement: '¿Por qué las jirafas tienen cuellos largos según la teoría de Darwin?',
    steps: [
      'En una población de jirafas antiguas, había individuos con cuellos más largos y otros con cuellos más cortos.',
      'Las jirafas con cuellos largos podían alcanzar las hojas de los árboles altos y sobrevivían mejor.',
      'Las de cuellos cortos tenían menos acceso al alimento y morían antes de reproducirse.',
      'Con el tiempo, las jirafas de cuello largo transmitieron esa característica a sus descendientes, y la población se volvió de cuello largo.',
    ],
    result: 'La selección natural favoreció a las jirafas con cuellos largos porque tenían mejor acceso al alimento.',
  },
  summary: [
    'Evolución: cambio de las especies a lo largo del tiempo.',
    'Selección natural: los mejor adaptados sobreviven y se reproducen.',
    'Tres principios: variación, herencia y selección.',
    'Darwin propuso la teoría en 1859.',
    'La adaptación es el resultado de la selección natural.',
  ],
  questionIds: ['bio-l8-q1', 'bio-l8-q2', 'bio-l8-q3', 'bio-l8-q4', 'bio-l8-q5'],
  reviewTips: [
    'Memoriza los tres principios de la selección natural.',
    'Estudia el ejemplo de las polillas y las jirafas.',
  ],
};