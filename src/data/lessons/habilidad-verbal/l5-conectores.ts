import type { Lesson } from '../../types';

export const habVerL5: Lesson = {
  id: 'habver-l5',
  subjectId: 'habilidad-verbal',
  order: 5,
  title: 'Conectores lógicos y relaciones semánticas',
  objective: 'Identificar los diferentes tipos de conectores (adición, contraste, causa, consecuencia) y su función en el texto.',
  explanation: [
    'Los conectores son palabras o frases que unen ideas y establecen relaciones lógicas entre ellas. Son como "señales de tráfico" que guían al lector.',
    'Tipos de conectores:',
    '• Adición: Suman información. (además, también, asimismo, por otro lado).',
    '• Contraste: Oponen ideas. (sin embargo, no obstante, pero, aunque).',
    '• Causa: Explican el motivo. (porque, ya que, debido a, puesto que).',
    '• Consecuencia: Indican el resultado. (por lo tanto, en consecuencia, así que, de modo que).',
    '• Ejemplificación: Dan ejemplos. (por ejemplo, como, es decir).',
    'Identificar el conector correcto ayuda a entender la intención del autor y la relación entre las ideas.',
  ],
  keyConcepts: [
    { term: 'Conector', definition: 'Palabra o frase que une ideas y establece una relación lógica.' },
    { term: 'Adición', definition: 'Relación que suma información.' },
    { term: 'Contraste', definition: 'Relación que opone ideas.' },
    { term: 'Causa', definition: 'Relación que explica el motivo de algo.' },
    { term: 'Consecuencia', definition: 'Relación que indica el resultado de algo.' },
  ],
  workedExample: {
    statement: 'Elige el conector adecuado: "Estudió mucho; ______, aprobó el examen."',
    steps: [
      'La primera parte (estudió mucho) es la causa.',
      'La segunda parte (aprobó) es la consecuencia.',
      'El conector debe indicar consecuencia: por lo tanto, en consecuencia, así que.',
    ],
    result: '"Estudió mucho; por lo tanto, aprobó el examen."',
  },
  summary: [
    'Adición: además, también.',
    'Contraste: sin embargo, no obstante.',
    'Causa: porque, ya que.',
    'Consecuencia: por lo tanto, en consecuencia.',
    'Ejemplificación: por ejemplo, como.',
  ],
  questionIds: ['habver-l5-q1', 'habver-l5-q2', 'habver-l5-q3', 'habver-l5-q4', 'habver-l5-q5'],
  reviewTips: [
    'Haz una lista de conectores por categoría.',
    'Practica identificándolos en noticias y artículos.',
  ],
};