import type { Lesson } from '../../types';

export const geoL2: Lesson = {
  id: 'geo-l2',
  subjectId: 'geografia',
  order: 2,
  title: 'Relieve y placas tectónicas',
  objective: 'Comprender la formación del relieve terrestre a partir del movimiento de las placas tectónicas y reconocer las principales formas del relieve.',
  explanation: [
    'El relieve es el conjunto de formas que tiene la superficie terrestre (montañas, valles, llanuras, mesetas).',
    'La teoría de la tectónica de placas explica que la corteza terrestre está fragmentada en grandes placas que flotan sobre el manto y se mueven lentamente.',
    'Los movimientos de las placas pueden ser:',
    '• Convergentes (se chocan): Forman montañas y volcanes (ej. la Cordillera de los Andes, el Eje Neovolcánico en México).',
    '• Divergentes (se separan): Forman dorsales oceánicas y nuevos fondos marinos.',
    '• Transformantes (se deslizan): Provocan fallas y terremotos (ej. Falla de San Andrés).',
    'México se ubica en una zona de alta actividad sísmica y volcánica debido a la interacción de las placas de Norteamérica, del Pacífico, de Cocos y del Caribe.',
    'Principales formas del relieve:',
    '• Montañas: Elevaciones de gran altura (ej. Popocatépetl).',
    '• Mesetas: Zonas elevadas y planas (ej. Altiplano Mexicano).',
    '• Llanuras: Zonas bajas y planas (ej. Llanura Costera del Golfo).',
    '• Valles: Depresiones entre montañas.',
  ],
  keyConcepts: [
    { term: 'Relieve', definition: 'Conjunto de formas de la superficie terrestre (montañas, valles, llanuras).' },
    { term: 'Placa tectónica', definition: 'Fragmento de la corteza terrestre que se mueve sobre el manto.' },
    { term: 'Sismo', definition: 'Movimiento brusco de la corteza terrestre por la liberación de energía.' },
    { term: 'Volcán', definition: 'Abertura en la corteza por donde sale magma.' },
  ],
  workedExample: {
    statement: '¿Por qué México es un país con alta actividad sísmica y volcánica?',
    steps: [
      'México se encuentra en el límite de varias placas tectónicas (Norteamérica, Pacífico, Cocos y Caribe).',
      'El movimiento de estas placas genera fricción y acumulación de energía.',
      'Cuando la energía se libera, se producen sismos y erupciones volcánicas.',
    ],
    result: 'Debido a su ubicación en el límite de varias placas tectónicas.',
  },
  summary: [
    'Relieve = formas de la superficie (montañas, mesetas, llanuras, valles).',
    'Placas tectónicas: fragmentos de la corteza que se mueven.',
    'Convergentes: forman montañas y volcanes.',
    'Divergentes: forman dorsales oceánicas.',
    'Transformantes: causan fallas y terremotos.',
    'México tiene alta actividad sísmica por sus placas.',
  ],
  questionIds: ['geo-l2-q1', 'geo-l2-q2', 'geo-l2-q3', 'geo-l2-q4', 'geo-l2-q5'],
  reviewTips: [
    'Dibuja un mapa de las placas tectónicas de México.',
    'Identifica las principales formas del relieve en tu región.',
  ],
};