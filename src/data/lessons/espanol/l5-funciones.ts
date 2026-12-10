import type { Lesson } from '../../types';

export const espL5: Lesson = {
  id: 'esp-l5',
  subjectId: 'espanol',
  order: 5,
  title: 'Funciones del lenguaje y vicios del lenguaje',
  objective: 'Identificar las funciones del lenguaje (referencial, apelativa, emotiva, etc.) y reconocer los vicios del lenguaje más comunes.',
  explanation: [
    'Las funciones del lenguaje describen la intención comunicativa del emisor:',
    '• Referencial (informativa): Transmite información objetiva. Ej: "El agua hierve a 100 °C".',
    '• Apelativa (conativa): Busca influir en el receptor (persuadir, ordenar). Ej: "¡Compra ahora!" o "Cierra la puerta".',
    '• Emotiva (expresiva): Expresa sentimientos u opiniones del emisor. Ej: "¡Qué alegría verte!".',
    '• Poética (estética): Busca embellecer el mensaje. Ej: "Tus ojos son dos luceros".',
    '• Metalingüística: Habla sobre el propio lenguaje. Ej: "La palabra \'perro\' tiene cinco letras".',
    'Vicios del lenguaje: Errores comunes al hablar o escribir, como el dequeísmo (usar "de que" cuando no corresponde), el queísmo (omitir "de" cuando corresponde), y el uso incorrecto de palabras (ej. "haiga" por "haya").',
  ],
  keyConcepts: [
    { term: 'Función referencial', definition: 'Informa sobre la realidad de forma objetiva.' },
    { term: 'Función apelativa', definition: 'Intenta influir en la conducta del receptor.' },
    { term: 'Función emotiva', definition: 'Expresa los sentimientos del emisor.' },
    { term: 'Dequeísmo', definition: 'Uso incorrecto de "de que" en lugar de "que".' },
  ],
  workedExample: {
    statement: '¿Qué función del lenguaje predomina en la frase: "¡Por favor, ayúdame con esta tarea!"?',
    steps: [
      'El emisor busca que el receptor realice una acción (ayudar).',
      'Hay una petición directa y un tono de ruego.',
      'Por lo tanto, la función principal es la apelativa.',
    ],
    result: 'Función apelativa.',
  },
  summary: [
    'Referencial → informa.',
    'Apelativa → persuade u ordena.',
    'Emotiva → expresa sentimientos.',
    'Poética → embellece el mensaje.',
    'Evita el dequeísmo y el queísmo.',
  ],
  questionIds: ['esp-l5-q1', 'esp-l5-q2', 'esp-l5-q3', 'esp-l5-q4', 'esp-l5-q5'],
  reviewTips: [
    'Identifica quién habla y qué quiere lograr.',
    'Practica con anuncios publicitarios (apelativa) y noticias (referencial).',
  ],
};