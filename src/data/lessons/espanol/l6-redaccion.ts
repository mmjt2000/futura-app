import type { Lesson } from '../../types';

export const espL6: Lesson = {
  id: 'esp-l6',
  subjectId: 'espanol',
  order: 6,
  title: 'Redacción: coherencia y cohesión textual',
  objective: 'Identificar y aplicar los principios de coherencia (unidad temática) y cohesión (conectores y referencias) en un texto.',
  explanation: [
    'La coherencia es la propiedad que hace que un texto tenga sentido global, es decir, que todas las ideas giren en torno a un mismo tema y estén ordenadas lógicamente.',
    'La cohesión es la propiedad que asegura que las oraciones estén bien conectadas entre sí. Se logra mediante:',
    '• Conectores: Palabras que unen ideas (además, sin embargo, por lo tanto, en consecuencia).',
    '• Referencias: Uso de pronombres o sinónimos para no repetir palabras (ej. "Juan llegó. Él estaba cansado").',
    '• Signos de puntuación: Ayudan a dar claridad y ritmo al texto.',
    'Un texto incoherente salta de un tema a otro sin conexión. Un texto sin cohesión tiene oraciones sueltas y difíciles de seguir.',
  ],
  keyConcepts: [
    { term: 'Coherencia', definition: 'Unidad temática y orden lógico de las ideas.' },
    { term: 'Cohesión', definition: 'Conexión adecuada entre las oraciones mediante conectores y referencias.' },
    { term: 'Conector', definition: 'Palabra o frase que une dos ideas (ej. "además", "porque").' },
    { term: 'Referencia', definition: 'Uso de pronombres o sinónimos para evitar repeticiones.' },
  ],
  workedExample: {
    statement: 'Corrige el siguiente texto para que tenga mejor cohesión: "María fue al parque. María compró un helado. El helado estaba delicioso."',
    steps: [
      'Problema: Repetición de "María" y "helado".',
      'Solución: Usar pronombres o sinónimos. "María fue al parque. Ella compró un helado. El postre estaba delicioso."',
      'Resultado: El texto fluye mejor y evita la repetición.',
    ],
    result: '"María fue al parque. Ella compró un helado. El postre estaba delicioso."',
  },
  summary: [
    'Coherencia = un solo tema, ideas ordenadas.',
    'Cohesión = conectores y referencias que unen las oraciones.',
    'Evita repetir palabras usando sinónimos o pronombres.',
    'Usa conectores lógicos: causa, consecuencia, contraste, adición.',
  ],
  questionIds: ['esp-l6-q1', 'esp-l6-q2', 'esp-l6-q3', 'esp-l6-q4', 'esp-l6-q5'],
  reviewTips: [
    'Lee tu texto en voz alta para detectar repeticiones.',
    'Haz una lista de conectores y practica usándolos en tus redacciones.',
  ],
};