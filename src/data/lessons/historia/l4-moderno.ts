import type { Lesson } from '../../types';

export const histL4: Lesson = {
  id: 'hist-l4',
  subjectId: 'historia',
  order: 4,
  title: 'México moderno (siglos XX y XXI)',
  objective: 'Comprender los principales procesos históricos de México en los siglos XX y XXI, desde la Revolución Mexicana hasta la actualidad.',
  explanation: [
    'La Revolución Mexicana (1910-1920) fue un conflicto armado que buscaba terminar con la dictadura de Porfirio Díaz y lograr justicia social. Figuras clave: Francisco I. Madero, Emiliano Zapata (tierra y libertad) y Pancho Villa.',
    'La Constitución de 1917, promulgada durante la Revolución, es la base del México moderno. Establece derechos sociales como la educación gratuita, la propiedad de la tierra y los derechos laborales.',
    'El siglo XX mexicano estuvo marcado por:',
    '• El periodo post-revolucionario y la creación del PRI (Partido Revolucionario Institucional) en 1929, que gobernó el país durante más de 70 años.',
    '• La expropiación petrolera de 1938 por el presidente Lázaro Cárdenas.',
    '• El "Milagro Mexicano" (1940-1970), periodo de crecimiento económico y urbanización.',
    '• La matanza de Tlatelolco en 1968, un punto de inflexión en la historia social.',
    'En el siglo XXI, México ha vivido:',
    '• La alternancia política en el año 2000, cuando el PAN ganó la presidencia, terminando con la hegemonía del PRI.',
    '• Desafíos actuales: desigualdad, seguridad, migración y cambio climático.',
  ],
  keyConcepts: [
    { term: 'Revolución Mexicana', definition: 'Conflicto armado (1910-1920) que buscaba justicia social y el fin de la dictadura porfirista.' },
    { term: 'Constitución de 1917', definition: 'Ley fundamental de México que establece derechos sociales y políticos.' },
    { term: 'PRI', definition: 'Partido político que gobernó México por más de 70 años (1929-2000).' },
    { term: 'Expropiación petrolera', definition: 'Nacionalización del petróleo en 1938 por Lázaro Cárdenas.' },
  ],
  workedExample: {
    statement: '¿Por qué la Constitución de 1917 es tan importante para el México moderno?',
    steps: [
      'Fue promulgada durante la Revolución Mexicana.',
      'Incluyó por primera vez derechos sociales (educación, tierra, trabajo).',
      'Estableció el marco legal que sigue vigente en la actualidad (con reformas).',
    ],
    result: 'Es la base legal del México moderno porque estableció los derechos sociales y la organización política del país.',
  },
  summary: [
    'Revolución Mexicana: 1910-1920, Madero, Zapata, Villa.',
    'Constitución de 1917: base del México moderno.',
    'PRI: gobernó de 1929 a 2000.',
    'Expropiación petrolera: 1938, Lázaro Cárdenas.',
    'Alternancia política: año 2000 (PAN gana la presidencia).',
  ],
  questionIds: ['hist-l4-q1', 'hist-l4-q2', 'hist-l4-q3', 'hist-l4-q4', 'hist-l4-q5'],
  reviewTips: [
    'Haz una línea del tiempo con los presidentes y eventos clave del siglo XX.',
    'Relaciona los procesos históricos con los desafíos actuales de México.',
  ],
};