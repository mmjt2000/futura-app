import type { Lesson } from '../../types';

export const habVerL3: Lesson = {
  id: 'habver-l3',
  subjectId: 'habilidad-verbal',
  order: 3,
  title: 'Sinónimos y antónimos',
  objective: 'Identificar sinónimos (palabras con significado similar) y antónimos (significado opuesto) en distintos contextos.',
  explanation: [
    'Los sinónimos son palabras que tienen un significado igual o muy parecido. Por ejemplo: "casa" y "hogar", "feliz" y "contento".',
    'Los antónimos son palabras que expresan lo contrario. Por ejemplo: "alto" y "bajo", "día" y "noche".',
    'Importante: Los sinónimos no siempre son intercambiables en todos los contextos. Por ejemplo, "banco" (asiento) y "banco" (institución financiera) no son sinónimos entre sí.',
    'En el examen, suelen aparecer preguntas del tipo: "¿Cuál es el sinónimo de...?" o "¿Cuál es el antónimo de...?". La clave es leer bien la palabra y elegir la opción más adecuada.',
  ],
  keyConcepts: [
    { term: 'Sinónimo', definition: 'Palabra que tiene un significado similar a otra.' },
    { term: 'Antónimo', definition: 'Palabra que tiene un significado opuesto a otra.' },
    { term: 'Contexto', definition: 'El entorno lingüístico que ayuda a determinar el significado exacto de una palabra.' },
  ],
  workedExample: {
    statement: 'Encuentra el sinónimo de "efímero" en la oración: "La belleza de las flores es efímera, dura solo unos días."',
    steps: [
      'Contexto: "dura solo unos días".',
      'Por lo tanto, "efímero" significa algo que dura poco.',
      'Sinónimos posibles: pasajero, fugaz, breve, temporal.',
    ],
    result: 'Sinónimo: pasajero / fugaz / breve.',
  },
  summary: [
    'Sinónimos = mismo significado.',
    'Antónimos = significado opuesto.',
    'El contexto puede cambiar el sinónimo adecuado.',
    'Amplía tu vocabulario leyendo y usando sinónimos en tu escritura.',
  ],
  questionIds: ['habver-l3-q1', 'habver-l3-q2', 'habver-l3-q3', 'habver-l3-q4', 'habver-l3-q5'],
  reviewTips: [
    'Haz listas de sinónimos y antónimos de palabras comunes.',
    'Practica con crucigramas y sopas de letras.',
  ],
};