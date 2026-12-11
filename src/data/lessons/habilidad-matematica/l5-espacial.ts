import type { Lesson } from '../../types';

export const habMatL5: Lesson = {
  id: 'habmat-l5',
  subjectId: 'habilidad-matematica',
  order: 5,
  title: 'Series espaciales y visualización 3D',
  objective: 'Desarrollar la capacidad de visualizar rotaciones, reflexiones y transformaciones de figuras en el espacio.',
  explanation: [
    'Las series espaciales son ejercicios que ponen a prueba tu capacidad de imaginar cómo se ve un objeto desde otro ángulo o después de una transformación.',
    'Tipos de transformaciones:',
    '• Rotación: Girar una figura alrededor de un eje (como girar una llave en una cerradura).',
    '• Reflexión (espejo): Invertir una figura como si se reflejara en un espejo.',
    '• Traslación: Mover una figura de un lugar a otro sin rotarla.',
    'Estrategias para resolver series espaciales:',
    '• Identifica puntos de referencia (esquinas, colores, formas específicas).',
    '• Imagina la rotación paso a paso (90°, 180°, 270°).',
    '• Usa tu mano o un objeto cercano para simular la rotación.',
    '• Practica con cubos y figuras 3D en tu mente.',
  ],
  keyConcepts: [
    { term: 'Rotación', definition: 'Giro de una figura alrededor de un eje.' },
    { term: 'Reflexión', definition: 'Imagen especular de una figura.' },
    { term: 'Visualización 3D', definition: 'Capacidad de imaginar objetos en tres dimensiones.' },
    { term: 'Punto de referencia', definition: 'Elemento que ayuda a orientarse en una figura.' },
  ],
  workedExample: {
    statement: 'Si giras la letra "L" 90° en sentido horario, ¿cómo se ve?',
    steps: [
      'Imagina la letra L: una línea vertical y una horizontal en la parte inferior.',
      'Al girar 90° en sentido horario, la línea vertical se convierte en horizontal (apuntando a la derecha).',
      'La línea horizontal se convierte en vertical (apuntando hacia abajo).',
      'El resultado parece una "L" acostada.',
    ],
    result: 'La letra L girada 90° parece una "L" acostada (con la base hacia la izquierda).',
  },
  summary: [
    'Rotación: giro de una figura.',
    'Reflexión: imagen en espejo.',
    'Identifica puntos de referencia.',
    'Practica mentalmente con objetos cotidianos.',
  ],
  questionIds: ['habmat-l5-q1', 'habmat-l5-q2', 'habmat-l5-q3', 'habmat-l5-q4', 'habmat-l5-q5'],
  reviewTips: [
    'Practica con un cubo de Rubik o dados.',
    'Dibuja figuras y gíralas mentalmente.',
  ],
};