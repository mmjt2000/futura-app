import type { Lesson } from '../../types';

export const bioL2: Lesson = {
  id: 'bio-l2',
  subjectId: 'biologia',
  order: 2,
  title: 'Genética básica: herencia y leyes de Mendel',
  objective: 'Comprender los conceptos básicos de la herencia genética y aplicar la primera ley de Mendel para predecir rasgos.',
  explanation: [
    'La genética estudia cómo se transmiten los rasgos de padres a hijos.',
    'El ADN contiene los genes, que son las unidades de herencia. Cada gen tiene dos versiones (alelos): uno del padre y uno de la madre.',
    'Los alelos pueden ser dominantes (se expresan siempre) o recesivos (solo se expresan si hay dos copias).',
    'Primera ley de Mendel (ley de la segregación): Al cruzar dos individuos heterocigotos (Aa), la descendencia tiene una proporción de 3:1 entre el rasgo dominante y el recesivo.',
    'Cuadro de Punnett: Es una herramienta para predecir las combinaciones posibles de alelos en la descendencia.',
  ],
  keyConcepts: [
    { term: 'Gen', definition: 'Unidad de herencia que contiene información para un rasgo.' },
    { term: 'Alelo', definition: 'Cada una de las versiones de un gen (dominante o recesivo).' },
    { term: 'Homocigoto', definition: 'Individuo que tiene dos alelos iguales (AA o aa).' },
    { term: 'Heterocigoto', definition: 'Individuo que tiene dos alelos diferentes (Aa).' },
    { term: 'Genotipo', definition: 'La combinación de alelos de un individuo.' },
    { term: 'Fenotipo', definition: 'La característica observable (ej. color de ojos).' },
  ],
  workedExample: {
    statement: 'Si cruzamos dos plantas heterocigotas (Aa) para el color de flor (A = rojo dominante, a = blanco recesivo), ¿qué proporción de flores blancas tendrán?',
    steps: [
      'Padres: Aa × Aa.',
      'Cuadro de Punnett: Aa × Aa → AA, Aa, Aa, aa.',
      'Genotipos: 1 AA, 2 Aa, 1 aa.',
      'Fenotipos: 3 rojas (AA y Aa) y 1 blanca (aa).',
      'Proporción de blancas: 1/4 (25%).',
    ],
    result: '25% de flores blancas.',
  },
  summary: [
    'Gen = unidad de herencia.',
    'Alelo dominante se expresa siempre; recesivo solo si hay dos copias.',
    'Cuadro de Punnett predice proporciones.',
    'Cruce Aa × Aa → 3:1 (dominante:recesivo).',
  ],
  questionIds: ['bio-l2-q1', 'bio-l2-q2', 'bio-l2-q3', 'bio-l2-q4', 'bio-l2-q5'],
  reviewTips: [
    'Practica con cuadros de Punnett.',
    'Distingue genotipo (letras) de fenotipo (característica visible).',
  ],
};