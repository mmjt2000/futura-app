import type { Lesson } from '../../types';

export const geoL5: Lesson = {
  id: 'geo-l5',
  subjectId: 'geografia',
  order: 5,
  title: 'Husos horarios y coordenadas geográficas',
  objective: 'Comprender qué son los husos horarios, cómo se calculan y su relación con la longitud terrestre.',
  explanation: [
    'La Tierra gira sobre su eje una vez cada 24 horas. Por eso, el Sol ilumina diferentes partes del planeta a distintas horas.',
    'Para organizar el tiempo, la Tierra se dividió en 24 husos horarios (zonas), cada uno de 15° de longitud. Cada huso representa 1 hora de diferencia.',
    'El meridiano de Greenwich (0° de longitud) es el punto de referencia. Los husos al este de Greenwich tienen horas adelantadas (+1, +2, etc.), y los del oeste tienen horas atrasadas (-1, -2, etc.).',
    'México se encuentra en varios husos horarios: la mayor parte del país está en el huso -6 (UTC-6), Baja California en -8 (UTC-8), y otras regiones en -7.',
    'Fórmula para calcular la hora en otro lugar: Hora destino = Hora origen + (Huso destino - Huso origen).',
    'Ejemplo: Si en México (UTC-6) son las 12:00, en España (UTC+1) serán las 19:00, porque hay 7 horas de diferencia (12 + 7 = 19).',
    'La latitud y la longitud son coordenadas geográficas: la latitud mide la distancia al ecuador (Norte/Sur), y la longitud mide la distancia al meridiano de Greenwich (Este/Oeste).',
  ],
  keyConcepts: [
    { term: 'Huso horario', definition: 'Zona de 15° de longitud que comparte la misma hora.' },
    { term: 'Meridiano de Greenwich', definition: 'Línea de 0° de longitud, referencia para los husos horarios.' },
    { term: 'Longitud', definition: 'Distancia angular al este o al oeste del meridiano de Greenwich.' },
    { term: 'Latitud', definition: 'Distancia angular al norte o al sur del ecuador.' },
    { term: 'UTC', definition: 'Tiempo Universal Coordinado, referencia para los husos horarios.' },
  ],
  workedExample: {
    statement: 'Si en México (UTC-6) son las 10:00, ¿qué hora es en Tokio (UTC+9)?',
    steps: [
      'Diferencia de husos: 9 - (-6) = 9 + 6 = 15 horas.',
      'Como Tokio está al este, se suma: 10:00 + 15 = 25:00.',
      'Como pasa de 24, restamos 24: 25 - 24 = 1:00 del día siguiente.',
    ],
    result: 'En Tokio son la 1:00 del día siguiente.',
  },
  summary: [
    '24 husos horarios, cada uno de 15° de longitud.',
    'Greenwich es la referencia (0°).',
    'Este = +horas, Oeste = -horas.',
    'Fórmula: Hora destino = Hora origen + (Huso destino - Huso origen).',
  ],
  questionIds: ['geo-l5-q1', 'geo-l5-q2', 'geo-l5-q3', 'geo-l5-q4', 'geo-l5-q5'],
  reviewTips: [
    'Memoriza la fórmula de los husos horarios.',
    'Practica con ciudades que conozcas (Nueva York, París, Tokio).',
  ],
};