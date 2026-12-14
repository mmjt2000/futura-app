import type { Lesson } from '../../types';

export const geoL10: Lesson = {
  id: 'geo-l10',
  subjectId: 'geografia',
  order: 10,
  title: 'Economía, comercio y recursos de México',
  objective: 'Comprender la distribución de los recursos económicos, los principales puertos comerciales y las zonas de turismo en México, así como los conceptos de Zona Económica Exclusiva.',
  explanation: [
    'México tiene una economía diversificada basada en la industria, el comercio, el turismo y la extracción de recursos naturales.',
    'La extracción petrolera se concentra en la Costa del Golfo de México (Veracruz, Tabasco, Campeche).',
    'Los puertos más importantes para el comercio exterior son Manzanillo (Pacífico) y Veracruz (Golfo).',
    'Manzanillo es el puerto con mayor movimiento de carga en el Pacífico mexicano.',
    'Veracruz es el puerto histórico más importante del Golfo de México.',
    'El turismo es una fuente importante de divisas. Los destinos que más turistas extranjeros reciben son Cancún y Los Cabos.',
    'Cancún (Quintana Roo) es el destino de playa más visitado por turistas internacionales.',
    'Los Cabos (Baja California Sur) es el segundo destino más importante para turismo extranjero.',
    'La Zona Económica Exclusiva (ZEE) es un área de 200 millas náuticas desde la costa donde un Estado tiene derechos especiales para explorar, explotar y utilizar recursos.',
    'La ZEE incluye recursos pesqueros, minerales del fondo marino y energía.',
  ],
  keyConcepts: [
    { term: 'Extracción petrolera', definition: 'Obtención de petróleo del subsuelo. Principal zona: Golfo de México.' },
    { term: 'Puerto comercial', definition: 'Instalación para el intercambio de mercancías por mar.' },
    { term: 'Manzanillo', definition: 'Puerto más importante del Pacífico mexicano.' },
    { term: 'Veracruz', definition: 'Puerto histórico más importante del Golfo de México.' },
    { term: 'Turismo', definition: 'Actividad económica basada en la visita de viajeros. Principales destinos: Cancún y Los Cabos.' },
    { term: 'Zona Económica Exclusiva (ZEE)', definition: 'Área de 200 millas náuticas con derechos especiales de exploración y explotación.' },
    { term: 'Milla náutica', definition: 'Unidad de medida usada en navegación (1 milla = 1,852 metros).' },
  ],
  workedExample: {
    statement: '¿Cuáles son los puertos que permiten el intercambio comercial más importante en México?',
    steps: [
      'Identifica que México tiene dos costas: Pacífico y Golfo de México.',
      'El puerto más importante del Pacífico es Manzanillo (Colima).',
      'El puerto más importante del Golfo es Veracruz.',
      'Estos dos puertos manejan la mayor parte del comercio exterior.',
    ],
    result: 'Manzanillo y Veracruz.',
  },
  summary: [
    'Petróleo: Costa del Golfo de México.',
    'Puertos principales: Manzanillo (Pacífico) y Veracruz (Golfo).',
    'Turismo extranjero: Cancún y Los Cabos.',
    'ZEE: 200 millas náuticas con derechos especiales.',
    'México tiene economía diversificada.',
  ],
  questionIds: ['geo-l10-q1', 'geo-l10-q2', 'geo-l10-q3', 'geo-l10-q4', 'geo-l10-q5'],
  reviewTips: [
    'Asocia cada recurso con su zona geográfica.',
    'Recuerda: Manzanillo = Pacífico, Veracruz = Golfo.',
    'Cancún y Los Cabos = principales destinos turísticos.',
    'ZEE = 200 millas náuticas.',
  ],
};