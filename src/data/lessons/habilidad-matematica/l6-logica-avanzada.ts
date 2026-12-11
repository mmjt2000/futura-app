import type { Lesson } from '../../types';

export const habMatL6: Lesson = {
  id: 'habmat-l6',
  subjectId: 'habilidad-matematica',
  order: 6,
  title: 'Razonamiento lógico avanzado y silogismos',
  objective: 'Resolver problemas de lógica deductiva, silogismos y paradojas sencillas.',
  explanation: [
    'El razonamiento lógico deductivo consiste en llegar a una conclusión a partir de premisas generales.',
    'Un silogismo es un argumento con dos premisas y una conclusión. Ejemplo:',
    '• Premisa 1: Todos los humanos son mortales.',
    '• Premisa 2: Sócrates es humano.',
    '• Conclusión: Sócrates es mortal.',
    'Los silogismos pueden ser válidos o inválidos. Un silogismo es válido si la conclusión se deriva necesariamente de las premisas.',
    'Errores comunes:',
    '• Afirmar el consecuente: "Si llueve, la calle se moja. La calle está mojada, entonces llovió." (Falso: podría haberse mojado por otra razón).',
    '• Negar el antecedente: "Si llueve, la calle se moja. No llueve, entonces la calle no está mojada." (Falso: podría estar mojada por otra razón).',
    'Estrategia: usa diagramas de Venn o tablas de verdad para verificar la validez.',
  ],
  keyConcepts: [
    { term: 'Silogismo', definition: 'Argumento con dos premisas y una conclusión.' },
    { term: 'Premisa', definition: 'Afirmación que se toma como verdadera en un argumento.' },
    { term: 'Conclusión', definition: 'Afirmación que se deriva de las premisas.' },
    { term: 'Validez', definition: 'Propiedad de un argumento donde la conclusión se sigue necesariamente de las premisas.' },
  ],
  workedExample: {
    statement: 'Analiza el silogismo: "Todos los perros son mamíferos. Algunos mamíferos vuelan. Por lo tanto, algunos perros vuelan." ¿Es válido?',
    steps: [
      'Premisa 1: Todos los perros son mamíferos.',
      'Premisa 2: Algunos mamíferos vuelan (por ejemplo, los murciélagos).',
      'Conclusión: Algunos perros vuelan.',
      '¿Se sigue necesariamente? No. Los perros son mamíferos, pero no todos los mamíferos vuelan. La conclusión no es válida.',
    ],
    result: 'El silogismo NO es válido.',
  },
  summary: [
    'Silogismo: 2 premisas + 1 conclusión.',
    'Válido = la conclusión se sigue necesariamente.',
    'Errores: afirmar el consecuente o negar el antecedente.',
    'Usa diagramas de Venn para verificar.',
  ],
  questionIds: ['habmat-l6-q1', 'habmat-l6-q2', 'habmat-l6-q3', 'habmat-l6-q4', 'habmat-l6-q5'],
  reviewTips: [
    'Practica con silogismos cotidianos.',
    'Dibuja diagramas de Venn para ver relaciones.',
  ],
};