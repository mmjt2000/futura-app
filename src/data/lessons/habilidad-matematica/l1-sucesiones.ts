import type { Lesson } from '../../types';
export const habMatL1: Lesson = {
  id: 'habmat-l1', subjectId: 'habilidad-matematica', order: 1,
  title: 'Sucesiones numéricas',
  objective: 'Identificar el patrón en una sucesión numérica y calcular el siguiente término.',
  explanation: [
    'Una sucesión numérica es una lista de números ordenados que siguen una regla o patrón.',
    'El patrón puede ser una suma constante (ej. +3), una multiplicación (ej. ×2) o una combinación.',
    'Para resolver, observa la diferencia entre términos consecutivos.',
  ],
  keyConcepts: [{ term: 'Patrón', definition: 'Regla que genera los términos de la sucesión.' }],
  workedExample: { statement: '¿Cuál es el siguiente número en 2, 5, 8, 11...?', steps: ['Diferencia: 5-2=3, 8-5=3.', 'El patrón es +3.', 'Siguiente: 11+3=14.'], result: '14' },
  summary: ['Busca la diferencia o el factor entre términos consecutivos.'],
  questionIds: ['habmat-l1-q1', 'habmat-l1-q2', 'habmat-l1-q3', 'habmat-l1-q4', 'habmat-l1-q5'], reviewTips: ['Practica con sucesiones de suma, resta y multiplicación.'],
};