import type { Lesson } from '../../types';

export const bioL7: Lesson = {
  id: 'bio-l7',
  subjectId: 'biologia',
  order: 7,
  title: 'División celular: mitosis y meiosis',
  objective: 'Diferenciar los procesos de mitosis y meiosis, y comprender su importancia en el crecimiento y la reproducción.',
  explanation: [
    'La división celular es el proceso mediante el cual una célula madre se divide para formar células hijas.',
    'Existen dos tipos principales: mitosis y meiosis.',
    'Mitosis:',
    '• Ocurre en células somáticas (todas las células del cuerpo excepto las reproductoras).',
    '• Produce 2 células hijas idénticas a la célula madre (mismo número de cromosomas).',
    '• Su función es el crecimiento, la reparación de tejidos y la reproducción asexual.',
    '• Tiene 4 fases: profase, metafase, anafase y telofase.',
    'Meiosis:',
    '• Ocurre en células germinales (las que producen gametos: óvulos y espermatozoides).',
    '• Produce 4 células hijas con la mitad de cromosomas (haploides) que la célula madre.',
    '• Su función es la reproducción sexual, generando variabilidad genética.',
    '• Tiene dos divisiones sucesivas: meiosis I y meiosis II.',
    'Diferencia clave: la mitosis produce células idénticas (2n → 2n); la meiosis produce células con la mitad de cromosomas (2n → n) y con variabilidad genética.',
    'Importancia de la meiosis: permite la mezcla de material genético de los progenitores, lo que genera diversidad en la descendencia.',
  ],
  keyConcepts: [
    { term: 'Mitosis', definition: 'División celular que produce 2 células idénticas (crecimiento y reparación).' },
    { term: 'Meiosis', definition: 'División celular que produce 4 células haploides (gametos).' },
    { term: 'Célula somática', definition: 'Célula del cuerpo, no reproductora.' },
    { term: 'Gameto', definition: 'Célula reproductora (óvulo o espermatozoide).' },
    { term: 'Haploide', definition: 'Célula con la mitad del número de cromosomas (n).' },
    { term: 'Diploide', definition: 'Célula con el número completo de cromosomas (2n).' },
  ],
  workedExample: {
    statement: '¿Cuál es la diferencia principal entre mitosis y meiosis?',
    steps: [
      'La mitosis produce 2 células idénticas a la madre (diploides).',
      'La meiosis produce 4 células con la mitad de cromosomas (haploides).',
      'La mitosis se usa para crecer y reparar tejidos; la meiosis, para producir gametos.',
    ],
    result: 'Mitosis: 2 células idénticas (2n). Meiosis: 4 células haploides (n).',
  },
  summary: [
    'Mitosis: 2 células idénticas, mismo número de cromosomas.',
    'Meiosis: 4 células haploides, mitad de cromosomas.',
    'Mitosis = crecimiento y reparación.',
    'Meiosis = reproducción sexual y variabilidad.',
  ],
  questionIds: ['bio-l7-q1', 'bio-l7-q2', 'bio-l7-q3', 'bio-l7-q4', 'bio-l7-q5'],
  reviewTips: [
    'Haz una tabla comparativa entre mitosis y meiosis.',
    'Memoriza las fases de cada proceso.',
  ],
};