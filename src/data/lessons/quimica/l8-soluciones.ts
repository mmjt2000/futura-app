import type { Lesson } from '../../types';

export const quiL8: Lesson = {
  id: 'qui-l8',
  subjectId: 'quimica',
  order: 8,
  title: 'Concentración de soluciones: molaridad',
  objective: 'Comprender el concepto de molaridad y calcular la concentración de una solución a partir de los moles de soluto y el volumen de disolución.',
  explanation: [
    'Una solución es una mezcla homogénea de dos o más sustancias. El soluto es la sustancia que se disuelve (generalmente en menor cantidad), y el disolvente es la sustancia que disuelve (generalmente en mayor cantidad, como el agua).',
    'La concentración indica la cantidad de soluto presente en una cantidad determinada de disolución.',
    'La molaridad (M) es una de las formas más comunes de expresar la concentración. Se define como el número de moles de soluto por litro de disolución.',
    'Fórmula: M = n / V, donde n es el número de moles de soluto y V es el volumen de la disolución en litros.',
    'Ejemplo: si disolvemos 0.5 moles de NaCl en 2 litros de disolución, la molaridad es M = 0.5 / 2 = 0.25 M.',
    'La molaridad es útil en química porque permite relacionar el volumen de una disolución con la cantidad de sustancia (en moles) que contiene.',
    'Para preparar una solución de molaridad conocida, se pesa la cantidad necesaria de soluto, se disuelve en un poco de disolvente, y luego se completa el volumen hasta el valor deseado en un matraz aforado.',
  ],
  keyConcepts: [
    { term: 'Solución', definition: 'Mezcla homogénea de soluto y disolvente.' },
    { term: 'Soluto', definition: 'Sustancia que se disuelve (en menor cantidad).' },
    { term: 'Disolvente', definition: 'Sustancia que disuelve (en mayor cantidad, como el agua).' },
    { term: 'Molaridad (M)', definition: 'Moles de soluto por litro de disolución: M = n / V.' },
    { term: 'Matraz aforado', definition: 'Recipiente de laboratorio usado para preparar soluciones de volumen exacto.' },
  ],
  workedExample: {
    statement: '¿Cuál es la molaridad de una solución que contiene 0.5 moles de NaCl disueltos en 2 litros de disolución?',
    steps: [
      'Datos: n = 0.5 moles, V = 2 L, M = ?',
      'Fórmula: M = n / V',
      'Sustituimos: M = 0.5 / 2 = 0.25 M.',
    ],
    result: 'M = 0.25 M',
  },
  summary: [
    'Molaridad: M = moles de soluto / litros de disolución.',
    'Se mide en mol/L (M).',
    'Soluto: se disuelve. Disolvente: disuelve.',
    'Se usa para preparar soluciones de concentración conocida.',
  ],
  questionIds: ['qui-l8-q1', 'qui-l8-q2', 'qui-l8-q3', 'qui-l8-q4', 'qui-l8-q5'],
  reviewTips: [
    'Memoriza la fórmula M = n / V.',
    'Practica convirtiendo gramos a moles (usando la masa molar) antes de calcular la molaridad.',
  ],
};