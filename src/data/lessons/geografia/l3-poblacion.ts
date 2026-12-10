import type { Lesson } from '../../types';

export const geoL3: Lesson = {
  id: 'geo-l3',
  subjectId: 'geografia',
  order: 3,
  title: 'Población y migración',
  objective: 'Comprender los conceptos de densidad de población, crecimiento demográfico y los tipos de migración.',
  explanation: [
    'La población es el conjunto de personas que habitan un territorio. Su estudio es fundamental para entender la economía y la sociedad.',
    'Densidad de población: Es el número de habitantes por unidad de superficie (generalmente por km²). Se calcula dividiendo la población total entre el área del territorio. Las zonas urbanas tienen alta densidad; las rurales, baja.',
    'Crecimiento demográfico: Es el aumento de la población en un periodo. Depende de la tasa de natalidad, la tasa de mortalidad y la migración.',
    'Migración: Es el desplazamiento de personas de un lugar a otro. Puede ser:',
    '• Emigración: Salir de un lugar para ir a otro (ej. mexicanos que se van a EE.UU.).',
    '• Inmigración: Llegar a un lugar desde otro (ej. personas que llegan a México).',
    '• Migración interna: Dentro del mismo país (campo a ciudad).',
    '• Migración externa: Entre países.',
    'Causas de la migración: económicas (buscar trabajo), políticas (persecución), sociales (reunificación familiar) o ambientales (desastres naturales).',
  ],
  keyConcepts: [
    { term: 'Densidad de población', definition: 'Número de habitantes por km².' },
    { term: 'Crecimiento demográfico', definition: 'Aumento de la población en un periodo.' },
    { term: 'Emigración', definition: 'Salida de personas de un lugar para establecerse en otro.' },
    { term: 'Inmigración', definition: 'Llegada de personas a un lugar desde otro.' },
  ],
  workedExample: {
    statement: 'Una ciudad tiene 500,000 habitantes y una superficie de 250 km². ¿Cuál es su densidad de población?',
    steps: [
      'Densidad = Población total / Superficie.',
      'Densidad = 500,000 / 250 = 2,000.',
      'Resultado: 2,000 habitantes por km².',
    ],
    result: '2,000 hab/km²',
  },
  summary: [
    'Densidad = población / superficie.',
    'Crecimiento demográfico = natalidad - mortalidad + migración.',
    'Emigración: salir. Inmigración: llegar.',
    'Migración interna: dentro del país. Externa: entre países.',
    'Causas: económicas, políticas, sociales y ambientales.',
  ],
  questionIds: ['geo-l3-q1', 'geo-l3-q2', 'geo-l3-q3', 'geo-l3-q4', 'geo-l3-q5'],
  reviewTips: [
    'Calcula la densidad de población de tu ciudad.',
    'Reflexiona sobre las causas y consecuencias de la migración en México.',
  ],
};