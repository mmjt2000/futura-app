import type { Lesson } from '../../types';

export const bioL11: Lesson = {
  id: 'bio-l11',
  subjectId: 'biologia',
  order: 11,
  title: 'Sistemas del cuerpo humano: nervioso, circulatorio, respiratorio y excretor',
  objective: 'Identificar las funciones principales de los sistemas nervioso, circulatorio, respiratorio y excretor, y los órganos que los componen.',
  explanation: [
    'El cuerpo humano está formado por sistemas que trabajan juntos para mantener la vida.',
    'Sistema nervioso: Coordina y controla todas las funciones del cuerpo. Sus unidades básicas son las neuronas. El cerebelo controla el equilibrio y la coordinación. Enfermedades: Parkinson (falta de dopamina), Alzheimer.',
    'Sistema circulatorio: Transporta sangre, nutrientes y oxígeno. El corazón bombea la sangre. Los glóbulos rojos transportan oxígeno, los glóbulos blancos defienden contra infecciones, y las plaquetas coagulan la sangre. Tipos de sangre: O- es donador universal, AB+ es receptor universal.',
    'Sistema respiratorio: Intercambia gases (O₂ y CO₂). Los alvéolos pulmonares son donde ocurre el intercambio. Incluye nariz, tráquea, bronquios y pulmones.',
    'Sistema excretor: Filtra la sangre y elimina desechos. Los riñones producen orina y regulan el equilibrio de agua y sales.',
    'Sistema endocrino: Produce hormonas que regulan funciones. La insulina (páncreas) regula la glucosa en sangre.',
    'Sistema nervioso (ojo): El cristalino enfoca la luz en la retina.',
  ],
  keyConcepts: [
    { term: 'Neurona', definition: 'Unidad básica del sistema nervioso.' },
    { term: 'Alvéolo', definition: 'Saco pulmonar donde ocurre el intercambio de gases.' },
    { term: 'Glóbulos rojos', definition: 'Transportan oxígeno.' },
    { term: 'Glóbulos blancos', definition: 'Defienden contra infecciones.' },
    { term: 'Riñón', definition: 'Filtra la sangre y produce orina.' },
    { term: 'Insulina', definition: 'Hormona que regula la glucosa en sangre.' },
  ],
  workedExample: {
    statement: '¿Cuál es la función de los glóbulos blancos?',
    steps: [
      'Los glóbulos blancos (leucocitos) son parte del sistema inmunológico.',
      'Su función es defender al cuerpo contra infecciones y patógenos.',
    ],
    result: 'Defender al cuerpo contra infecciones.',
  },
  summary: [
    'Sistema nervioso: coordina y controla.',
    'Sistema circulatorio: transporta sangre.',
    'Sistema respiratorio: intercambia gases.',
    'Sistema excretor: filtra y elimina desechos.',
    'Insulina: regula la glucosa.',
    'O- donador universal, AB+ receptor universal.',
  ],
  questionIds: ['bio-l11-q1', 'bio-l11-q2', 'bio-l11-q3', 'bio-l11-q4', 'bio-l11-q5', 'bio-l11-q6', 'bio-l11-q7', 'bio-l11-q8', 'bio-l11-q9', 'bio-l11-q10', 'bio-l11-q11', 'bio-l11-q12'],
  reviewTips: [
    'Asocia cada sistema con sus órganos principales.',
    'Memoriza los tipos de sangre (donador y receptor universal).',
  ],
};