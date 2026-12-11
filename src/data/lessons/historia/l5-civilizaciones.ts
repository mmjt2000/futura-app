import type { Lesson } from '../../types';

export const histL5: Lesson = {
  id: 'hist-l5',
  subjectId: 'historia',
  order: 5,
  title: 'Civilizaciones antiguas: Egipto, Mesopotamia, Grecia y Roma',
  objective: 'Identificar las principales civilizaciones antiguas y sus aportes a la humanidad.',
  explanation: [
    'Las civilizaciones antiguas surgieron a orillas de grandes ríos, lo que permitió la agricultura y el desarrollo de ciudades.',
    'Mesopotamia (entre los ríos Tigris y Éufrates): Considerada la "cuna de la civilización". Inventaron la escritura cuneiforme y el Código de Hammurabi.',
    'Egipto (a orillas del Nilo): Destacó por sus pirámides, faraones y avanzados conocimientos en medicina y astronomía.',
    'Grecia: Cuna de la democracia (Atenas), la filosofía (Sócrates, Platón, Aristóteles) y los Juegos Olímpicos.',
    'Roma: Gran imperio que dominó el Mediterráneo. Aportó el derecho romano, el latín y obras de ingeniería (acueductos, calzadas).',
    'Estas civilizaciones sentaron las bases de la cultura occidental: política, filosofía, arte y ciencia.',
  ],
  keyConcepts: [
    { term: 'Mesopotamia', definition: 'Civilización antigua entre los ríos Tigris y Éufrates; inventó la escritura.' },
    { term: 'Egipto', definition: 'Civilización del Nilo; famosa por sus pirámides y faraones.' },
    { term: 'Democracia', definition: 'Sistema de gobierno originado en Atenas (Grecia).' },
    { term: 'Derecho romano', definition: 'Sistema legal creado por Roma que influyó en las leyes modernas.' },
  ],
  workedExample: {
    statement: '¿Cuál fue el principal aporte de la civilización griega a la política moderna?',
    steps: [
      'Grecia es conocida por sus aportes en filosofía, arte y ciencia.',
      'En política, Atenas desarrolló la democracia directa.',
      'Los ciudadanos (hombres libres) votaban directamente en las asambleas.',
    ],
    result: 'La democracia, sistema de gobierno que aún se usa en muchos países.',
  },
  summary: [
    'Mesopotamia: escritura y Código de Hammurabi.',
    'Egipto: pirámides y faraones.',
    'Grecia: democracia y filosofía.',
    'Roma: derecho romano e ingeniería.',
  ],
  questionIds: ['hist-l5-q1', 'hist-l5-q2', 'hist-l5-q3', 'hist-l5-q4', 'hist-l5-q5'],
  reviewTips: [
    'Haz una tabla con las 4 civilizaciones y sus aportes.',
    'Relaciona cada civilización con un río (Nilo, Tigris, Éufrates).',
  ],
};