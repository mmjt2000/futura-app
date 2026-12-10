import type { Lesson } from '../../types';

export const habVerL2: Lesson = {
  id: 'habver-l2',
  subjectId: 'habilidad-verbal',
  order: 2,
  title: 'Comprensión de textos y vocabulario en contexto',
  objective: 'Deducir el significado de palabras desconocidas a partir del contexto y comprender la intención de un texto breve.',
  explanation: [
    'En un examen, a menudo encontramos palabras que no conocemos. No necesitamos un diccionario: podemos deducir su significado por el contexto, es decir, por las palabras que la rodean.',
    'Estrategias para inferir el significado:',
    '• Sinónimos: Si la palabra está acompañada de otra similar (ej. "un lugar lúgubre y oscuro"), podemos deducir que "lúgubre" significa oscuro o triste.',
    '• Antónimos: Si hay una oposición (ej. "no era un hombre avaro, sino generoso"), deducimos que "avaro" es lo contrario de generoso.',
    '• Ejemplos: Si se dan ejemplos (ej. "instrumentos como el violín, la guitarra y el piano son instrumentos de cuerda"), podemos deducir el significado.',
    '• Definiciones: A veces el texto mismo define la palabra (ej. "La homeostasis, que es la capacidad de mantener el equilibrio interno...").',
  ],
  keyConcepts: [
    { term: 'Contexto', definition: 'Las palabras o frases que rodean a una palabra y ayudan a entender su significado.' },
    { term: 'Inferencia léxica', definition: 'Deducción del significado de una palabra a partir de las pistas del texto.' },
    { term: 'Sinónimo', definition: 'Palabra que significa lo mismo o algo similar que otra.' },
    { term: 'Antónimo', definition: 'Palabra que significa lo contrario que otra.' },
  ],
  workedExample: {
    statement: 'Texto: "El juez, conocido por su probidad, jamás aceptó sobornos ni se dejó influir por intereses externos." ¿Qué significa "probidad"?',
    steps: [
      'Contexto: "jamás aceptó sobornos ni se dejó influir".',
      'Conclusión: la persona es honesta e íntegra.',
      'Por lo tanto, "probidad" significa honestidad o integridad.',
    ],
    result: 'Probidad = honestidad, integridad.',
  },
  summary: [
    'Usa el contexto para deducir el significado de palabras desconocidas.',
    'Busca pistas: sinónimos, antónimos, ejemplos o definiciones.',
    'La intención del texto también ayuda a entender el vocabulario.',
  ],
  questionIds: ['habver-l2-q1', 'habver-l2-q2', 'habver-l2-q3', 'habver-l2-q4', 'habver-l2-q5'],
  reviewTips: [
    'Lee textos variados y subraya palabras desconocidas.',
    'Practica adivinando el significado antes de buscar en el diccionario.',
  ],
};