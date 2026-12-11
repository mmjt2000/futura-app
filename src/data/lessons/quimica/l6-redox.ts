import type { Lesson } from '../../types';

export const quiL6: Lesson = {
  id: 'qui-l6',
  subjectId: 'quimica',
  order: 6,
  title: 'Reacciones redox (oxidación-reducción)',
  objective: 'Comprender los conceptos de oxidación y reducción, e identificar agentes oxidantes y reductores.',
  explanation: [
    'Las reacciones redox (oxidación-reducción) son aquellas en las que hay transferencia de electrones entre sustancias.',
    'Oxidación: Pérdida de electrones. El átomo que se oxida aumenta su número de oxidación.',
    'Reducción: Ganancia de electrones. El átomo que se reduce disminuye su número de oxidación.',
    'Regla mnemotécnica: "El que se oxida pierde electrones; el que se reduce gana electrones".',
    'Agente oxidante: Sustancia que gana electrones y provoca la oxidación de otra. Se reduce.',
    'Agente reductor: Sustancia que pierde electrones y provoca la reducción de otra. Se oxida.',
    'Ejemplo: En la reacción Zn + CuSO₄ → ZnSO₄ + Cu, el Zn se oxida (pierde electrones) y el Cu²⁺ se reduce (gana electrones). El Zn es el agente reductor y el Cu²⁺ es el agente oxidante.',
    'Las reacciones redox son fundamentales en la vida cotidiana: la combustión, la corrosión, las baterías y la respiración celular.',
  ],
  keyConcepts: [
    { term: 'Oxidación', definition: 'Pérdida de electrones; aumenta el número de oxidación.' },
    { term: 'Reducción', definition: 'Ganancia de electrones; disminuye el número de oxidación.' },
    { term: 'Agente oxidante', definition: 'Sustancia que se reduce y provoca la oxidación de otra.' },
    { term: 'Agente reductor', definition: 'Sustancia que se oxida y provoca la reducción de otra.' },
  ],
  workedExample: {
    statement: 'En la reacción 2Na + Cl₂ → 2NaCl, ¿qué sustancia se oxida y cuál se reduce?',
    steps: [
      'El sodio (Na) pasa de estado libre (0) a Na⁺ (+1). Pierde 1 electrón → se oxida.',
      'El cloro (Cl₂) pasa de estado libre (0) a Cl⁻ (-1). Gana 1 electrón → se reduce.',
      'El Na es el agente reductor (se oxida). El Cl₂ es el agente oxidante (se reduce).',
    ],
    result: 'El Na se oxida (agente reductor) y el Cl₂ se reduce (agente oxidante).',
  },
  summary: [
    'Oxidación = pierde electrones.',
    'Reducción = gana electrones.',
    'Agente oxidante se reduce.',
    'Agente reductor se oxida.',
    'Las redox están en combustión, corrosión y baterías.',
  ],
  questionIds: ['qui-l6-q1', 'qui-l6-q2', 'qui-l6-q3', 'qui-l6-q4', 'qui-l6-q5'],
  reviewTips: [
    'Recuerda: oxidación pierde, reducción gana.',
    'Identifica el número de oxidación de cada elemento.',
  ],
};