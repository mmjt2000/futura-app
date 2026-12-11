import type { Lesson } from '../../types';

export const bioL6: Lesson = {
  id: 'bio-l6',
  subjectId: 'biologia',
  order: 6,
  title: 'Fotosíntesis y respiración celular',
  objective: 'Comprender los procesos de fotosíntesis y respiración celular, y su importancia para la vida.',
  explanation: [
    'La fotosíntesis es el proceso mediante el cual las plantas, algas y algunas bacterias producen su propio alimento (glucosa) a partir de la luz solar, el agua y el dióxido de carbono.',
    'Ocurre en los cloroplastos, organelos que contienen clorofila (el pigmento verde que captura la luz solar).',
    'Ecuación general de la fotosíntesis: 6CO₂ + 6H₂O + luz solar → C₆H₁₂O₆ (glucosa) + 6O₂.',
    'La respiración celular es el proceso inverso: las células descomponen la glucosa para obtener energía (ATP), liberando dióxido de carbono y agua.',
    'Ocurre en las mitocondrias de las células eucariotas.',
    'Ecuación general de la respiración celular: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energía (ATP).',
    'Relación entre ambos procesos: la fotosíntesis produce glucosa y oxígeno, que son utilizados por la respiración celular. La respiración produce CO₂ y agua, que son utilizados por la fotosíntesis. Es un ciclo continuo.',
    'Importancia: la fotosíntesis es la base de casi todas las cadenas alimenticias y produce el oxígeno que respiramos. La respiración celular es la fuente de energía para todas las funciones vitales.',
  ],
  keyConcepts: [
    { term: 'Fotosíntesis', definition: 'Proceso de producción de glucosa a partir de luz, agua y CO₂.' },
    { term: 'Cloroplasto', definition: 'Organelo donde ocurre la fotosíntesis.' },
    { term: 'Clorofila', definition: 'Pigmento verde que captura la luz solar.' },
    { term: 'Respiración celular', definition: 'Proceso de obtención de energía a partir de glucosa.' },
    { term: 'Mitocondria', definition: 'Organelo donde ocurre la respiración celular.' },
    { term: 'ATP', definition: 'Molécula que transporta energía en las células.' },
  ],
  workedExample: {
    statement: '¿Cuál es la relación entre la fotosíntesis y la respiración celular?',
    steps: [
      'La fotosíntesis produce glucosa y oxígeno a partir de CO₂, agua y luz.',
      'La respiración celular utiliza glucosa y oxígeno para producir energía, liberando CO₂ y agua.',
      'Los productos de una son los reactivos de la otra. Forman un ciclo continuo.',
    ],
    result: 'Son procesos complementarios: los productos de uno son los reactivos del otro.',
  },
  summary: [
    'Fotosíntesis: CO₂ + H₂O + luz → glucosa + O₂.',
    'Ocurre en cloroplastos.',
    'Respiración: glucosa + O₂ → CO₂ + H₂O + energía.',
    'Ocurre en mitocondrias.',
    'Son procesos complementarios e interdependientes.',
  ],
  questionIds: ['bio-l6-q1', 'bio-l6-q2', 'bio-l6-q3', 'bio-l6-q4', 'bio-l6-q5'],
  reviewTips: [
    'Memoriza las ecuaciones de ambos procesos.',
    'Relaciona la fotosíntesis con las plantas y la respiración con los animales.',
  ],
};