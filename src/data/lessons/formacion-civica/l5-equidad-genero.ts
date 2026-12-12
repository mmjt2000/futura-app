import type { Lesson } from '../../types';

export const civL5: Lesson = {
  id: 'civ-l5',
  subjectId: 'formacion-civica',
  order: 5,
  title: 'Equidad de género y derechos humanos',
  objective: 'Comprender el concepto de equidad de género, identificar situaciones de desigualdad y proponer acciones para promoverla.',
  explanation: [
    'La equidad de género es la justicia en el trato de mujeres y hombres, considerando sus necesidades específicas. Busca compensar las desventajas históricas para lograr una igualdad real de oportunidades.',
    'No es lo mismo que igualdad: la igualdad significa que todos tengan los mismos derechos, mientras que la equidad reconoce que algunos grupos necesitan un trato diferenciado para alcanzar esa igualdad.',
    'Ejemplos de acciones que promueven la equidad de género:',
    '• Fomentar que tanto niños como niñas participen en todas las materias y deportes por igual.',
    '• Eliminar los estereotipos de género en los libros de texto y en los medios de comunicación.',
    '• Promover la participación de las mujeres en puestos de liderazgo y en carreras científicas.',
    '• Garantizar la igualdad salarial entre hombres y mujeres.',
    'Los estereotipos de género son ideas preconcebidas sobre cómo deben ser o comportarse los hombres y las mujeres. Pueden limitar las oportunidades de las personas.',
    'La equidad de género es un derecho humano fundamental y está reconocida en la Constitución Mexicana y en tratados internacionales.',
  ],
  keyConcepts: [
    { term: 'Equidad de género', definition: 'Justicia en el trato, considerando las necesidades específicas de cada género.' },
    { term: 'Igualdad', definition: 'Mismos derechos para todos.' },
    { term: 'Estereotipo de género', definition: 'Idea preconcebida sobre cómo deben ser hombres y mujeres.' },
    { term: 'Derechos humanos', definition: 'Garantías inherentes a todas las personas.' },
  ],
  workedExample: {
    statement: '¿Cuál es la diferencia entre igualdad y equidad de género?',
    steps: [
      'Igualdad: todos tienen los mismos derechos y oportunidades.',
      'Equidad: se reconoce que algunos grupos han sido históricamente desfavorecidos y necesitan un trato diferenciado para alcanzar la igualdad.',
      'Ejemplo: dar becas a niñas para estudiar carreras científicas es una medida de equidad para compensar la brecha de género.',
    ],
    result: 'Igualdad = mismos derechos. Equidad = trato justo según las necesidades.',
  },
  summary: [
    'Equidad de género = justicia en el trato.',
    'Igualdad = mismos derechos.',
    'Los estereotipos limitan oportunidades.',
    'Acciones: promover participación, eliminar estereotipos, igualdad salarial.',
    'La equidad es un derecho humano.',
  ],
  questionIds: ['civ-l5-q1', 'civ-l5-q2', 'civ-l5-q3', 'civ-l5-q4', 'civ-l5-q5'],
  reviewTips: [
    'Reflexiona sobre situaciones cotidianas de desigualdad de género.',
    'Identifica estereotipos en los medios de comunicación.',
  ],
};