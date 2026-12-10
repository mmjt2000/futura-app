import type { Lesson } from '../../types';

export const espL2: Lesson = {
  id: 'esp-l2',
  subjectId: 'espanol',
  order: 2,
  title: 'Gramática y ortografía: acentuación y puntuación',
  objective: 'Clasificar palabras según su acentuación (agudas, graves, esdrújulas) y aplicar correctamente las reglas de puntuación.',
  explanation: [
    'En español, todas las palabras tienen una sílaba tónica (la que se pronuncia con más fuerza), pero no todas llevan tilde (acento escrito).',
    'Reglas de acentuación:',
    '• Agudas: La sílaba tónica es la última. Llevan tilde si terminan en vocal, "n" o "s". Ej: canción, café, compás.',
    '• Graves (o llanas): La sílaba tónica es la penúltima. Llevan tilde si NO terminan en vocal, "n" o "s". Ej: árbol, lápiz, fácil.',
    '• Esdrújulas: La sílaba tónica es la antepenúltima. Siempre llevan tilde. Ej: música, teléfono, rápido.',
    'Puntuación: La coma (,) separa elementos en una lista o introduce una pausa breve. El punto (.) cierra una oración. El punto y coma (;) separa oraciones relacionadas.',
  ],
  keyConcepts: [
    { term: 'Sílaba tónica', definition: 'La sílaba que se pronuncia con mayor intensidad.' },
    { term: 'Tilde', definition: 'El acento escrito (la rayita sobre la vocal).' },
    { term: 'Aguda', definition: 'Palabra con la sílaba tónica en la última posición.' },
    { term: 'Grave', definition: 'Palabra con la sílaba tónica en la penúltima posición.' },
    { term: 'Esdrújula', definition: 'Palabra con la sílaba tónica en la antepenúltima posición.' },
  ],
  workedExample: {
    statement: '¿Por qué "árbol" lleva tilde y "flor" no?',
    steps: [
      'Identificamos la sílaba tónica: ÁR-bol (grave).',
      'La regla de las graves dice: llevan tilde si NO terminan en vocal, n o s.',
      '"Árbol" termina en "l", por lo que cumple la regla y lleva tilde.',
      '"Flor" es aguda (flor) y termina en "r", por lo que NO lleva tilde.',
    ],
    result: 'Árbol lleva tilde por ser grave terminada en "l". Flor no lleva tilde por ser aguda terminada en "r".',
  },
  summary: [
    'Agudas: tilde si terminan en vocal, n o s.',
    'Graves: tilde si terminan en cualquier otra consonante.',
    'Esdrújulas: siempre tilde.',
    'La coma separa, el punto cierra, el punto y coma conecta.',
  ],
  questionIds: ['esp-l2-q1', 'esp-l2-q2', 'esp-l2-q3', 'esp-l2-q4', 'esp-l2-q5'],
  reviewTips: [
    'Separa las palabras en sílabas y marca la tónica.',
    'Practica con listas de palabras agudas, graves y esdrújulas.',
  ],
};