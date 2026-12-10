import type { Lesson } from '../../types';

export const bioL1: Lesson = {
  id: 'bio-l1',
  subjectId: 'biologia',
  order: 1,
  title: 'La célula: estructura y funciones básicas',
  objective: 'Identificar las partes principales de la célula y relacionarlas con sus funciones, distinguiendo células procariotas y eucariotas.',
  explanation: [
    'La célula es la unidad estructural y funcional de los seres vivos.',
    'Toda célula tiene membrana plasmática, citoplasma y material genético (ADN).',
    'Las células procariotas (bacterias) no tienen núcleo definido. Las eucariotas (animales, plantas) sí tienen núcleo.',
    'Las mitocondrias producen energía (ATP). Los cloroplastos (solo en plantas) realizan la fotosíntesis.',
  ],
  keyConcepts: [
    { term: 'Membrana plasmática', definition: 'Barrera selectiva que regula el intercambio de sustancias.' },
    { term: 'Núcleo', definition: 'Organelo que contiene el ADN en eucariotas.' },
    { term: 'Mitocondria', definition: 'Organelo donde ocurre la respiración celular y se produce ATP.' },
    { term: 'Cloroplasto', definition: 'Organelo vegetal donde ocurre la fotosíntesis.' },
  ],
  workedExample: {
    statement: 'Una célula tiene pared celular, cloroplastos y núcleo. ¿De qué tipo de célula se trata?',
    steps: [
      'Presencia de núcleo → es eucariota.',
      'Pared celular y cloroplastos → estructuras típicas de células vegetales.',
      'Conclusión: es una célula vegetal eucariota.',
    ],
    result: 'Célula vegetal eucariota.',
  },
  summary: [
    'Célula = unidad estructural y funcional de la vida.',
    'Procariota: sin núcleo. Eucariota: con núcleo.',
    'Mitocondria → energía. Cloroplasto → fotosíntesis.',
  ],
  questionIds: ['bio-l1-q1', 'bio-l1-q2', 'bio-l1-q3', 'bio-l1-q4', 'bio-l1-q5'],
  reviewTips: [
    'Dibuja una célula animal y una vegetal y rotula 5 organelos.',
  ],
};