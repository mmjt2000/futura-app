import type { Lesson } from '../../types';
export const habVerL1: Lesson = {
  id: 'habver-l1', subjectId: 'habilidad-verbal', order: 1,
  title: 'Analogías verbales',
  objective: 'Resolver analogías identificando la relación lógica entre dos palabras.',
  explanation: [
    'Una analogía compara dos pares de palabras que comparten una misma relación.',
    'Los tipos de relación más comunes son: causa-efecto, parte-todo, sinónimos, antónimos, objeto-función.',
  ],
  keyConcepts: [{ term: 'Analogía', definition: 'Relación de semejanza entre dos pares de palabras.' }],
  workedExample: { statement: 'Libro es a leer como música es a...', steps: ['Relación: objeto y su acción principal.', 'El libro se lee.', 'La música se escucha.'], result: 'escuchar' },
  summary: ['Identifica la relación en el primer par y aplícala al segundo.'],
  questionIds: ['habver-l1-q1', 'habver-l1-q2', 'habver-l1-q3', 'habver-l1-q4', 'habver-l1-q5'], reviewTips: ['Memoriza los tipos de relación (causa, parte-todo, etc.).'],
};