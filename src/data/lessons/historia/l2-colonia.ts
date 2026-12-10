import type { Lesson } from '../../types';

export const histL2: Lesson = {
  id: 'hist-l2',
  subjectId: 'historia',
  order: 2,
  title: 'La Conquista y la Colonia',
  objective: 'Comprender las causas y consecuencias de la Conquista de México y las características principales del Virreinato de la Nueva España.',
  explanation: [
    'La Conquista de México (1519-1521) fue el proceso mediante el cual los españoles, liderados por Hernán Cortés, sometieron al Imperio Mexica (Azteca).',
    'Factores que facilitaron la conquista:',
    '• Alianzas con pueblos indígenas sometidos por los mexicas (ej. tlaxcaltecas).',
    '• Superioridad tecnológica militar (armas de fuego, caballos, acero).',
    '• Enfermedades europeas (viruela) que diezmaron a la población indígena.',
    '• La creencia de que Cortés era el dios Quetzalcóatl (factor mitológico).',
    'La Colonia o Virreinato de la Nueva España (1521-1821) fue el periodo de dominio español. Se caracterizó por:',
    '• Un sistema de castas basado en el origen étnico (españoles peninsulares, criollos, mestizos, indígenas, esclavos africanos).',
    '• La explotación de recursos mineros (plata) y agrícolas.',
    '• La evangelización forzada al catolicismo.',
    '• El mestizaje cultural y biológico.',
  ],
  keyConcepts: [
    { term: 'Conquista', definition: 'Proceso de sometimiento del Imperio Mexica por los españoles (1519-1521).' },
    { term: 'Virreinato', definition: 'Periodo de dominio español en México (1521-1821).' },
    { term: 'Sistema de castas', definition: 'Organización social basada en el origen étnico durante la Colonia.' },
    { term: 'Mestizaje', definition: 'Mezcla biológica y cultural entre españoles, indígenas y africanos.' },
  ],
  workedExample: {
    statement: '¿Cuál fue una de las principales consecuencias de la caída de Tenochtitlan en 1521?',
    steps: [
      'La caída de Tenochtitlan marcó el fin del Imperio Mexica.',
      'Comenzó el periodo de dominio español (Colonia).',
      'Se impuso un nuevo sistema político, social y religioso.',
    ],
    result: 'El inicio del Virreinato de la Nueva España y el dominio español sobre Mesoamérica.',
  },
  summary: [
    'Conquista: 1519-1521, Hernán Cortés, alianzas indígenas, superioridad tecnológica y enfermedades.',
    'Colonia: 1521-1821, Virreinato de la Nueva España.',
    'Sistema de castas: peninsulares, criollos, mestizos, indígenas, africanos.',
    'Economía basada en minería (plata) y agricultura.',
    'Evangelización y mestizaje cultural.',
  ],
  questionIds: ['hist-l2-q1', 'hist-l2-q2', 'hist-l2-q3', 'hist-l2-q4', 'hist-l2-q5'],
  reviewTips: [
    'Haz una línea del tiempo con las fechas clave (1519, 1521, 1821).',
    'Relaciona las causas de la Conquista con sus consecuencias.',
  ],
};