import type { Lesson } from '../../types';

export const bioL5: Lesson = {
  id: 'bio-l5',
  subjectId: 'biologia',
  order: 5,
  title: 'Transcripción del ADN: bases nitrogenadas',
  objective: 'Comprender la estructura del ADN y la complementariedad de las bases nitrogenadas (A-T, C-G).',
  explanation: [
    'El ADN (Ácido Desoxirribonucleico) es la molécula que contiene la información genética de los seres vivos.',
    'Está formado por una doble hélice, como una escalera retorcida. Los "peldaños" de esta escalera están formados por pares de bases nitrogenadas.',
    'Existen cuatro bases nitrogenadas: Adenina (A), Timina (T), Citosina (C) y Guanina (G).',
    'La regla de oro de la complementariedad es: la Adenina (A) siempre se une con la Timina (T), y la Citosina (C) siempre se une con la Guanina (G).',
    'Por lo tanto, si conocemos la secuencia de una cadena, podemos predecir la secuencia de la cadena complementaria. Por ejemplo, si una cadena es A-T-C-G, la complementaria será T-A-G-C.',
    'Este proceso es fundamental para la replicación del ADN (cuando la célula se divide) y para la transcripción (cuando se forma el ARN para fabricar proteínas).',
  ],
  keyConcepts: [
    { term: 'ADN', definition: 'Molécula que contiene la información genética.' },
    { term: 'Base nitrogenada', definition: 'Componente del ADN: Adenina (A), Timina (T), Citosina (C) y Guanina (G).' },
    { term: 'Complementariedad', definition: 'Regla por la cual A se une con T, y C se une con G.' },
    { term: 'Doble hélice', definition: 'Estructura del ADN, formada por dos cadenas complementarias.' },
  ],
  workedExample: {
    statement: 'Si una cadena de ADN tiene la secuencia A-T-G-C-A, ¿cuál es la secuencia de la cadena complementaria?',
    steps: [
      'Aplicamos la regla de complementariedad: A → T, T → A, G → C, C → G.',
      'Recorremos la secuencia base por base:',
      'A se empareja con T.',
      'T se empareja con A.',
      'G se empareja con C.',
      'C se empareja con G.',
      'A se empareja con T.',
    ],
    result: 'La cadena complementaria es T-A-C-G-T.',
  },
  summary: [
    'ADN = doble hélice con bases nitrogenadas.',
    'A se une con T. C se une con G.',
    'Si conoces una cadena, puedes predecir la otra.',
    'Este proceso es clave para la replicación y la transcripción.',
  ],
  questionIds: ['bio-l5-q1', 'bio-l5-q2', 'bio-l5-q3', 'bio-l5-q4', 'bio-l5-q5'],
  reviewTips: [
    'Memoriza la regla A-T y C-G.',
    'Practica con secuencias cortas (ej: A-T-C, G-G-C).',
  ],
};