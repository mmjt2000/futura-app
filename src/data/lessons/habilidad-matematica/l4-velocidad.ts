import type { Lesson } from '../../types';

export const habMatL4: Lesson = {
  id: 'habmat-l4',
  subjectId: 'habilidad-matematica',
  order: 4,
  title: 'Problemas de velocidad y tiempo',
  objective: 'Resolver problemas de encuentro, alcance y velocidad relativa usando la fórmula v = d/t.',
  explanation: [
    'La fórmula básica es v = d/t, donde v es velocidad, d es distancia y t es tiempo. Se puede despejar d = v·t o t = d/v.',
    'En problemas de encuentro (dos objetos van uno hacia el otro), las velocidades se suman: v_total = v1 + v2.',
    'En problemas de alcance (un objeto persigue a otro), las velocidades se restan: v_total = v_más_rápido - v_más_lento.',
    'En problemas con ríos o viento, la velocidad de la corriente/aire se suma o resta a la velocidad del objeto, dependiendo de si va a favor o en contra.',
  ],
  keyConcepts: [
    { term: 'Velocidad relativa', definition: 'La velocidad de un objeto medida desde otro objeto en movimiento.' },
    { term: 'Encuentro', definition: 'Cuando dos objetos que se mueven uno hacia el otro se cruzan.' },
    { term: 'Alcance', definition: 'Cuando un objeto más rápido alcanza a otro más lento.' },
  ],
  workedExample: {
    statement: 'Dos trenes salen de estaciones separadas por 300 km, uno hacia el otro. El tren A viaja a 80 km/h y el tren B a 70 km/h. ¿En cuánto tiempo se encontrarán?',
    steps: [
      'Velocidad total (se acercan) = 80 + 70 = 150 km/h.',
      'Tiempo = distancia / velocidad total = 300 / 150 = 2 horas.',
      'Verificación: En 2 horas, el tren A recorre 80×2 = 160 km; el B recorre 70×2 = 140 km. Suma = 300 km ✓.',
    ],
    result: 'Se encontrarán en 2 horas.',
  },
  summary: [
    'v = d/t. Despeja según lo que busques.',
    'Encuentro: suma las velocidades.',
    'Alcance: resta las velocidades.',
    'Con corriente/viento: suma si va a favor, resta si va en contra.',
    'Verifica siempre que las unidades sean coherentes (km/h con km y h, o m/s con m y s).',
  ],
  questionIds: ['habmat-l4-q1', 'habmat-l4-q2', 'habmat-l4-q3', 'habmat-l4-q4', 'habmat-l4-q5'],
  reviewTips: [
    'Dibuja un diagrama con las distancias y velocidades.',
    'Convierte las unidades si es necesario (1 h = 60 min, 1 km = 1000 m).',
  ],
};