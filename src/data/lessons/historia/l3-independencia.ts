import type { Lesson } from '../../types';

export const histL3: Lesson = {
  id: 'hist-l3',
  subjectId: 'historia',
  order: 3,
  title: 'La Independencia de México (1810-1821)',
  objective: 'Comprender las causas, etapas y personajes principales del movimiento de Independencia de México.',
  explanation: [
    'La Independencia de México fue un movimiento político y social que buscaba liberar a la Nueva España del dominio español. Duró 11 años (1810-1821).',
    'Causas principales:',
    '• Internas: Descontento de los criollos (hijos de españoles nacidos en América) por no tener poder político; desigualdad social del sistema de castas; crisis económica.',
    '• Externas: La Ilustración (ideas de libertad e igualdad); la Independencia de las 13 colonias de EE.UU.; la Revolución Francesa; y la invasión de Napoleón a España en 1808, que dejó a España sin rey legítimo.',
    'Etapas y personajes clave:',
    '• Inicio (1810): El cura Miguel Hidalgo da el "Grito de Dolores" el 16 de septiembre de 1810, llamando a levantarse en armas. Fue capturado y ejecutado en 1811.',
    '• Continuación (1811-1815): José María Morelos y Pavón lidera la lucha, convoca el Congreso de Chilpancingo (1813) donde se firma el Acta de Independencia y se promulga la Constitución de Apatzingán (1814). Morelos es capturado y ejecutado en 1815.',
    '• Consumación (1821): Vicente Guerrero y Agustín de Iturbide se unen y firman el Plan de Iguala (1821), que declara la independencia y establece las "Tres Garantías": religión, independencia y unión. El 27 de septiembre de 1821, el Ejército Trigarante entra a la Ciudad de México.',
  ],
  keyConcepts: [
    { term: 'Grito de Dolores', definition: 'Llamado de Miguel Hidalgo el 16 de septiembre de 1810, inicio de la Independencia.' },
    { term: 'Criollos', definition: 'Hijos de españoles nacidos en América, excluidos del poder político.' },
    { term: 'Plan de Iguala', definition: 'Documento de 1821 que declaró la Independencia y las Tres Garantías.' },
    { term: 'Ejército Trigarante', definition: 'Ejército de las Tres Garantías que consumó la Independencia en 1821.' },
  ],
  workedExample: {
    statement: '¿Por qué se dice que la invasión de Napoleón a España en 1808 fue un factor externo clave para la Independencia de México?',
    steps: [
      'En 1808, Napoleón invadió España y puso a su hermano José Bonaparte como rey.',
      'Esto dejó a España sin un rey legítimo, creando un vacío de poder.',
      'En la Nueva España, los criollos vieron la oportunidad de gobernar y cuestionar la autoridad española.',
      'Esto aceleró el descontento y las ideas independentistas.',
    ],
    result: 'La invasión napoleónica creó un vacío de poder que los criollos aprovecharon para cuestionar el dominio español.',
  },
  summary: [
    'Duración: 1810-1821.',
    'Causas: desigualdad social, ideas ilustradas, invasión napoleónica.',
    'Hidalgo: inicia la lucha con el Grito de Dolores (1810).',
    'Morelos: continúa la lucha y convoca el Congreso de Chilpancingo (1813).',
    'Iturbide y Guerrero: consuman la Independencia con el Plan de Iguala (1821).',
  ],
  questionIds: ['hist-l3-q1', 'hist-l3-q2', 'hist-l3-q3', 'hist-l3-q4', 'hist-l3-q5'],
  reviewTips: [
    'Haz una línea del tiempo con las fechas y personajes clave.',
    'Memoriza los documentos importantes: Grito de Dolores, Acta de Independencia, Plan de Iguala.',
  ],
};