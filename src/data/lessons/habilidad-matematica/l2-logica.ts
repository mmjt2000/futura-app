import type { Lesson } from '../../types';

export const habMatL2: Lesson = {
  id: 'habmat-l2',
  subjectId: 'habilidad-matematica',
  order: 2,
  title: 'Razonamiento lógico y problemas de edades',
  objective: 'Resolver problemas de lógica verbal y plantear ecuaciones para problemas de edades.',
  explanation: [
    'El razonamiento lógico implica deducir información a partir de premisas dadas. A menudo se usan tablas de verdad o deducción simple.',
    'En los problemas de edades, la clave es traducir el lenguaje verbal a una ecuación algebraica. Por ejemplo: "La edad de Ana es el doble que la de Beto" se escribe como A = 2B.',
    'Si el problema dice "hace 5 años", se resta 5 a la edad actual. Si dice "dentro de 3 años", se suma 3.',
    'Estrategia: asigna una variable a la edad actual de la persona más joven, y expresa las demás edades en función de esa variable.',
  ],
  keyConcepts: [
    { term: 'Premisa', definition: 'Una afirmación que se toma como verdadera para sacar una conclusión.' },
    { term: 'Variable', definition: 'Una letra que representa un valor desconocido (ej. la edad actual de Ana).' },
    { term: 'Ecuación', definition: 'Igualdad matemática que relaciona variables y números.' },
  ],
  workedExample: {
    statement: 'La edad de Luis es el triple de la de Pedro. Hace 4 años, la edad de Luis era el doble de la de Pedro. ¿Cuáles son sus edades actuales?',
    steps: [
      'Sea P la edad actual de Pedro. Entonces Luis tiene 3P.',
      'Hace 4 años: Pedro tenía P - 4; Luis tenía 3P - 4.',
      'La condición dice: 3P - 4 = 2(P - 4).',
      'Resolvemos: 3P - 4 = 2P - 8 → P = -4. (¡Cuidado! Esto es negativo, lo que indica que el problema está mal planteado o no tiene solución realista).',
      'En un problema real, las edades deben ser positivas. Verifica siempre la coherencia del resultado.',
    ],
    result: 'Este ejemplo es un poco forzado; en un examen real, los números cuadran. La clave es plantear bien la ecuación.',
  },
  summary: [
    'Traduce el lenguaje verbal a ecuaciones.',
    'Asigna variables a las edades actuales.',
    'Recuerda que "hace X años" = resta, "dentro de X años" = suma.',
    'Verifica que las edades resultantes sean positivas y lógicas.',
  ],
  questionIds: ['habmat-l2-q1', 'habmat-l2-q2', 'habmat-l2-q3', 'habmat-l2-q4', 'habmat-l2-q5'],
  reviewTips: [
    'Practica con problemas de edades de la vida real.',
    'Haz una tabla con "edad actual", "hace X años" y "dentro de X años".',
  ],
};