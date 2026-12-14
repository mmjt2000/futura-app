import type { Lesson } from '../../types';

export const geoL8: Lesson = {
  id: 'geo-l8',
  subjectId: 'geografia',
  order: 8,
  title: 'Coordenadas geográficas y localización',
  objective: 'Comprender el sistema de coordenadas geográficas (latitud y longitud) para localizar cualquier punto en la Tierra.',
  explanation: [
    'Las coordenadas geográficas son un sistema de líneas imaginarias que permiten localizar cualquier punto en la superficie terrestre.',
    'Están formadas por dos componentes: la latitud y la longitud.',
    'La latitud mide la distancia angular desde el Ecuador (0°) hacia el Norte o el Sur. Va de 0° a 90°N (hemisferio norte) o 0° a 90°S (hemisferio sur).',
    'La longitud mide la distancia angular desde el Meridiano de Greenwich (0°) hacia el Este o el Oeste. Va de 0° a 180°E o 0° a 180°O.',
    'El Ecuador es la línea imaginaria que divide la Tierra en hemisferio norte y hemisferio sur.',
    'El Meridiano de Greenwich es la línea de referencia para la longitud y los husos horarios.',
    'Las coordenadas se expresan en grados (°), minutos (\') y segundos ("), o en formato decimal.',
    'Ejemplo: Ciudad de México ≈ 19°N, 99°O (19 grados norte, 99 grados oeste).',
  ],
  keyConcepts: [
    { term: 'Latitud', definition: 'Distancia angular desde el Ecuador (0° a 90°N o S).' },
    { term: 'Longitud', definition: 'Distancia angular desde Greenwich (0° a 180°E o O).' },
    { term: 'Ecuador', definition: 'Línea imaginaria que divide la Tierra en hemisferios norte y sur.' },
    { term: 'Meridiano de Greenwich', definition: 'Línea de referencia para la longitud (0°).' },
    { term: 'Hemisferio', definition: 'Cada una de las mitades de la Tierra (norte/sur o este/oeste).' },
    { term: 'Paralelo', definition: 'Línea imaginaria paralela al Ecuador (indica latitud).' },
    { term: 'Meridiano', definition: 'Línea imaginaria que va de polo a polo (indica longitud).' },
  ],
  workedExample: {
    statement: 'Determina las coordenadas del punto II en un mapa con cuadrícula geográfica.',
    steps: [
      'Identifica la línea horizontal (paralelo) más cercana al punto: indica la latitud.',
      'Si está al sur del Ecuador, es latitud sur (S); si está al norte, es latitud norte (N).',
      'Identifica la línea vertical (meridiano) más cercana al punto: indica la longitud.',
      'Si está al este de Greenwich, es longitud este (E); si está al oeste, es longitud oeste (O).',
      'Combina ambos valores: latitud primero, luego longitud.',
    ],
    result: 'Por ejemplo: 10°S, 30°E (10 grados sur, 30 grados este).',
  },
  summary: [
    'Coordenadas geográficas: latitud + longitud.',
    'Latitud: distancia al Ecuador (N o S).',
    'Longitud: distancia a Greenwich (E o O).',
    'Ecuador divide la Tierra en norte y sur.',
    'Greenwich es la referencia para la longitud.',
    'Se expresan en grados, minutos y segundos.',
  ],
  questionIds: ['geo-l8-q1', 'geo-l8-q2', 'geo-l8-q3', 'geo-l8-q4', 'geo-l8-q5'],
  reviewTips: [
    'Recuerda: latitud primero, luego longitud.',
    'El Ecuador = 0° de latitud; Greenwich = 0° de longitud.',
    'Practica leyendo mapas con cuadrícula geográfica.',
  ],
};