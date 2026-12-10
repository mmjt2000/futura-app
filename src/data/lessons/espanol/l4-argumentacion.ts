import type { Lesson } from '../../types';

export const espL4: Lesson = {
  id: 'esp-l4',
  subjectId: 'espanol',
  order: 4,
  title: 'Textos argumentativos: estructura y tipos de argumentos',
  objective: 'Identificar la estructura de un texto argumentativo (tesis, argumentos, conclusión) y distinguir tipos de argumentos.',
  explanation: [
    'Un texto argumentativo busca convencer al lector de una idea u opinión. No solo informa, sino que toma partido.',
    'Su estructura básica tiene tres partes:',
    '1. Tesis: La idea principal que se defiende (una opinión, no un hecho).',
    '2. Argumentos: Las razones o pruebas que apoyan la tesis. Pueden ser de autoridad (cita a un experto), de causa-efecto, de ejemplos, o de datos estadísticos.',
    '3. Conclusión: Una síntesis o reafirmación de la tesis, a menudo con una propuesta o llamado a la acción.',
    'Cuidado: Un texto que solo da información objetiva sin opinar (como una noticia) NO es argumentativo.',
  ],
  keyConcepts: [
    { term: 'Tesis', definition: 'La postura u opinión que el autor defiende en el texto.' },
    { term: 'Argumento', definition: 'Razón o prueba que se usa para apoyar la tesis.' },
    { term: 'Conclusión', definition: 'Cierre del texto donde se reafirma la tesis o se propone una acción.' },
    { term: 'Argumento de autoridad', definition: 'Aquel que se apoya en la opinión de un experto o institución.' },
  ],
  workedExample: {
    statement: 'Identifica la tesis en el siguiente texto: "El uso excesivo del celular en clases afecta la concentración. Diversos estudios han demostrado que los estudiantes que lo usan durante las lecciones obtienen calificaciones más bajas. Por lo tanto, las escuelas deberían prohibir su uso en el aula."',
    steps: [
      'La tesis es la idea central que se defiende: "El uso excesivo del celular en clases afecta la concentración".',
      'Los argumentos son los estudios que muestran calificaciones más bajas.',
      'La conclusión es la propuesta final: "las escuelas deberían prohibir su uso en el aula".',
    ],
    result: 'Tesis: El uso excesivo del celular afecta la concentración. Argumento: Estudios muestran bajas calificaciones. Conclusión: Prohibirlo en el aula.',
  },
  summary: [
    'Argumentar = defender una opinión con razones.',
    'Estructura: Tesis → Argumentos → Conclusión.',
    'La tesis es una opinión, no un hecho comprobable.',
    'Los argumentos deben ser sólidos y verificables.',
  ],
  questionIds: ['esp-l4-q1', 'esp-l4-q2', 'esp-l4-q3', 'esp-l4-q4', 'esp-l4-q5'],
  reviewTips: [
    'Lee artículos de opinión y subraya la tesis.',
    'Distingue entre hechos y opiniones.',
  ],
};