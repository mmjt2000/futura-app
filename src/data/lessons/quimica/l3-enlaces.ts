import type { Lesson } from '../../types';

export const quiL3: Lesson = {
  id: 'qui-l3',
  subjectId: 'quimica',
  order: 3,
  title: 'Enlaces químicos y reacciones',
  objective: 'Comprender los tipos de enlaces químicos (iónico, covalente, metálico) y reconocer los tipos de reacciones químicas.',
  explanation: [
    'Los átomos se unen mediante enlaces químicos para alcanzar estabilidad (generalmente 8 electrones en su última capa, la regla del octeto).',
    'Tipos de enlaces:',
    '• Enlace iónico: Se da entre un metal y un no metal. El metal cede electrones y el no metal los gana, formando iones (cationes y aniones). Ej: NaCl (sal de mesa).',
    '• Enlace covalente: Se da entre no metales. Los átomos comparten electrones. Ej: H₂O (agua).',
    '• Enlace metálico: Se da entre metales. Los electrones se mueven libremente formando una "nube" electrónica. Ej: hierro, cobre.',
    'Tipos de reacciones químicas:',
    '• Síntesis (combinación): A + B → AB.',
    '• Descomposición: AB → A + B.',
    '• Sustitución simple: A + BC → AC + B.',
    '• Doble sustitución: AB + CD → AD + CB.',
    '• Combustión: Reacción con oxígeno que libera energía. Ej: CH₄ + 2O₂ → CO₂ + 2H₂O.',
  ],
  keyConcepts: [
    { term: 'Enlace iónico', definition: 'Transferencia de electrones entre metal y no metal.' },
    { term: 'Enlace covalente', definition: 'Compartición de electrones entre no metales.' },
    { term: 'Enlace metálico', definition: 'Electrones libres entre átomos de metal.' },
    { term: 'Reacción de síntesis', definition: 'Dos o más sustancias se combinan para formar una nueva.' },
    { term: 'Combustión', definition: 'Reacción con oxígeno que libera energía (fuego).' },
  ],
  workedExample: {
    statement: 'Clasifica la reacción: 2H₂ + O₂ → 2H₂O.',
    steps: [
      'Los reactivos son H₂ y O₂ (dos sustancias).',
      'El producto es H₂O (una sola sustancia).',
      'Dos reactivos se combinan para formar un producto → es una reacción de síntesis o combinación.',
    ],
    result: 'Reacción de síntesis (combinación).',
  },
  summary: [
    'Iónico: metal + no metal (transferencia de electrones).',
    'Covalente: no metal + no metal (compartición).',
    'Metálico: metal + metal (electrones libres).',
    'Síntesis: A + B → AB.',
    'Descomposición: AB → A + B.',
    'Combustión: reacción con O₂.',
  ],
  questionIds: ['qui-l3-q1', 'qui-l3-q2', 'qui-l3-q3', 'qui-l3-q4', 'qui-l3-q5'],
  reviewTips: [
    'Practica identificando el tipo de enlace según los elementos.',
    'Clasifica reacciones cotidianas (fotosíntesis, combustión, etc.).',
  ],
};