import type { Lesson } from '../../types';

export const geoL9: Lesson = {
  id: 'geo-l9',
  subjectId: 'geografia',
  order: 9,
  title: 'Patrimonio cultural y zonas arqueológicas de México',
  objective: 'Conocer la ubicación y importancia del patrimonio cultural y arqueológico de México, especialmente las zonas arqueológicas más representativas.',
  explanation: [
    'El patrimonio cultural incluye bienes materiales e inmateriales heredados de generaciones pasadas.',
    'México es uno de los países con mayor patrimonio arqueológico del mundo, gracias a sus civilizaciones prehispanicas.',
    'Las zonas arqueológicas son sitios donde se conservan restos de culturas antiguas.',
    'Palenque es una zona arqueológica maya ubicada en el estado de Chiapas, en el sureste de México.',
    'Fue una ciudad importante del periodo clásico maya (600-800 d.C.), conocida por su arquitectura y escultura.',
    'Otros sitios importantes: Teotihuacán (Estado de México), Chichén Itzá (Yucatán), Monte Albán (Oaxaca), Tulum (Quintana Roo).',
    'La UNESCO ha declarado varios sitios mexicanos como Patrimonio de la Humanidad.',
    'La conservación del patrimonio es responsabilidad de todos los mexicanos.',
  ],
  keyConcepts: [
    { term: 'Patrimonio cultural', definition: 'Bienes materiales e inmateriales heredados del pasado.' },
    { term: 'Zona arqueológica', definition: 'Sitio con restos de culturas antiguas.' },
    { term: 'Palenque', definition: 'Zona arqueológica maya en Chiapas.' },
    { term: 'UNESCO', definition: 'Organización que declara sitios como Patrimonio de la Humanidad.' },
    { term: 'Civilización maya', definition: 'Cultura prehispanica del sureste de México.' },
    { term: 'Conservación', definition: 'Protección y mantenimiento del patrimonio para futuras generaciones.' },
  ],
  workedExample: {
    statement: '¿En qué estado se encuentra la zona arqueológica de Palenque?',
    steps: [
      'Identifica que Palenque es una zona arqueológica maya.',
      'Recuerda que las zonas mayas están en el sureste de México.',
      'Los estados con zonas mayas son: Chiapas, Yucatán, Quintana Roo, Campeche.',
      'Palenque específicamente está en Chiapas.',
    ],
    result: 'Chiapas.',
  },
  summary: [
    'Patrimonio cultural: herencia del pasado.',
    'México tiene gran riqueza arqueológica.',
    'Palenque: zona maya en Chiapas.',
    'Otros sitios: Teotihuacán, Chichén Itzá, Monte Albán.',
    'UNESCO protege sitios como Patrimonio de la Humanidad.',
    'La conservación es responsabilidad de todos.',
  ],
  questionIds: ['geo-l9-q1', 'geo-l9-q2', 'geo-l9-q3', 'geo-l9-q4', 'geo-l9-q5'],
  reviewTips: [
    'Asocia cada zona arqueológica con su estado.',
    'Recuerda: Palenque = Chiapas, Chichén Itzá = Yucatán.',
    'Conoce la importancia de la conservación del patrimonio.',
  ],
};