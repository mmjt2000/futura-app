import type { Lesson } from '../../types';
export const civL1: Lesson = {
  id: 'civ-l1', subjectId: 'formacion-civica', order: 1,
  title: 'Derechos de los adolescentes',
  objective: 'Identificar los derechos fundamentales de los adolescentes y su relación con las responsabilidades.',
  explanation: [
    'Los derechos humanos son inherentes a todas las personas por el simple hecho de serlo.',
    'Los adolescentes tienen derechos específicos, como el derecho a la educación, a la salud, a la protección y a la participación.',
    'Cada derecho conlleva una responsabilidad. Por ejemplo, el derecho a la educación implica la responsabilidad de estudiar.',
  ],
  keyConcepts: [{ term: 'Derecho', definition: 'Facultad o garantía que la ley reconoce a una persona.' }, { term: 'Responsabilidad', definition: 'Obligación de cumplir con las normas y asumir las consecuencias.' }],
  workedExample: { statement: '¿Qué derecho ejerces al ir a la escuela y qué responsabilidad asumes?', steps: ['Ejercer el derecho a la educación.', 'Asumir la responsabilidad de asistir, estudiar y respetar a los demás.'], result: 'Derecho a la educación / responsabilidad de estudiar.' },
  summary: ['Derechos = protección. Responsabilidades = deberes. Van de la mano.'],
  questionIds: ['civ-l1-q1', 'civ-l1-q2', 'civ-l1-q3', 'civ-l1-q4', 'civ-l1-q5'], reviewTips: ['Lee la Constitución Mexicana (Artículo 3° y 4°).'],
};