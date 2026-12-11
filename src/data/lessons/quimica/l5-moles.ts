import type { Lesson } from '../../types';

export const quiL5: Lesson = {
  id: 'qui-l5',
  subjectId: 'quimica',
  order: 5,
  title: 'Moles y estequiometría',
  objective: 'Comprender el concepto de mol y realizar cálculos estequiométricos básicos en reacciones químicas.',
  explanation: [
    'El mol es una unidad de cantidad de sustancia. Un mol contiene 6.022 × 10²³ partículas (número de Avogadro).',
    'La masa molar (M) es la masa de un mol de una sustancia, expresada en gramos por mol (g/mol). Por ejemplo, la masa molar del agua (H₂O) es 18 g/mol (2×1 + 16).',
    'Fórmula clave: n = m / M, donde n es el número de moles, m es la masa en gramos y M es la masa molar.',
    'La estequiometría estudia las relaciones cuantitativas entre reactivos y productos en una reacción química.',
    'Los coeficientes de una ecuación balanceada indican la proporción en moles. Por ejemplo, en 2H₂ + O₂ → 2H₂O, 2 moles de H₂ reaccionan con 1 mol de O₂ para producir 2 moles de H₂O.',
    'Para resolver problemas estequiométricos:',
    '1. Balancea la ecuación.',
    '2. Convierte las cantidades dadas a moles.',
    '3. Usa la proporción de los coeficientes para encontrar los moles de la sustancia deseada.',
    '4. Convierte los moles a gramos (si es necesario).',
  ],
  keyConcepts: [
    { term: 'Mol', definition: 'Unidad de cantidad de sustancia: 6.022 × 10²³ partículas.' },
    { term: 'Masa molar', definition: 'Masa de un mol de sustancia (g/mol).' },
    { term: 'Estequiometría', definition: 'Cálculo de relaciones cuantitativas en reacciones.' },
    { term: 'Número de Avogadro', definition: '6.022 × 10²³, partículas en un mol.' },
  ],
  workedExample: {
    statement: '¿Cuántos moles hay en 36 gramos de agua (H₂O)? (Masa molar del H₂O = 18 g/mol)',
    steps: [
      'Datos: m = 36 g, M = 18 g/mol, n = ?',
      'Fórmula: n = m / M',
      'Sustituimos: n = 36 / 18 = 2 moles.',
    ],
    result: 'n = 2 moles',
  },
  summary: [
    'n = m / M.',
    '1 mol = 6.022 × 10²³ partículas.',
    'Masa molar del H₂O = 18 g/mol.',
    'Los coeficientes de la ecuación balanceada indican proporciones en moles.',
  ],
  questionIds: ['qui-l5-q1', 'qui-l5-q2', 'qui-l5-q3', 'qui-l5-q4', 'qui-l5-q5'],
  reviewTips: [
    'Memoriza n = m / M.',
    'Practica calculando masas molares de compuestos simples.',
  ],
};