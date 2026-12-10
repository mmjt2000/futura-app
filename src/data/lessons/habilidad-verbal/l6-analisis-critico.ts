import type { Lesson } from '../../types';

export const habVerL6: Lesson = {
  id: 'habver-l6',
  subjectId: 'habilidad-verbal',
  order: 6,
  title: 'Comprensión de textos argumentativos y análisis crítico',
  objective: 'Evaluar la solidez de un argumento, identificar falacias lógicas y distinguir entre hechos y opiniones.',
  explanation: [
    'Un texto argumentativo busca convencer. Para evaluarlo críticamente, debemos preguntarnos: ¿La tesis está bien fundamentada? ¿Los argumentos son sólidos? ¿Hay falacias lógicas?',
    'Distinguir hechos de opiniones:',
    '• Hecho: Afirmación comprobable. Ej: "El agua hierve a 100 °C".',
    '• Opinión: Juicio personal o interpretación. Ej: "El agua es el mejor líquido".',
    'Falacias lógicas comunes:',
    '• Ataque personal (ad hominem): Descalificar a la persona en lugar del argumento.',
    '• Apelación a la autoridad: Usar la opinión de un famoso que no es experto en el tema.',
    '• Generalización apresurada: Sacar conclusiones generales de pocos casos.',
    '• Falsa dicotomía: Presentar solo dos opciones cuando hay más.',
  ],
  keyConcepts: [
    { term: 'Hecho', definition: 'Afirmación verificable objetivamente.' },
    { term: 'Opinión', definition: 'Juicio personal no verificable.' },
    { term: 'Falacia', definition: 'Argumento incorrecto que parece válido pero no lo es.' },
    { term: 'Ad hominem', definition: 'Falacia que ataca a la persona en vez del argumento.' },
  ],
  workedExample: {
    statement: 'Analiza críticamente: "No deberías escuchar a Juan sobre economía; es un mal estudiante." ¿Qué tipo de falacia contiene?',
    steps: [
      'En lugar de evaluar el argumento de Juan, se ataca su persona (mal estudiante).',
      'Esto es una falacia ad hominem.',
      'No se refuta el argumento, sino que se descalifica al emisor.',
    ],
    result: 'Falacia ad hominem.',
  },
  summary: [
    'Hecho = comprobable. Opinión = personal.',
    'Las falacias son argumentos engañosos.',
    'Ad hominem ataca a la persona.',
    'Generalización apresurada = conclusiones de pocos casos.',
  ],
  questionIds: ['habver-l6-q1', 'habver-l6-q2', 'habver-l6-q3', 'habver-l6-q4', 'habver-l6-q5'],
  reviewTips: [
    'Lee editoriales y busca la tesis y los argumentos.',
    'Identifica falacias en anuncios y discursos.',
  ],
};