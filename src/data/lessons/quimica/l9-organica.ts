import type { Lesson } from '../../types';

export const quiL9: Lesson = {
  id: 'qui-l9',
  subjectId: 'quimica',
  order: 9,
  title: 'Química orgánica básica: alcanos, alquenos y grupos funcionales',
  objective: 'Comprender los fundamentos de la química del carbono, incluyendo alcanos, alquenos, alquinos y grupos funcionales.',
  explanation: [
    'La química orgánica estudia los compuestos del carbono. El carbono es especial porque puede formar cadenas y anillos estables, y unirse con muchos elementos (H, O, N, etc.).',
    'Hidrocarburos: Compuestos formados solo por carbono e hidrógeno.',
    '• Alcanos: Solo tienen enlaces simples (C-C). Fórmula general: CnH2n+2. Ej: metano (CH₄), etano (C₂H₆), propano (C₃H₈).',
    '• Alquenos: Tienen al menos un enlace doble (C=C). Fórmula: CnH2n. Ej: eteno (C₂H₄).',
    '• Alquinos: Tienen al menos un enlace triple (C≡C). Fórmula: CnH2n-2. Ej: etino (C₂H₂).',
    'Grupos funcionales: Átomos o grupos de átomos que dan propiedades específicas a los compuestos orgánicos.',
    '• Alcoholes: Grupo hidroxilo (-OH). Ej: etanol (CH₃-CH₂-OH).',
    '• Ácidos carboxílicos: Grupo carboxilo (-COOH). Ej: ácido acético (CH₃COOH).',
    '• Aminas: Grupo amino (-NH₂).',
    'Polímeros: Moléculas gigantes formadas por la repetición de unidades pequeñas llamadas monómeros. Ejemplos: plásticos (polietileno), proteínas, ADN.',
  ],
  keyConcepts: [
    { term: 'Química orgánica', definition: 'Estudio de los compuestos del carbono.' },
    { term: 'Alcano', definition: 'Hidrocarburo con solo enlaces simples (CnH2n+2).' },
    { term: 'Alqueno', definition: 'Hidrocarburo con al menos un enlace doble (CnH2n).' },
    { term: 'Alquino', definition: 'Hidrocarburo con al menos un enlace triple (CnH2n-2).' },
    { term: 'Grupo funcional', definition: 'Grupo de átomos que define las propiedades de un compuesto.' },
    { term: 'Polímero', definition: 'Macromolécula formada por la repetición de monómeros.' },
  ],
  workedExample: {
    statement: '¿Qué tipo de compuesto es el CH₃-CH₂-OH?',
    steps: [
      'Tiene el grupo -OH unido a un carbono.',
      'El grupo -OH es el grupo funcional de los alcoholes.',
      'Específicamente, es etanol (alcohol etílico).',
    ],
    result: 'Es un alcohol (etanol).',
  },
  summary: [
    'Alcanos: solo enlaces simples (CnH2n+2).',
    'Alquenos: enlace doble (CnH2n).',
    'Alquinos: enlace triple (CnH2n-2).',
    'Alcoholes: -OH.',
    'Ácidos carboxílicos: -COOH.',
    'Polímeros: repetición de monómeros.',
  ],
  questionIds: ['qui-l9-q1', 'qui-l9-q2', 'qui-l9-q3', 'qui-l9-q4', 'qui-l9-q5', 'qui-l9-q6', 'qui-l9-q7', 'qui-l9-q8'],
  reviewTips: [
    'Memoriza las fórmulas generales de alcanos, alquenos y alquinos.',
    'Asocia cada grupo funcional con su nombre.',
  ],
};