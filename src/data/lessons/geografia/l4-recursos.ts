import type { Lesson } from '../../types';

export const geoL4: Lesson = {
  id: 'geo-l4',
  subjectId: 'geografia',
  order: 4,
  title: 'Recursos naturales y desarrollo sustentable',
  objective: 'Diferenciar los recursos naturales renovables y no renovables, y comprender el concepto de desarrollo sustentable.',
  explanation: [
    'Los recursos naturales son los elementos de la naturaleza que el ser humano utiliza para satisfacer sus necesidades.',
    'Se clasifican en:',
    '• Renovables: Se regeneran naturalmente en un tiempo corto o medio. Ej: agua, suelo, bosques, energía solar, viento.',
    '• No renovables: Se agotan y tardan millones de años en formarse. Ej: petróleo, carbón, minerales, gas natural.',
    'El desarrollo sustentable (o sostenible) es aquel que satisface las necesidades del presente sin comprometer la capacidad de las generaciones futuras para satisfacer sus propias necesidades.',
    'Los tres pilares del desarrollo sustentable son:',
    '• Económico: Crecimiento económico justo.',
    '• Social: Equidad y bienestar para todos.',
    '• Ambiental: Protección de los ecosistemas y los recursos.',
    'Problemas ambientales actuales: contaminación del aire y del agua, deforestación, pérdida de biodiversidad, cambio climático.',
    'Soluciones: energías renovables, reciclaje, consumo responsable, leyes de protección ambiental.',
  ],
  keyConcepts: [
    { term: 'Recurso renovable', definition: 'Recurso que se regenera naturalmente (ej. agua, bosques).' },
    { term: 'Recurso no renovable', definition: 'Recurso que se agota y no se regenera a corto plazo (ej. petróleo).' },
    { term: 'Desarrollo sustentable', definition: 'Desarrollo que satisface las necesidades actuales sin comprometer las futuras.' },
    { term: 'Cambio climático', definition: 'Alteración del clima global por actividades humanas.' },
  ],
  workedExample: {
    statement: '¿Por qué el petróleo es un recurso no renovable?',
    steps: [
      'El petróleo se forma a partir de restos orgánicos durante millones de años.',
      'La velocidad a la que lo consumimos es mucho mayor que la velocidad a la que se forma.',
      'Por lo tanto, es un recurso que se agota y no se renueva a corto plazo.',
    ],
    result: 'Porque tarda millones de años en formarse y se consume mucho más rápido de lo que se genera.',
  },
  summary: [
    'Renovables: agua, bosques, energía solar.',
    'No renovables: petróleo, carbón, minerales.',
    'Desarrollo sustentable: equilibrio entre economía, sociedad y medio ambiente.',
    'Problemas actuales: contaminación, deforestación, cambio climático.',
    'Soluciones: energías limpias, reciclaje, consumo responsable.',
  ],
  questionIds: ['geo-l4-q1', 'geo-l4-q2', 'geo-l4-q3', 'geo-l4-q4', 'geo-l4-q5'],
  reviewTips: [
    'Identifica recursos renovables y no renovables en tu vida diaria.',
    'Reflexiona sobre acciones cotidianas para cuidar el medio ambiente.',
  ],
};