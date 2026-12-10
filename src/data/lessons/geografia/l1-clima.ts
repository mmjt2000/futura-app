import type { Lesson } from '../../types';
export const geoL1: Lesson = {
  id: 'geo-l1', subjectId: 'geografia', order: 1,
  title: 'Elementos y factores del clima',
  objective: 'Diferenciar clima de tiempo atmosférico y reconocer los factores que modifican el clima.',
  explanation: [
    'El tiempo atmosférico es el estado de la atmósfera en un momento y lugar específico (ej. lluvia hoy).',
    'El clima es el promedio de las condiciones atmosféricas durante un largo periodo (ej. clima tropical).',
    'Factores del clima: latitud (distancia al ecuador), altitud (altura), cercanía al mar y corrientes marinas.',
  ],
  keyConcepts: [{ term: 'Clima', definition: 'Promedio del tiempo atmosférico a largo plazo.' }, { term: 'Latitud', definition: 'Distancia de un punto al ecuador; afecta la temperatura.' }],
  workedExample: { statement: '¿Por qué hace más frío en las montañas que en el nivel del mar?', steps: ['A mayor altitud, la presión atmosférica disminuye.', 'El aire se expande y se enfría.', 'Por eso la temperatura baja con la altitud.'], result: 'Por la altitud.' },
  summary: ['Tiempo = corto plazo. Clima = largo plazo. Factores = latitud, altitud, agua.'],
  questionIds: ['geo-l1-q1', 'geo-l1-q2', 'geo-l1-q3', 'geo-l1-q4', 'geo-l1-q5'], reviewTips: ['Diferencia claramente "hoy llueve" (tiempo) de "clima tropical" (clima).'],
};