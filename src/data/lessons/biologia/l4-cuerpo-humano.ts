import type { Lesson } from '../../types';

export const bioL4: Lesson = {
  id: 'bio-l4',
  subjectId: 'biologia',
  order: 4,
  title: 'Cuerpo humano y salud: sistemas y nutrición',
  objective: 'Identificar los principales sistemas del cuerpo humano (digestivo, respiratorio, circulatorio) y comprender la importancia de una buena nutrición.',
  explanation: [
    'El cuerpo humano está formado por varios sistemas que trabajan juntos para mantener la vida.',
    'Sistema digestivo: Transforma los alimentos en nutrientes que el cuerpo puede absorber. Incluye boca, esófago, estómago, intestinos, hígado y páncreas.',
    'Sistema respiratorio: Intercambia gases (oxígeno y dióxido de carbono) con el ambiente. Incluye nariz, tráquea, bronquios y pulmones.',
    'Sistema circulatorio: Transporta la sangre, los nutrientes y el oxígeno por todo el cuerpo. Incluye el corazón, las arterias, las venas y los capilares.',
    'Nutrición: Una dieta equilibrada debe incluir proteínas, carbohidratos, grasas, vitaminas y minerales. El exceso de azúcar y grasas puede causar obesidad y enfermedades.',
    'La salud también depende de la higiene, el ejercicio y el descanso.',
  ],
  keyConcepts: [
    { term: 'Sistema digestivo', definition: 'Procesa los alimentos y absorbe los nutrientes.' },
    { term: 'Sistema respiratorio', definition: 'Intercambia oxígeno y dióxido de carbono.' },
    { term: 'Sistema circulatorio', definition: 'Transporta sangre, nutrientes y oxígeno.' },
    { term: 'Nutrición', definition: 'Proceso de obtener y aprovechar los nutrientes de los alimentos.' },
    { term: 'Dieta equilibrada', definition: 'Aquella que incluye todos los nutrientes necesarios en las proporciones adecuadas.' },
  ],
  workedExample: {
    statement: 'Una persona consume mucha comida chatarra y no hace ejercicio. ¿Qué riesgos para la salud tiene?',
    steps: [
      'Exceso de calorías y grasas saturadas.',
      'Falta de actividad física.',
      'Esto puede llevar a obesidad, diabetes tipo 2, problemas cardíacos y otras enfermedades.',
    ],
    result: 'Riesgo de obesidad, diabetes y enfermedades cardiovasculares.',
  },
  summary: [
    'Sistemas digestivo, respiratorio y circulatorio son clave para la vida.',
    'Una dieta equilibrada incluye proteínas, carbohidratos, grasas, vitaminas y minerales.',
    'El ejercicio y el descanso son fundamentales para la salud.',
    'La comida chatarra en exceso es dañina.',
  ],
  questionIds: ['bio-l4-q1', 'bio-l4-q2', 'bio-l4-q3', 'bio-l4-q4', 'bio-l4-q5'],
  reviewTips: [
    'Dibuja un esquema de los sistemas y sus funciones.',
    'Revisa la rueda de los alimentos o el plato del buen comer.',
  ],
};