import type { Lesson } from '../../types';

export const histL8: Lesson = {
  id: 'hist-l8',
  subjectId: 'historia',
  order: 8,
  title: 'México contemporáneo: 1968 y TLCAN',
  objective: 'Comprender los principales acontecimientos de la historia reciente de México: el movimiento estudiantil de 1968 y la firma del TLCAN en 1994.',
  explanation: [
    'El movimiento estudiantil de 1968 fue un movimiento social que exigía democracia, libertades políticas y el fin de la represión. Su lema era "¡No queremos olimpiadas, queremos revolución!".',
    'El 2 de octubre de 1968, el gobierno de Gustavo Díaz Ordaz reprimió brutalmente una manifestación en la Plaza de las Tres Culturas, en Tlatelolco. Este evento se conoce como la "Matanza de Tlatelolco" y marcó un punto de inflexión en la historia política de México.',
    'El Tratado de Libre Comercio de América del Norte (TLCAN) entró en vigor el 1 de enero de 1994. Fue firmado por México, Estados Unidos y Canadá, y eliminó las barreras arancelarias entre los tres países.',
    'El TLCAN transformó la economía mexicana: aumentó las exportaciones, pero también generó desigualdad y afectó a algunos sectores (como la agricultura). En 2020, fue reemplazado por el T-MEC (Tratado entre México, Estados Unidos y Canadá).',
    'Otros eventos importantes de la historia contemporánea de México:',
    '• El levantamiento zapatista en Chiapas (1994).',
    '• La alternancia política en el año 2000, cuando el PAN ganó la presidencia, terminando con 71 años de gobierno del PRI.',
    '• La transición hacia la democracia y los desafíos actuales (seguridad, desigualdad, migración).',
  ],
  keyConcepts: [
    { term: 'Movimiento de 1968', definition: 'Movimiento estudiantil que exigía democracia y libertades.' },
    { term: 'Matanza de Tlatelolco', definition: 'Represión del 2 de octubre de 1968 en la Plaza de las Tres Culturas.' },
    { term: 'TLCAN', definition: 'Tratado de Libre Comercio de América del Norte, vigente de 1994 a 2020.' },
    { term: 'Alternancia política', definition: 'Cambio de partido en el poder (año 2000, PAN).' },
  ],
  workedExample: {
    statement: '¿Qué fue el movimiento estudiantil de 1968 en México?',
    steps: [
      'Fue un movimiento social que exigía democracia, libertades políticas y el fin de la represión.',
      'El gobierno de Gustavo Díaz Ordaz reprimió brutalmente una manifestación en Tlatelolco el 2 de octubre de 1968.',
      'Este evento marcó un punto de inflexión en la historia política de México.',
    ],
    result: 'Un movimiento estudiantil que exigía democracia y fue reprimido en Tlatelolco, marcando un antes y un después en la política mexicana.',
  },
  summary: [
    '1968: movimiento estudiantil, matanza de Tlatelolco.',
    'TLCAN: 1994, México-EUA-Canadá, libre comercio.',
    'Año 2000: alternancia política (PAN gana la presidencia).',
    'Desafíos actuales: seguridad, desigualdad, migración.',
  ],
  questionIds: ['hist-l8-q1', 'hist-l8-q2', 'hist-l8-q3', 'hist-l8-q4', 'hist-l8-q5'],
  reviewTips: [
    'Haz una línea del tiempo con 1968, 1994, 2000.',
    'Relaciona los eventos con sus consecuencias.',
  ],
};