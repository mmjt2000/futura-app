import type { Lesson } from '../../types';

export const histL7: Lesson = {
  id: 'hist-l7',
  subjectId: 'historia',
  order: 7,
  title: 'Mundialización y mundo contemporáneo',
  objective: 'Comprender el proceso de globalización, sus características y los principales desafíos del siglo XXI.',
  explanation: [
    'La globalización (ou mondialisation) es el proceso de interconexión económica, política, social y cultural entre los países del mundo.',
    'Se aceleró en la segunda mitad del siglo XX, especialmente después de la caída del Muro de Berlín (1989) y el fin de la Guerra Fría.',
    'Características de la globalización:',
    '• Económica: Libre comercio, empresas multinacionales, flujos de capital.',
    '• Tecnológica: Internet, telecomunicaciones, redes sociales.',
    '• Cultural: Intercambio de ideas, música, comida, idiomas; pero también riesgo de pérdida de identidades locales.',
    '• Política: Organismos internacionales (ONU, OMC, FMI) que regulan las relaciones entre países.',
    'Desafíos del siglo XXI: desigualdad económica, cambio climático, migraciones masivas, conflictos armados, pandemias y la brecha digital.',
    'La globalización tiene ventajas (acceso a bienes, tecnología, comunicación) y desventajas (desigualdad, explotación laboral, contaminación).',
  ],
  keyConcepts: [
    { term: 'Globalización', definition: 'Interconexión económica, política y cultural entre países.' },
    { term: 'Multinacional', definition: 'Empresa que opera en varios países.' },
    { term: 'Brecha digital', definition: 'Desigualdad en el acceso a la tecnología.' },
    { term: 'ONU', definition: 'Organización de las Naciones Unidas, fundada en 1945.' },
  ],
  workedExample: {
    statement: '¿Cuál es una ventaja y una desventaja de la globalización?',
    steps: [
      'Ventaja: acceso a productos y tecnologías de todo el mundo, comunicación instantánea.',
      'Desventaja: aumento de la desigualdad, pérdida de empleos locales, contaminación por transporte de mercancías.',
    ],
    result: 'Ventaja: acceso a bienes y comunicación. Desventaja: desigualdad y contaminación.',
  },
  summary: [
    'Globalización = interconexión mundial.',
    'Se aceleró tras la Guerra Fría (1989).',
    'Aspectos: económico, tecnológico, cultural, político.',
    'Desafíos: desigualdad, cambio climático, migraciones.',
    'Ventajas y desventajas coexisten.',
  ],
  questionIds: ['hist-l7-q1', 'hist-l7-q2', 'hist-l7-q3', 'hist-l7-q4', 'hist-l7-q5'],
  reviewTips: [
    'Relaciona la globalización con ejemplos cotidianos (comida, ropa, tecnología).',
    'Identifica ventajas y desventajas en tu entorno.',
  ],
};