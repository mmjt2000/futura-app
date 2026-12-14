import type { Lesson } from '../../types';

export const civL7: Lesson = {
  id: 'civ-l7',
  subjectId: 'formacion-civica',
  order: 7,
  title: 'Derechos, obligaciones y protección de los adolescentes',
  objective: 'Conocer los derechos y obligaciones de los adolescentes, identificar formas de violencia y discriminación, y comprender la importancia de la equidad.',
  explanation: [
    'Los adolescentes tienen derechos específicos reconocidos por la Constitución y tratados internacionales.',
    'Derechos fundamentales: educación, salud, vivienda, alimentación, protección contra la violencia.',
    'Obligaciones: estudiar, respetar las normas sociales, cuidar el medio ambiente, participar en la comunidad.',
    'La violencia económica ocurre cuando se niegan recursos necesarios o se paga menos por condiciones discriminatorias.',
    'Ejemplo de violencia económica: pagar menos a adolescentes argumentando que "no tienen necesidades importantes".',
    'La discriminación es el trato desigual basado en características como raza, religión, género, condición económica, etc.',
    'Tipos de discriminación: racial (por color de piel u origen étnico), religiosa (por creencias), económica (por nivel socioeconómico), de género.',
    'La discriminación viola el principio de igualdad y dignidad humana.',
    'Los adolescentes deben conocer sus derechos para defenderlos y respetar los de los demás.',
  ],
  keyConcepts: [
    { term: 'Derechos del adolescente', definition: 'Garantías específicas para personas en etapa de desarrollo (educación, salud, protección).' },
    { term: 'Obligaciones', definition: 'Deberes que corresponden a los adolescentes (estudiar, respetar normas).' },
    { term: 'Violencia económica', definition: 'Negar recursos o pagar menos por condiciones discriminatorias.' },
    { term: 'Discriminación', definition: 'Trato desigual basado en características personales o sociales.' },
    { term: 'Discriminación racial', definition: 'Trato desigual por color de piel u origen étnico.' },
    { term: 'Discriminación religiosa', definition: 'Trato desigual por creencias religiosas.' },
    { term: 'Discriminación económica', definition: 'Trato desigual por nivel socioeconómico.' },
    { term: 'Equidad', definition: 'Justicia en el trato considerando las necesidades específicas de cada persona.' },
  ],
  workedExample: {
    statement: 'Relaciona derechos y obligaciones de los adolescentes con ejemplos.',
    steps: [
      'Identifica si el ejemplo es un derecho (algo que te corresponde) o una obligación (algo que debes hacer).',
      'Derechos: respeto de los padres, servicios de salud gratuitos, educación.',
      'Obligaciones: responsabilidad en los estudios, cumplimiento de normas sociales.',
      'Clasifica cada ejemplo según corresponda.',
    ],
    result: 'Derechos: respeto de los padres, salud gratuita. Obligaciones: responsabilidad en estudios, cumplir normas.',
  },
  summary: [
    'Derechos: educación, salud, protección.',
    'Obligaciones: estudiar, respetar normas.',
    'Violencia económica: negar recursos o pagar menos.',
    'Discriminación: trato desigual por raza, religión, economía.',
    'Los adolescentes deben conocer y defender sus derechos.',
  ],
  questionIds: ['civ-l7-q1', 'civ-l7-q2', 'civ-l7-q3', 'civ-l7-q4', 'civ-l7-q5'],
  reviewTips: [
    'Distingue entre derechos (lo que te corresponde) y obligaciones (lo que debes hacer).',
    'Identifica los diferentes tipos de discriminación.',
    'La violencia económica es una forma de abuso.',
  ],
};