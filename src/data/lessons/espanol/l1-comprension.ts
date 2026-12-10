import type { Lesson } from '../../types';

export const espL1: Lesson = {
  id: 'esp-l1',
  subjectId: 'espanol',
  order: 1,
  title: 'Comprensión lectora: idea principal e idea secundaria',
  objective: 'Identificar la idea principal de un texto breve y distinguirla de las ideas secundarias que la apoyan.',
  explanation: [
    'La idea principal es el mensaje central que el autor quiere transmitir. Suele responder a la pregunta: ¿de qué trata esencialmente el texto?',
    'Las ideas secundarias amplían, ejemplifican o justifican la idea principal. No deben confundirse con ella: son apoyos.',
    'Una estrategia útil es preguntarse después de cada párrafo: "¿qué se dice sobre el tema?". La respuesta recurrente apunta a la idea principal.',
    'Cuidado con los detalles llamativos: un dato curioso o un ejemplo no es necesariamente la idea principal.',
  ],
  keyConcepts: [
    { term: 'Idea principal', definition: 'Mensaje central que el autor quiere comunicar.' },
    { term: 'Idea secundaria', definition: 'Información que apoya, ejemplifica o detalla la idea principal.' },
    { term: 'Tema', definition: 'Asunto general del texto.' },
  ],
  workedExample: {
    statement: 'Texto: "El ajedrez no solo es un juego; también es una herramienta educativa. Diversos estudios muestran que los estudiantes que lo practican mejoran su concentración."',
    steps: [
      'Tema: el ajedrez.',
      'Lo que se afirma repetidamente: que tiene valor más allá del juego, como herramienta educativa.',
      'Los estudios y la concentración son apoyos (ideas secundarias).',
      'Conclusión: la idea principal es que el ajedrez es una herramienta educativa.',
    ],
    result: 'El ajedrez es una herramienta educativa además de un juego.',
  },
  summary: [
    'Idea principal = mensaje central.',
    'Ideas secundarias = apoyos, ejemplos, detalles.',
    'Estrategia: preguntarse "¿qué se dice sobre el tema?".',
  ],
  questionIds: ['esp-l1-q1', 'esp-l1-q2', 'esp-l1-q3', 'esp-l1-q4', 'esp-l1-q5'],
  reviewTips: [
    'Lee un párrafo y escribe en una frase su idea principal.',
    'Subraya conectores ("además", "sin embargo").',
  ],
};