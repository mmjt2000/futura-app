import type { Lesson } from '../../types';

export const civL4: Lesson = {
  id: 'civ-l4',
  subjectId: 'formacion-civica',
  order: 4,
  title: 'Cultura de paz y resolución de conflictos',
  objective: 'Comprender los conceptos de cultura de paz, conflicto y las estrategias para resolverlos de manera pacífica y constructiva.',
  explanation: [
    'La cultura de paz es un conjunto de valores, actitudes y comportamientos que rechazan la violencia y buscan prevenir los conflictos atacando sus causas a través del diálogo y la negociación.',
    'Un conflicto es una situación en la que dos o más partes tienen intereses, necesidades o valores que se perciben como incompatibles.',
    'Los conflictos no son necesariamente negativos: pueden ser una oportunidad para el cambio y el crecimiento si se manejan bien.',
    'Estrategias para resolver conflictos pacíficamente:',
    '• Diálogo: Hablar abierta y respetuosamente para entender las razones del otro.',
    '• Negociación: Buscar un acuerdo que beneficie a ambas partes.',
    '• Mediación: Un tercero neutral ayuda a las partes a encontrar una solución.',
    '• Conciliación: Un tercero propone soluciones, pero son las partes quienes deciden.',
    '• Arbitraje: Un tercero decide la solución (solo en casos formales).',
    'Para construir una cultura de paz, es fundamental practicar la empatía (ponerse en el lugar del otro), la tolerancia y el respeto a la diversidad.',
  ],
  keyConcepts: [
    { term: 'Cultura de paz', definition: 'Conjunto de valores y acciones que rechazan la violencia y buscan el diálogo.' },
    { term: 'Conflicto', definition: 'Situación en la que dos o más partes tienen intereses incompatibles.' },
    { term: 'Mediación', definition: 'Un tercero neutral ayuda a las partes a encontrar una solución.' },
    { term: 'Empatía', definition: 'Capacidad de ponerse en el lugar del otro.' },
  ],
  workedExample: {
    statement: 'Dos compañeros de clase discuten porque uno quiere hacer el trabajo de una manera y el otro de otra. ¿Cómo pueden resolver el conflicto de manera pacífica?',
    steps: [
      'Identificar el problema: no se ponen de acuerdo en la forma de hacer el trabajo.',
      'Escucharse mutuamente con respeto (diálogo).',
      'Buscar una solución que combine ambas ideas (negociación).',
      'Si no llegan a un acuerdo, pedir ayuda a un mediador (el profesor).',
    ],
    result: 'Usar el diálogo, la negociación y, si es necesario, la mediación para llegar a un acuerdo.',
  },
  summary: [
    'Cultura de paz = rechazo a la violencia y búsqueda de diálogo.',
    'El conflicto puede ser una oportunidad de mejora.',
    'Estrategias: diálogo, negociación, mediación.',
    'La empatía es clave para entender al otro.',
    'El respeto y la tolerancia construyen paz.',
  ],
  questionIds: ['civ-l4-q1', 'civ-l4-q2', 'civ-l4-q3', 'civ-l4-q4', 'civ-l4-q5'],
  reviewTips: [
    'Practica la escucha activa con tus compañeros.',
    'Reflexiona sobre conflictos recientes y cómo podrías haberlos resuelto mejor.',
  ],
};