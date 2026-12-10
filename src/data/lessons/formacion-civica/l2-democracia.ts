import type { Lesson } from '../../types';

export const civL2: Lesson = {
  id: 'civ-l2',
  subjectId: 'formacion-civica',
  order: 2,
  title: 'Democracia y participación ciudadana',
  objective: 'Comprender el concepto de democracia, sus principios y los mecanismos de participación ciudadana en México.',
  explanation: [
    'La democracia es una forma de gobierno en la que el poder reside en el pueblo. Se basa en principios como la igualdad, la libertad, la justicia y el respeto a los derechos humanos.',
    'Existen dos tipos principales de democracia:',
    '• Democracia directa: El pueblo toma las decisiones directamente (ej. plebiscito, referéndum).',
    '• Democracia representativa: El pueblo elige a sus representantes (diputados, senadores, presidente) para que tomen decisiones en su nombre.',
    'México es una república democrática, representativa y federal. El voto es un derecho y una responsabilidad ciudadana.',
    'Mecanismos de participación ciudadana en México:',
    '• Voto: Elegir a los gobernantes.',
    '• Plebiscito: Consulta al pueblo sobre una decisión política.',
    '• Referéndum: Consulta para aprobar o rechazar una ley.',
    '• Iniciativa ciudadana: Propuesta de ley presentada por los ciudadanos.',
    '• Consulta popular: Mecanismo para que la ciudadanía opine sobre temas de interés público.',
    'La participación ciudadana no se limita al voto: también incluye participar en organizaciones sociales, exigir transparencia y rendición de cuentas, y respetar las leyes.',
  ],
  keyConcepts: [
    { term: 'Democracia', definition: 'Forma de gobierno en la que el poder reside en el pueblo.' },
    { term: 'Democracia representativa', definition: 'El pueblo elige representantes para que tomen decisiones.' },
    { term: 'Plebiscito', definition: 'Consulta al pueblo sobre una decisión política.' },
    { term: 'Referéndum', definition: 'Consulta para aprobar o rechazar una ley.' },
  ],
  workedExample: {
    statement: '¿Cuál es la diferencia entre democracia directa y representativa?',
    steps: [
      'En la democracia directa, el pueblo decide directamente (ej. referéndum).',
      'En la representativa, el pueblo elige a representantes que deciden por él (ej. elección de presidente).',
      'México combina ambas: elegimos representantes, pero también existen mecanismos de consulta directa.',
    ],
    result: 'En la directa el pueblo decide; en la representativa, elige a quienes deciden.',
  },
  summary: [
    'Democracia = poder del pueblo.',
    'Representativa: elegimos representantes.',
    'Directa: el pueblo decide directamente.',
    'Mecanismos: voto, plebiscito, referéndum, iniciativa ciudadana.',
    'Participación no es solo votar: también es involucrarse y exigir transparencia.',
  ],
  questionIds: ['civ-l2-q1', 'civ-l2-q2', 'civ-l2-q3', 'civ-l2-q4', 'civ-l2-q5'],
  reviewTips: [
    'Identifica ejemplos de democracia directa y representativa en tu entorno.',
    'Investiga los mecanismos de participación ciudadana en tu municipio.',
  ],
};