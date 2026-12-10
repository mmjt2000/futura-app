import type { Lesson } from '../../types';

export const habVerL4: Lesson = {
  id: 'habver-l4',
  subjectId: 'habilidad-verbal',
  order: 4,
  title: 'Analogías verbales avanzadas: tipos de relación',
  objective: 'Identificar los principales tipos de relación en las analogías (causa-efecto, parte-todo, sinónimos, antónimos, objeto-función, etc.).',
  explanation: [
    'Una analogía es una relación de semejanza entre dos pares de palabras. Para resolverlas, primero identificamos la relación en el primer par y luego aplicamos la misma relación al segundo par.',
    'Tipos de relación más comunes:',
    '• Sinónimos: "Feliz" es a "contento" como "triste" es a "melancólico".',
    '• Antónimos: "Día" es a "noche" como "blanco" es a "negro".',
    '• Causa-efecto: "Lluvia" es a "inundación" como "fuego" es a "ceniza".',
    '• Parte-todo: "Rueda" es a "coche" como "ala" es a "avión".',
    '• Objeto-función: "Cuchillo" es a "cortar" como "pluma" es a "escribir".',
    '• Materia-prima: "Madera" es a "mesa" como "harina" es a "pan".',
    '• Intensidad: "Brisa" es a "huracán" como "susurro" es a "grito".',
  ],
  keyConcepts: [
    { term: 'Analogía', definition: 'Relación de semejanza entre dos pares de palabras.' },
    { term: 'Relación causa-efecto', definition: 'Una cosa provoca la otra (ej. lluvia → inundación).' },
    { term: 'Relación parte-todo', definition: 'Una cosa es parte de la otra (ej. rueda → coche).' },
    { term: 'Relación objeto-función', definition: 'Un objeto sirve para hacer algo (ej. cuchillo → cortar).' },
  ],
  workedExample: {
    statement: 'Completa la analogía: "Libro es a leer como música es a..."',
    steps: [
      'Relación: objeto y su acción principal.',
      'Un libro se lee.',
      'La música se escucha.',
      'Resultado: escuchar.',
    ],
    result: 'escuchar',
  },
  summary: [
    'Identifica la relación en el primer par.',
    'Aplica la misma relación al segundo par.',
    'Los tipos más comunes son: sinónimos, antónimos, causa-efecto, parte-todo, objeto-función.',
  ],
  questionIds: ['habver-l4-q1', 'habver-l4-q2', 'habver-l4-q3', 'habver-l4-q4', 'habver-l4-q5'],
  reviewTips: [
    'Practica con analogías de la vida cotidiana.',
    'Haz una tabla con los tipos de relación y ejemplos.',
  ],
};