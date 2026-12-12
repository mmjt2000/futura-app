import type { Lesson } from '../../types';

export const civL6: Lesson = {
  id: 'civ-l6',
  subjectId: 'formacion-civica',
  order: 6,
  title: 'Cultura de la legalidad y estado de derecho',
  objective: 'Comprender qué es la cultura de la legalidad, el estado de derecho y la importancia de combatir la corrupción.',
  explanation: [
    'La cultura de la legalidad es el conjunto de valores, actitudes y comportamientos que promueven el respeto a las leyes y a las instituciones.',
    'El estado de derecho es un sistema en el que todos, incluidos los gobernantes, están sujetos a la ley. Nadie está por encima de ella.',
    'La corrupción es el abuso del poder público (o privado) para obtener beneficios personales. Ejemplos: sobornos, malversación de fondos, nepotismo.',
    'La transparencia gubernamental permite a los ciudadanos acceder a la información pública sobre el uso de los recursos. Es una herramienta clave contra la corrupción.',
    'La rendición de cuentas es la obligación de los gobernantes de informar y justificar sus decisiones ante los ciudadanos.',
    'En México, la Auditoría Superior de la Federación (ASF) es el órgano que fiscaliza el uso de los recursos públicos.',
    'La cultura de la legalidad se aprende desde la infancia: respetar el reglamento escolar, no copiar en los exámenes, respetar las normas de tránsito.',
    'Consecuencias de la falta de cultura de la legalidad: aumento de la corrupción, impunidad, desigualdad y desconfianza en las instituciones.',
  ],
  keyConcepts: [
    { term: 'Cultura de la legalidad', definition: 'Valores y actitudes que promueven el respeto a las leyes.' },
    { term: 'Estado de derecho', definition: 'Sistema donde todos están sujetos a la ley.' },
    { term: 'Corrupción', definition: 'Abuso del poder para beneficio personal.' },
    { term: 'Transparencia', definition: 'Acceso de los ciudadanos a la información pública.' },
    { term: 'Rendición de cuentas', definition: 'Obligación de los gobernantes de informar y justificar sus decisiones.' },
    { term: 'ASF', definition: 'Auditoría Superior de la Federación, fiscaliza los recursos públicos.' },
  ],
  workedExample: {
    statement: '¿Por qué es importante respetar las leyes?',
    steps: [
      'Las leyes garantizan derechos y resuelven conflictos.',
      'Sin leyes, habría caos y desorden.',
      'Respetar las leyes promueve la convivencia pacífica y el bien común.',
    ],
    result: 'Porque garantizan derechos, resuelven conflictos y promueven el bien común.',
  },
  summary: [
    'Cultura de la legalidad: respeto a las leyes.',
    'Estado de derecho: todos sujetos a la ley.',
    'Corrupción: abuso de poder.',
    'Transparencia: acceso a la información pública.',
    'Rendición de cuentas: obligación de informar.',
    'ASF: fiscaliza los recursos públicos.',
  ],
  questionIds: ['civ-l6-q1', 'civ-l6-q2', 'civ-l6-q3', 'civ-l6-q4', 'civ-l6-q5', 'civ-l6-q6', 'civ-l6-q7', 'civ-l6-q8', 'civ-l6-q9', 'civ-l6-q10'],
  reviewTips: [
    'Reflexiona sobre situaciones cotidianas de corrupción.',
    'Identifica acciones que promueven la legalidad en tu entorno.',
  ],
};