import type { Lesson } from '../../types';

export const geoL7: Lesson = {
  id: 'geo-l7',
  subjectId: 'geografia',
  order: 7,
  title: 'Bloques económicos y globalización',
  objective: 'Comprender qué son los bloques económicos, sus tipos y los principales acuerdos comerciales en el mundo.',
  explanation: [
    'Un bloque económico es una agrupación de países que establecen acuerdos comerciales y económicos entre sí, con el objetivo de facilitar el intercambio de bienes, servicios y capitales.',
    'Tipos de bloques económicos:',
    '• Zona de libre comercio: Elimina aranceles entre los países miembros (ej. TLCAN/T-MEC).',
    '• Unión aduanera: Además del libre comercio, establece aranceles comunes frente a terceros.',
    '• Mercado común: Permite la libre circulación de bienes, servicios, capitales y personas.',
    '• Unión económica: Coordina políticas económicas y monetarias (ej. Unión Europea).',
    'Principales bloques económicos:',
    '• T-MEC (antes TLCAN): México, EE.UU. y Canadá (1994, actualizado en 2020).',
    '• Unión Europea (UE): 27 países europeos, con moneda común (euro) en muchos de ellos.',
    '• MERCOSUR: Mercado común del sur (Argentina, Brasil, Paraguay, Uruguay).',
    '• BRICS: Brasil, Rusia, India, China y Sudáfrica (economías emergentes).',
    '• APEC: Foro de Cooperación Económica Asia-Pacífico.',
    'La globalización es el proceso de interconexión económica, política y cultural entre países. Los bloques económicos son una manifestación de esta interconexión.',
  ],
  keyConcepts: [
    { term: 'Bloque económico', definition: 'Agrupación de países con acuerdos comerciales.' },
    { term: 'Zona de libre comercio', definition: 'Elimina aranceles entre países miembros.' },
    { term: 'T-MEC', definition: 'Tratado México-Estados Unidos-Canadá (2020).' },
    { term: 'Unión Europea', definition: 'Unión política y económica de 27 países europeos.' },
    { term: 'MERCOSUR', definition: 'Mercado común del sur de América.' },
    { term: 'BRICS', definition: 'Grupo de economías emergentes (Brasil, Rusia, India, China, Sudáfrica).' },
  ],
  workedExample: {
    statement: '¿Qué es el T-MEC?',
    steps: [
      'Es un tratado de libre comercio entre México, Estados Unidos y Canadá.',
      'Entró en vigor en 2020, reemplazando al TLCAN de 1994.',
      'Su objetivo es facilitar el comercio y la inversión entre los tres países.',
    ],
    result: 'El Tratado entre México, Estados Unidos y Canadá (T-MEC), que reemplazó al TLCAN en 2020.',
  },
  summary: [
    'Bloques económicos: acuerdos comerciales entre países.',
    'T-MEC: México, EE.UU. y Canadá (2020).',
    'UE: 27 países europeos, euro.',
    'MERCOSUR: Sudamérica.',
    'BRICS: economías emergentes.',
    'La globalización impulsa estos bloques.',
  ],
  questionIds: ['geo-l7-q1', 'geo-l7-q2', 'geo-l7-q3', 'geo-l7-q4', 'geo-l7-q5', 'geo-l7-q6'],
  reviewTips: [
    'Asocia cada bloque con sus países miembros.',
    'Distingue TLCAN (1994) de T-MEC (2020).',
  ],
};