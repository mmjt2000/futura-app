import type { Lesson } from '../../types';

export const habMatL7: Lesson = {
  id: 'habmat-l7',
  subjectId: 'habilidad-matematica',
  order: 7,
  title: 'Interpretación de gráficas: barras, pastel, líneas y dispersión',
  objective: 'Comprender y analizar diferentes tipos de gráficas (barras, pastel, líneas, dispersión) para extraer información y conclusiones.',
  explanation: [
    'Las gráficas son representaciones visuales de datos que facilitan su comprensión y análisis.',
    'Tipos de gráficas:',
    '• Gráfica de barras: Usa barras para comparar frecuencias o cantidades entre categorías. La altura de cada barra representa el valor.',
    '• Gráfica de pastel (circular): Muestra las proporciones de un todo. Cada sección representa un porcentaje del total (100%).',
    '• Gráfica de líneas: Muestra la evolución de una variable a lo largo del tiempo. El eje X suele ser el tiempo.',
    '• Gráfica de dispersión: Muestra la relación entre dos variables. Cada punto representa un par de valores.',
    '• Histograma: Similar a la de barras, pero para datos agrupados en intervalos. El área de cada rectángulo representa la frecuencia.',
    'Para interpretar una gráfica, identifica:',
    '1. Los ejes (qué variable representa cada uno).',
    '2. La escala (unidades y valores).',
    '3. La tendencia (ascendente, descendente, cíclica).',
    '4. Los valores atípicos o picos.',
    'Las gráficas de pastel son útiles para porcentajes; las de barras para comparar categorías; las de líneas para tendencias temporales.',
  ],
  keyConcepts: [
    { term: 'Gráfica de barras', definition: 'Compara categorías mediante barras.' },
    { term: 'Gráfica de pastel', definition: 'Muestra proporciones de un todo (porcentajes).' },
    { term: 'Gráfica de líneas', definition: 'Muestra la evolución en el tiempo.' },
    { term: 'Gráfica de dispersión', definition: 'Muestra la relación entre dos variables.' },
    { term: 'Histograma', definition: 'Gráfica de barras para datos agrupados en intervalos.' },
  ],
  workedExample: {
    statement: 'En una gráfica de pastel, tres secciones representan 30%, 25% y 20%. ¿Cuánto representa la cuarta sección?',
    steps: [
      'La suma de todas las secciones debe ser 100%.',
      'Sumamos las conocidas: 30% + 25% + 20% = 75%.',
      'Restamos: 100% - 75% = 25%.',
    ],
    result: 'La cuarta sección representa 25%.',
  },
  summary: [
    'Barras: comparan categorías.',
    'Pastel: proporciones de un todo (100%).',
    'Líneas: evolución temporal.',
    'Dispersión: relación entre dos variables.',
    'Histograma: datos agrupados en intervalos.',
  ],
  questionIds: ['habmat-l7-q1', 'habmat-l7-q2', 'habmat-l7-q3', 'habmat-l7-q4', 'habmat-l7-q5', 'habmat-l7-q6', 'habmat-l7-q7', 'habmat-l7-q8', 'habmat-l7-q9', 'habmat-l7-q10', 'habmat-l7-q11', 'habmat-l7-q12'],
  reviewTips: [
    'Identifica el tipo de gráfica más adecuado para cada situación.',
    'Practica leyendo gráficas de periódicos y textos escolares.',
  ],
};