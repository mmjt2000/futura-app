import type { Lesson } from '../../types';

export const quiL2: Lesson = {
  id: 'qui-l2',
  subjectId: 'quimica',
  order: 2,
  title: 'Estructura atómica y tabla periódica',
  objective: 'Identificar las partes del átomo (protones, neutrones, electrones) y comprender cómo se organiza la tabla periódica.',
  explanation: [
    'El átomo es la unidad más pequeña de un elemento químico que conserva sus propiedades.',
    'Está formado por un núcleo (protones y neutrones) y una corteza (electrones).',
    '• Protones: Tienen carga positiva (+). Su número determina el elemento químico (número atómico, Z).',
    '• Neutrones: No tienen carga (neutros). Su número puede variar (isótopos).',
    '• Electrones: Tienen carga negativa (-). Giran alrededor del núcleo en niveles de energía.',
    'La tabla periódica ordena los elementos por número atómico creciente. Se organiza en:',
    '• Grupos (columnas): Elementos con propiedades químicas similares.',
    '• Períodos (filas): Indican el número de niveles de energía.',
    'Los metales están a la izquierda, los no metales a la derecha, y los gases nobles en el extremo derecho.',
  ],
  keyConcepts: [
    { term: 'Protón', definition: 'Partícula con carga positiva en el núcleo. Define el elemento.' },
    { term: 'Neutrón', definition: 'Partícula sin carga en el núcleo.' },
    { term: 'Electrón', definition: 'Partícula con carga negativa que orbita el núcleo.' },
    { term: 'Número atómico (Z)', definition: 'Número de protones en el núcleo.' },
    { term: 'Isótopo', definition: 'Átomos del mismo elemento con diferente número de neutrones.' },
  ],
  workedExample: {
    statement: 'Un átomo tiene 11 protones, 12 neutrones y 11 electrones. ¿Qué elemento es y cuál es su número másico?',
    steps: [
      'Número atómico (Z) = número de protones = 11. El elemento con Z=11 es el Sodio (Na).',
      'Número másico (A) = protones + neutrones = 11 + 12 = 23.',
      'Como tiene 11 electrones, es un átomo neutro (sin carga).',
    ],
    result: 'Es Sodio (Na), con número másico 23.',
  },
  summary: [
    'Protones (+) definen el elemento.',
    'Neutrones (0) y electrones (-) completan el átomo.',
    'Z = número de protones. A = protones + neutrones.',
    'La tabla periódica ordena por Z creciente.',
    'Grupos = columnas (propiedades similares), Períodos = filas.',
  ],
  questionIds: ['qui-l2-q1', 'qui-l2-q2', 'qui-l2-q3', 'qui-l2-q4', 'qui-l2-q5'],
  reviewTips: [
    'Memoriza los primeros 20 elementos de la tabla periódica.',
    'Distingue entre número atómico (Z) y número másico (A).',
  ],
};