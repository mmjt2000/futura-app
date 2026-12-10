import type { Lesson } from '../../types';
export const quiL1: Lesson = {
  id: 'qui-l1', subjectId: 'quimica', order: 1,
  title: 'Propiedades de la materia',
  objective: 'Distinguir propiedades físicas y químicas de la materia.',
  explanation: [
    'La materia es todo lo que tiene masa y volumen.',
    'Las propiedades físicas (color, densidad, punto de fusión) no cambian la naturaleza de la sustancia.',
    'Las propiedades químicas (combustibilidad, oxidación) describen cómo reacciona una sustancia.',
  ],
  keyConcepts: [{ term: 'Propiedad física', definition: 'Se observa sin cambiar la composición (ej. densidad).' }, { term: 'Propiedad química', definition: 'Implica un cambio en la composición (ej. combustión).' }],
  workedExample: { statement: '¿El hierro oxidándose es un cambio físico o químico?', steps: ['La oxidación forma una nueva sustancia (óxido de hierro).', 'Cambia la composición química.', 'Por lo tanto, es un cambio químico.'], result: 'Cambio químico.' },
  summary: ['Física = no cambia composición. Química = nueva sustancia.'],
  questionIds: ['qui-l1-q1', 'qui-l1-q2', 'qui-l1-q3', 'qui-l1-q4', 'qui-l1-q5'], reviewTips: ['Haz una tabla Física vs Química con ejemplos cotidianos.'],
};