import type { Lesson } from '../../types';

export const geoL6: Lesson = {
  id: 'geo-l6',
  subjectId: 'geografia',
  order: 6,
  title: 'Regiones naturales de México',
  objective: 'Identificar las principales regiones naturales de México (selva húmeda, selva seca, desierto, bosque, matorral) y sus características.',
  explanation: [
    'México es un país megadiverso, con una gran variedad de climas y ecosistemas. Las principales regiones naturales son:',
    '• Selva húmeda: Clima cálido y húmedo, con lluvias abundantes todo el año. Gran biodiversidad. Se encuentra en Chiapas, Tabasco, sur de Veracruz y Península de Yucatán.',
    '• Selva seca: Clima cálido con estación seca y lluviosa. Vegetación adaptada a la sequía. Se encuentra en la costa del Pacífico (Sinaloa, Jalisco, Oaxaca).',
    '• Desierto: Clima seco, con temperaturas extremas y escasa vegetación (cactus, matorrales). Se encuentra en Sonora, Chihuahua y Baja California.',
    '• Bosque: Clima templado o frío, con árboles de coníferas (pinos, abetos) o encinos. Se encuentra en las zonas montañosas (Sierra Madre).',
    '• Matorral: Clima semiárido, con arbustos y vegetación baja. Se encuentra en el norte y centro del país.',
    '• Pastizal: Clima semiárido, con hierbas y pastos. Se encuentra en el norte (Chihuahua, Coahuila).',
    'La altitud, la latitud y la cercanía al mar influyen en el tipo de región natural.',
    'México es uno de los países con mayor biodiversidad del mundo, gracias a su variedad de ecosistemas.',
  ],
  keyConcepts: [
    { term: 'Selva húmeda', definition: 'Ecosistema cálido y húmedo con gran biodiversidad.' },
    { term: 'Desierto', definition: 'Ecosistema seco con escasa vegetación.' },
    { term: 'Bosque', definition: 'Ecosistema con árboles de coníferas o encinos.' },
    { term: 'Biodiversidad', definition: 'Variedad de especies en un ecosistema.' },
    { term: 'Región natural', definition: 'Zona con características climáticas y de vegetación similares.' },
  ],
  workedExample: {
    statement: '¿Cuál es la diferencia entre una selva húmeda y una selva seca?',
    steps: [
      'La selva húmeda tiene lluvias abundantes todo el año y vegetación exuberante.',
      'La selva seca tiene una estación seca y otra lluviosa, con vegetación adaptada a la sequía.',
      'Ambas son cálidas, pero la cantidad de lluvia marca la diferencia.',
    ],
    result: 'La selva húmeda tiene lluvias todo el año; la selva seca tiene una estación seca marcada.',
  },
  summary: [
    'Selva húmeda: cálida y húmeda, gran biodiversidad.',
    'Selva seca: cálida con estación seca.',
    'Desierto: seco, con cactus y matorrales.',
    'Bosque: templado/frío, con coníferas.',
    'Matorral: semiárido, con arbustos.',
    'México es megadiverso por su variedad de ecosistemas.',
  ],
  questionIds: ['geo-l6-q1', 'geo-l6-q2', 'geo-l6-q3', 'geo-l6-q4', 'geo-l6-q5'],
  reviewTips: [
    'Asocia cada región natural con un clima y una vegetación.',
    'Identifica la región natural de tu estado.',
  ],
};