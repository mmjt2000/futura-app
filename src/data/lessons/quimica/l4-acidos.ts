import type { Lesson } from '../../types';

export const quiL4: Lesson = {
  id: 'qui-l4',
  subjectId: 'quimica',
  order: 4,
  title: 'Ácidos, bases y pH',
  objective: 'Diferenciar ácidos y bases, comprender la escala de pH y reconocer ejemplos cotidianos.',
  explanation: [
    'Los ácidos y las bases son sustancias que se encuentran en muchos productos cotidianos.',
    'Ácidos: Tienen sabor agrio (no probar en el laboratorio), reaccionan con metales produciendo hidrógeno, y cambian el papel tornasol a rojo. Ej: limón (ácido cítrico), vinagre (ácido acético), ácido clorhídrico del estómago.',
    'Bases (o álcalis): Tienen sabor amargo, son resbaladizas al tacto, y cambian el papel tornasol a azul. Ej: jabón, lejía, bicarbonato de sodio.',
    'La escala de pH mide la acidez o basicidad de una sustancia, de 0 a 14:',
    '• pH < 7: Ácido (más ácido cuanto menor sea el pH).',
    '• pH = 7: Neutro (agua pura).',
    '• pH > 7: Básico (más básico cuanto mayor sea el pH).',
    'Cuando un ácido y una base reaccionan, se neutralizan formando una sal y agua (reacción de neutralización).',
  ],
  keyConcepts: [
    { term: 'Ácido', definition: 'Sustancia que libera iones H⁺ en disolución. pH < 7.' },
    { term: 'Base', definition: 'Sustancia que libera iones OH⁻ en disolución. pH > 7.' },
    { term: 'pH', definition: 'Escala que mide la acidez o basicidad de una sustancia (0 a 14).' },
    { term: 'Neutralización', definition: 'Reacción entre un ácido y una base que produce sal y agua.' },
  ],
  workedExample: {
    statement: 'El jugo de limón tiene un pH de 2. ¿Es ácido, neutro o básico?',
    steps: [
      'La escala de pH va de 0 a 14.',
      'pH = 7 es neutro.',
      'pH menor que 7 es ácido.',
      'El pH del limón es 2, que es menor que 7, por lo que es ácido.',
    ],
    result: 'Es ácido.',
  },
  summary: [
    'Ácido: pH < 7, sabor agrio, torna rojo el tornasol.',
    'Base: pH > 7, sabor amargo, torna azul el tornasol.',
    'Neutro: pH = 7 (agua pura).',
    'Ácido + Base → Sal + Agua (neutralización).',
  ],
  questionIds: ['qui-l4-q1', 'qui-l4-q2', 'qui-l4-q3', 'qui-l4-q4', 'qui-l4-q5'],
  reviewTips: [
    'Memoriza la escala de pH y ejemplos cotidianos.',
    'Identifica ácidos y bases en productos de limpieza y alimentos.',
  ],
};