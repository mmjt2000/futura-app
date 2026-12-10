import type { Lesson } from '../../types';

export const civL3: Lesson = {
  id: 'civ-l3',
  subjectId: 'formacion-civica',
  order: 3,
  title: 'Valores y ética ciudadana',
  objective: 'Identificar los valores fundamentales para la convivencia (respeto, responsabilidad, justicia, solidaridad) y aplicarlos en situaciones cotidianas.',
  explanation: [
    'Los valores son principios que guían nuestro comportamiento para vivir en armonía con los demás.',
    'Valores fundamentales para la convivencia:',
    '• Respeto: Reconocer y valorar los derechos y opiniones de los demás.',
    '• Responsabilidad: Cumplir con nuestras obligaciones y asumir las consecuencias de nuestros actos.',
    '• Justicia: Dar a cada uno lo que le corresponde, tratando a todos por igual.',
    '• Solidaridad: Ayudar a quienes lo necesitan sin esperar nada a cambio.',
    '• Tolerancia: Aceptar las diferencias de opinión, cultura o religión.',
    '• Honestidad: Decir la verdad y actuar con transparencia.',
    'La ética ciudadana es la aplicación de estos valores en la vida pública: respetar las leyes, cuidar el medio ambiente, participar en la comunidad y rechazar la corrupción.',
    'Los valores se aprenden en la familia, la escuela y la sociedad, y se ponen en práctica en la vida diaria.',
  ],
  keyConcepts: [
    { term: 'Valor', definition: 'Principio que guía el comportamiento para vivir en armonía.' },
    { term: 'Respeto', definition: 'Reconocer y valorar los derechos y opiniones de los demás.' },
    { term: 'Responsabilidad', definition: 'Cumplir obligaciones y asumir consecuencias.' },
    { term: 'Solidaridad', definition: 'Ayudar a los demás sin esperar nada a cambio.' },
    { term: 'Ética ciudadana', definition: 'Aplicación de valores en la vida pública.' },
  ],
  workedExample: {
    statement: 'Un compañero de clase está siendo molestado por otros. ¿Qué valor te motiva a intervenir y por qué?',
    steps: [
      'La situación es injusta: alguien está siendo agredido.',
      'El valor de la solidaridad me motiva a ayudar al compañero.',
      'El valor del respeto me impulsa a tratar a todos con dignidad.',
      'Intervenir demuestra ética y responsabilidad ciudadana.',
    ],
    result: 'Solidaridad y respeto: ayudar al compañero y tratar a todos con dignidad.',
  },
  summary: [
    'Valores: respeto, responsabilidad, justicia, solidaridad, tolerancia, honestidad.',
    'La ética ciudadana aplica estos valores en la vida pública.',
    'Los valores se aprenden y se practican diariamente.',
    'Rechazar la corrupción y cuidar el entorno son actos éticos.',
  ],
  questionIds: ['civ-l3-q1', 'civ-l3-q2', 'civ-l3-q3', 'civ-l3-q4', 'civ-l3-q5'],
  reviewTips: [
    'Identifica ejemplos de valores en tu vida diaria.',
    'Reflexiona sobre situaciones donde aplicarías la solidaridad o la justicia.',
  ],
};