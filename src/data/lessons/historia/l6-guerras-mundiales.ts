import type { Lesson } from '../../types';

export const histL6: Lesson = {
  id: 'hist-l6',
  subjectId: 'historia',
  order: 6,
  title: 'Las Guerras Mundiales (1914-1945)',
  objective: 'Comprender las causas, el desarrollo y las consecuencias de la Primera y Segunda Guerra Mundial.',
  explanation: [
    'La Primera Guerra Mundial (1914-1918) enfrentó a las Potencias Centrales (Alemania, Austria-Hungría, Imperio Otomano) contra los Aliados (Francia, Reino Unido, Rusia, luego EE.UU.).',
    'Causas de la Primera Guerra: el asesinato del archiduque Francisco Fernando, el nacionalismo, el militarismo y las alianzas. Tras la guerra, se firmó el Tratado de Versalles, que impuso duras condiciones a Alemania.',
    'La Segunda Guerra Mundial (1939-1945) fue el conflicto más mortífero de la historia. Enfrentó a los Aliados (Reino Unido, URSS, EE.UU., China) contra las Potencias del Eje (Alemania nazi, Italia fascista, Japón).',
    'Causas de la Segunda Guerra: el ascenso de los regímenes totalitarios (Hitler en Alemania, Mussolini en Italia), el resentimiento por el Tratado de Versalles y la política de apaciguamiento.',
    'Consecuencias: la creación de la ONU (1945), la división del mundo en bloques (Guerra Fría), la descolonización de África y Asia, y el Holocausto (genocidio de millones de judíos y otros grupos).',
  ],
  keyConcepts: [
    { term: 'Primera Guerra Mundial', definition: 'Conflicto de 1914-1918, originado por tensiones nacionalistas y alianzas.' },
    { term: 'Tratado de Versalles', definition: 'Acuerdo que puso fin a la Primera Guerra e impuso sanciones a Alemania.' },
    { term: 'Segunda Guerra Mundial', definition: 'Conflicto de 1939-1945, el más mortífero de la historia.' },
    { term: 'ONU', definition: 'Organización de las Naciones Unidas, creada en 1945 para mantener la paz.' },
    { term: 'Holocausto', definition: 'Genocidio de judíos y otros grupos por el régimen nazi.' },
  ],
  workedExample: {
    statement: '¿Qué evento marcó el inicio de la Primera Guerra Mundial?',
    steps: [
      'En 1914, el archiduque Francisco Fernando de Austria-Hungría fue asesinado en Sarajevo.',
      'Austria-Hungría declaró la guerra a Serbia.',
      'Las alianzas (Triple Entente y Triple Alianza) arrastraron a otras potencias al conflicto.',
    ],
    result: 'El asesinato del archiduque Francisco Fernando.',
  },
  summary: [
    '1ª Guerra: 1914-1918. Causas: nacionalismo y asesinato del archiduque.',
    'Tratado de Versalles: dura sanción a Alemania.',
    '2ª Guerra: 1939-1945. Causas: totalitarismo y resentimiento.',
    'Consecuencias: ONU, Guerra Fría, descolonización.',
  ],
  questionIds: ['hist-l6-q1', 'hist-l6-q2', 'hist-l6-q3', 'hist-l6-q4', 'hist-l6-q5'],
  reviewTips: [
    'Haz una línea del tiempo con 1914, 1918, 1939, 1945.',
    'Relaciona las dos guerras con sus causas y consecuencias.',
  ],
};