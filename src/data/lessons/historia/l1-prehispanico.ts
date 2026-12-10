import type { Lesson } from '../../types';
export const histL1: Lesson = {
  id: 'hist-l1', subjectId: 'historia', order: 1,
  title: 'Mesoamérica y culturas prehispánicas',
  objective: 'Reconocer las características principales de las culturas prehispánicas de México.',
  explanation: [
    'Mesoamérica es la región cultural que abarcó el centro y sur de México y parte de Centroamérica antes de la llegada de los españoles.',
    'Compartían rasgos como la agricultura del maíz, el juego de pelota, el calendario y la construcción de pirámides.',
    'Culturas clave: Olmeca (cultura madre), Maya (escritura y astronomía), Azteca/Mexica (imperio y Tenochtitlan).',
  ],
  keyConcepts: [{ term: 'Mesoamérica', definition: 'Región cultural prehispánica con rasgos comunes.' }, { term: 'Olmecas', definition: 'Considerada la cultura madre de Mesoamérica.' }],
  workedExample: { statement: '¿Qué cultura destacó por su avanzada astronomía y escritura?', steps: ['Los mayas desarrollaron un sistema de escritura complejo y calendarios precisos.', 'Construyeron ciudades como Tikal y Palenque.'], result: 'La cultura Maya.' },
  summary: ['Mesoamérica = maíz, pirámides, calendario. Olmecas = madre. Mayas = escritura/astronomía. Mexicas = imperio.'],
  questionIds: ['hist-l1-q1', 'hist-l1-q2', 'hist-l1-q3', 'hist-l1-q4', 'hist-l1-q5'], reviewTips: ['Haz una línea del tiempo con las 3 culturas principales.'],
};