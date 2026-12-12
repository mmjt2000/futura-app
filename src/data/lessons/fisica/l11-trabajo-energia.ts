import type { Lesson } from '../../types';

export const fisL11: Lesson = {
  id: 'fis-l11',
  subjectId: 'fisica',
  order: 11,
  title: 'Trabajo y energía: aplicaciones y cálculos',
  objective: 'Aplicar las fórmulas de trabajo, energía cinética y potencia en la resolución de problemas.',
  explanation: [
    'El trabajo (W) se realiza cuando una fuerza mueve un objeto en la dirección de la fuerza. Fórmula: W = F · d · cos(θ). Si la fuerza es en la misma dirección del movimiento, W = F · d. Se mide en Joules (J).',
    'La energía cinética (Ec) es la energía del movimiento: Ec = ½ · m · v².',
    'El teorema del trabajo y la energía establece que el trabajo neto realizado sobre un objeto es igual al cambio en su energía cinética: W = ΔEc = ½·m·v_f² - ½·m·v_i².',
    'La potencia (P) es la rapidez con que se realiza un trabajo: P = W / t. Se mide en Watts (W).',
    'Otra fórmula útil: P = F · v (potencia = fuerza × velocidad), cuando la fuerza es constante y en la dirección del movimiento.',
    'La energía potencial gravitatoria (Ep) es la energía almacenada por la posición: Ep = m · g · h.',
    'La ley de conservación de la energía mecánica: si no hay fricción, la energía mecánica total (Ec + Ep) se conserva.',
  ],
  keyConcepts: [
    { term: 'Trabajo', definition: 'Fuerza aplicada a lo largo de una distancia (W = F·d).' },
    { term: 'Energía cinética', definition: 'Energía del movimiento (Ec = ½·m·v²).' },
    { term: 'Potencia', definition: 'Rapidez con que se realiza un trabajo (P = W/t).' },
    { term: 'Energía potencial', definition: 'Energía almacenada por la posición (Ep = m·g·h).' },
    { term: 'Conservación de la energía', definition: 'La energía mecánica total se conserva si no hay fricción.' },
  ],
  workedExample: {
    statement: 'Se aplica una fuerza de 50 N para empujar una caja a lo largo de 4 metros en la misma dirección de la fuerza. ¿Cuánto trabajo se realiza?',
    steps: [
      'Datos: F = 50 N, d = 4 m, θ = 0° (misma dirección).',
      'Fórmula: W = F · d · cos(0°) = F · d.',
      'Sustituimos: W = 50 N × 4 m = 200 J.',
    ],
    result: 'W = 200 J',
  },
  summary: [
    'W = F · d (si la fuerza es en la dirección del movimiento).',
    'Ec = ½ · m · v².',
    'P = W / t.',
    'Ep = m · g · h.',
    'La energía mecánica se conserva si no hay fricción.',
  ],
  questionIds: ['fis-l11-q1', 'fis-l11-q2', 'fis-l11-q3', 'fis-l11-q4', 'fis-l11-q5'],
  reviewTips: [
    'Memoriza las fórmulas de trabajo, energía y potencia.',
    'Practica con problemas de la vida cotidiana (levantar objetos, empujar cajas).',
  ],
};