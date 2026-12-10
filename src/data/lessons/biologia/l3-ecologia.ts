import type { Lesson } from '../../types';

export const bioL3: Lesson = {
  id: 'bio-l3',
  subjectId: 'biologia',
  order: 3,
  title: 'Ecología y medio ambiente',
  objective: 'Comprender los conceptos básicos de ecología (ecosistema, cadena alimenticia, ciclos biogeoquímicos) y la importancia de la biodiversidad.',
  explanation: [
    'La ecología estudia las relaciones entre los seres vivos y su entorno.',
    'Un ecosistema es el conjunto de seres vivos (biocenosis) y el medio físico (biotopo) donde interactúan.',
    'Cadena alimenticia: Muestra cómo fluye la energía de un organismo a otro. Los productores (plantas) son la base, seguidos por consumidores primarios (herbívoros), secundarios (carnívoros) y descomponedores.',
    'Ciclos biogeoquímicos: Son los ciclos de los elementos (carbono, nitrógeno, agua) entre los seres vivos y el ambiente.',
    'Biodiversidad: Es la variedad de vida en un ecosistema. Una mayor biodiversidad hace que el ecosistema sea más resistente a los cambios.',
    'Impacto humano: La contaminación, la deforestación y el cambio climático afectan negativamente a los ecosistemas.',
  ],
  keyConcepts: [
    { term: 'Ecosistema', definition: 'Conjunto de seres vivos y su medio físico interactuando.' },
    { term: 'Cadena alimenticia', definition: 'Secuencia que muestra el flujo de energía entre organismos.' },
    { term: 'Biodiversidad', definition: 'Variedad de especies en un ecosistema.' },
    { term: 'Productor', definition: 'Organismo que produce su propio alimento (plantas).' },
    { term: 'Descomponedor', definition: 'Organismo que descompone la materia orgánica (hongos, bacterias).' },
  ],
  workedExample: {
    statement: 'En una cadena alimenticia: pasto → conejo → zorro. ¿Qué pasa si desaparecen los conejos?',
    steps: [
      'Los conejos son consumidores primarios (comen pasto).',
      'Si desaparecen, el pasto crecerá sin control.',
      'Los zorros, que comen conejos, no tendrán alimento y su población disminuirá.',
      'Esto altera todo el ecosistema.',
    ],
    result: 'El pasto crecerá sin control y los zorros morirán de hambre, alterando el equilibrio del ecosistema.',
  },
  summary: [
    'Ecosistema = seres vivos + medio físico.',
    'Cadena alimenticia: productores → consumidores → descomponedores.',
    'Biodiversidad = estabilidad del ecosistema.',
    'La pérdida de una especie afecta a todo el ecosistema.',
  ],
  questionIds: ['bio-l3-q1', 'bio-l3-q2', 'bio-l3-q3', 'bio-l3-q4', 'bio-l3-q5'],
  reviewTips: [
    'Dibuja una cadena alimenticia con flechas.',
    'Identifica ejemplos de productores, consumidores y descomponedores en tu entorno.',
  ],
};