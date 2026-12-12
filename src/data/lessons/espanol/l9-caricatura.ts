import type { Lesson } from '../../types';

export const espL9: Lesson = {
  id: 'esp-l9',
  subjectId: 'espanol',
  order: 9,
  title: 'Análisis de caricatura política',
  objective: 'Interpretar el significado de una caricatura política, identificando la crítica social o política que transmite.',
  explanation: [
    'La caricatura política es un género periodístico que utiliza el humor, la ironía y la exageración para criticar a personajes, instituciones o situaciones políticas.',
    'Elementos de una caricatura:',
    '• Personajes: Suelen ser políticos o figuras públicas, dibujados con rasgos exagerados.',
    '• Símbolos: Objetos que representan ideas (ej. un saco de dinero representa corrupción).',
    '• Texto: Diálogos o frases que refuerzan la crítica.',
    '• Ironía: Decir lo contrario de lo que se quiere expresar, para criticar.',
    'Para interpretar una caricatura, pregúntate:',
    '1. ¿Quién es el personaje? ¿Qué representa?',
    '2. ¿Qué está haciendo? ¿Qué símbolos lo acompañan?',
    '3. ¿Cuál es el mensaje oculto? ¿Qué crítica se está haciendo?',
    'La caricatura no debe interpretarse de forma literal. Su objetivo es provocar una reflexión crítica en el lector.',
  ],
  keyConcepts: [
    { term: 'Caricatura política', definition: 'Género periodístico que critica mediante el humor y la ironía.' },
    { term: 'Ironía', definition: 'Decir lo contrario de lo que se quiere expresar.' },
    { term: 'Símbolo', definition: 'Objeto que representa una idea o concepto.' },
    { term: 'Crítica social', definition: 'Señalamiento de problemas o injusticias en la sociedad.' },
  ],
  workedExample: {
    statement: 'En una caricatura, un político con un saco de dinero etiquetado "Presupuesto público" construye un muro y dice: "Es para protegerlo". ¿Cuál es la crítica?',
    steps: [
      'Personaje: un político.',
      'Símbolo: el saco de dinero (presupuesto público).',
      'Acción: construir un muro para "protegerlo".',
      'Ironía: el muro no protege a la ciudadanía, sino que aísla el dinero para beneficio propio.',
      'Crítica: la corrupción y el uso de recursos públicos para beneficio personal.',
    ],
    result: 'La caricatura critica la corrupción: el político se apropia del dinero público y lo justifica como "protección".',
  },
  summary: [
    'Caricatura política: crítica mediante humor e ironía.',
    'Elementos: personajes, símbolos, texto, ironía.',
    'No interpretar literalmente.',
    'Buscar el mensaje oculto y la crítica social.',
  ],
  questionIds: ['esp-l9-q1', 'esp-l9-q2', 'esp-l9-q3', 'esp-l9-q4', 'esp-l9-q5'],
  reviewTips: [
    'Analiza caricaturas de periódicos y busca la crítica.',
    'Identifica los símbolos y la ironía.',
  ],
};