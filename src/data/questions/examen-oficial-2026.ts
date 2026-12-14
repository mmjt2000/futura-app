import type { Question } from '../types';

export const EXAMEN_OFICIAL_2026: Question[] = [
  // ═══════════════════════════════════════════════════════════════
  // ESPAÑOL (Q1 à Q12) - 12 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q1',
    subjectId: 'espanol',
    lessonId: 'esp-l8',
    difficulty: 'intermedio',
    prompt: 'La ficha bibliográfica es un instrumento de investigación que',
    options: [
      { id: 'a', text: 'organiza la información con una base temporal o alfabética.' },
      { id: 'b', text: 'da cuenta de estudios de campo, de laboratorio y estadísticas.' },
      { id: 'c', text: 'permite almacenar datos de las publicaciones, por temas, títulos o autores.' },
      { id: 'd', text: 'registra exclusivamente noticias de documentos de reciente creación.' }
    ],
    correctOptionId: 'c',
    explanation: 'La ficha bibliográfica registra los datos de una publicación (autor, título, editorial, año) para organizarlos por temas, títulos o autores.',
    tags: ['fichas bibliograficas', 'oficial'],
  },
  {
    id: 'oficial-q2',
    subjectId: 'espanol',
    lessonId: 'esp-l1',
    difficulty: 'intermedio',
    prompt: 'Selecciona el tema del siguiente texto:\n\n"Manuel Gutiérrez Nájera se inició, desde muy joven, como escritor. A los diecisiete años apareció su primera publicación, y durante las dos décadas siguientes, colaboró en cerca de treinta y seis diarios y revistas literarias de la época, en ocasiones hasta con cinco entregas al día. Para tan ardua tarea utilizó alrededor de veintiséis seudónimos..."',
    options: [
      { id: 'a', text: 'Manuel Gutiérrez Nájera tuvo una carrera productiva desde joven.' },
      { id: 'b', text: 'Manuel Gutiérrez Nájera usó diferentes seudónimos para firmar su obra.' },
      { id: 'c', text: 'Manuel Gutiérrez Nájera escribía mucho para numerosas publicaciones.' },
      { id: 'd', text: 'Manuel Gutiérrez Nájera tenía, a los 17 años, más de 25 seudónimos.' }
    ],
    correctOptionId: 'a',
    explanation: 'El tema central es la carrera productiva de Gutiérrez Nájera desde su juventud. Las demás opciones son detalles secundarios.',
    tags: ['idea principal', 'oficial'],
  },
  {
    id: 'oficial-q3',
    subjectId: 'espanol',
    lessonId: 'esp-l6',
    difficulty: 'intermedio',
    prompt: '¿Mediante qué recurso se desarrollan las ideas en el siguiente párrafo?\n\n"Para facilitar su estudio, los especialistas dividen la prehistoria en tres grandes etapas: el Paleolítico, el Mesolítico y el Neolítico. El periodo Paleolítico abarca desde la aparición de los primeros homínidos... El Mesolítico es una etapa de tránsito... Finalmente, la práctica de la agricultura y la ganadería es el hecho que determina el inicio del Neolítico."',
    options: [
      { id: 'a', text: 'Repeticiones.' },
      { id: 'b', text: 'Explicaciones.' },
      { id: 'c', text: 'Paráfrasis.' },
      { id: 'd', text: 'Ejemplos.' }
    ],
    correctOptionId: 'b',
    explanation: 'El texto utiliza explicaciones para desarrollar las ideas, definiendo y describiendo cada una de las etapas de la prehistoria.',
    tags: ['recursos', 'oficial'],
  },
  {
    id: 'oficial-q4',
    subjectId: 'espanol',
    lessonId: 'esp-l2',
    difficulty: 'intermedio',
    prompt: 'Elige las oraciones que usan nexos para introducir ideas.\n\nI. El Estridentismo en México inició en 1921; fue un grupo de intelectuales que reunió pintores, músicos, además de escritores destacados.\nII. ...surgieron en Francia; influyeron, por ejemplo, en el Modernismo...\nIII. El Modernismo es considerado como el movimiento que inaugura las literaturas de vanguardia.\nIV. Los Contemporáneos se conocían como "El grupo sin grupo"...\nV. Estudiar los movimientos de vanguardia nos lleva a entender la mentalidad del hombre del siglo XX.',
    options: [
      { id: 'a', text: 'I y IV' },
      { id: 'b', text: 'II y III' },
      { id: 'c', text: 'I y II' },
      { id: 'd', text: 'II y V' }
    ],
    correctOptionId: 'c',
    explanation: 'Las oraciones I y II usan nexos para introducir ideas ("además" en I, "por ejemplo" en II).',
    tags: ['nexos', 'oficial'],
  },
  {
    id: 'oficial-q5',
    subjectId: 'espanol',
    lessonId: 'esp-l2',
    difficulty: 'intermedio',
    prompt: 'Las palabras subrayadas en el siguiente fragmento tienen como propósito:\n\n"Durante mucho tiempo el ser humano ha tenido sed de saber qué son los sueños. Mi teoría, en primer lugar, considera que son una realidad alterna...; también pueden ser considerados una forma en la que nuestros cerebros logran vivir otras realidades; finalmente, como muchos artistas han demostrado, son fruto de mentes creativas..."',
    options: [
      { id: 'a', text: 'indicar el modo en que surgen las ideas.' },
      { id: 'b', text: 'establecer los lugares de los eventos.' },
      { id: 'c', text: 'dar un orden a las ideas.' },
      { id: 'd', text: 'señalar el tiempo en el párrafo.' }
    ],
    correctOptionId: 'c',
    explanation: 'Los nexos "en primer lugar", "también" y "finalmente" se usan para dar un orden a las ideas en el texto.',
    tags: ['nexos', 'oficial'],
  },
  {
    id: 'oficial-q6',
    subjectId: 'espanol',
    lessonId: 'esp-l2',
    difficulty: 'intermedio',
    prompt: 'Determina cuál es el signo de puntuación que debe sustituir a la línea en el siguiente párrafo:\n\n"Hace poco más de una semana entrevisté a Emmanuel Carballo. No sé si fue la última entrevista que dio, realmente quisiera que no lo fuera. Me gustaría poder hacer lo que acordamos al despedirnos ______ volver a verlo en unos días, llevarle el libro que me prestó tras prometerle que era devuelve-libros, y continuar con esa conversación que ya quedó por siempre trunca."',
    options: [
      { id: 'a', text: 'comillas' },
      { id: 'b', text: 'punto y seguido' },
      { id: 'c', text: 'dos puntos' },
      { id: 'd', text: 'coma' }
    ],
    correctOptionId: 'c',
    explanation: 'Los dos puntos se usan para introducir una enumeración o explicación de lo que se acaba de mencionar.',
    tags: ['puntuacion', 'oficial'],
  },
  {
    id: 'oficial-q7',
    subjectId: 'espanol',
    lessonId: 'esp-l1',
    difficulty: 'intermedio',
    prompt: 'Identifica la oración principal en el siguiente texto:\n\nABUELO, ¿QUÉ SON LAS FLORES? –Las flores son los ojos de las plantas, como tus ojos son las flores en el jardín de tu rostro. Por esas flores, ojos de colores con aromas, las plantas miran, atraen, alegran y curan el alma de los hombres.',
    options: [
      { id: 'a', text: 'Por esas flores, ojos con aromas.' },
      { id: 'b', text: 'Las flores son los ojos de las plantas.' },
      { id: 'c', text: 'Abuelo, ¿qué son las flores?' },
      { id: 'd', text: 'Curan el alma de los hombres.' }
    ],
    correctOptionId: 'b',
    explanation: 'La oración principal es la que responde directamente a la pregunta: "Las flores son los ojos de las plantas".',
    tags: ['oracion principal', 'oficial'],
  },
  {
    id: 'oficial-q8',
    subjectId: 'espanol',
    lessonId: 'esp-l2',
    difficulty: 'intermedio',
    prompt: '¿Cuál de las siguientes oraciones está en tiempo presente de indicativo histórico?',
    options: [
      { id: 'a', text: 'Mi mamá cocina un rico pastel.' },
      { id: 'b', text: 'Cristóbal Colón descubre América en 1492.' },
      { id: 'c', text: 'Mañana regresa mi abuela de Celaya.' },
      { id: 'd', text: 'Me lavo los dientes todas las mañanas.' }
    ],
    correctOptionId: 'b',
    explanation: 'El presente histórico se usa para narrar eventos pasados como si estuvieran ocurriendo ahora.',
    tags: ['tiempos verbales', 'oficial'],
  },
  {
    id: 'oficial-q9',
    subjectId: 'espanol',
    lessonId: 'esp-l2',
    difficulty: 'intermedio',
    prompt: 'Lee el siguiente párrafo e indica a qué categoría pertenecen los elementos subrayados:\n\n"Jorge era un hombre, un grave guerrero, hermoso a su manera, digno de la admiración con que le miraba Miguel. Alto y membrudo, llevaba con marcial desembarazo [...] el arnés entero de batalla [...] El rostro de Jorge respiraba ardor y lealtad: pálido, de garzos ojos, una puntiaguda barba castaña lo hacía más varonil."',
    options: [
      { id: 'a', text: 'Sustantivos.' },
      { id: 'b', text: 'Gerundios.' },
      { id: 'c', text: 'Participios.' },
      { id: 'd', text: 'Adjetivos.' }
    ],
    correctOptionId: 'd',
    explanation: 'Las palabras subrayadas (grave, hermoso, digno, alto, membrudo, marcial, pálido, garzos, puntiaguda, castaña, varonil) son adjetivos.',
    tags: ['categorias gramaticales', 'oficial'],
  },
  {
    id: 'oficial-q10',
    subjectId: 'espanol',
    lessonId: 'esp-l2',
    difficulty: 'intermedio',
    prompt: '¿En qué tiempo están conjugados los verbos subrayados en el siguiente texto?\n\n"Aureliano, el primer ser humano que nació en Macondo [...] Mientras le cortaban el ombligo movía la cabeza de un lado a otro reconociendo las cosas del cuarto, y examinaba el rostro de la gente con una curiosidad sin asombro."',
    options: [
      { id: 'a', text: 'Antepretérito.' },
      { id: 'b', text: 'Copretérito.' },
      { id: 'c', text: 'Pretérito.' },
      { id: 'd', text: 'Antepospretérito.' }
    ],
    correctOptionId: 'b',
    explanation: 'El copretérito (imperfecto) se usa para describir acciones pasadas que ocurrían de forma continua. "Movía", "examinaba" son copretéritos.',
    tags: ['tiempos verbales', 'oficial'],
  },
  {
    id: 'oficial-q11',
    subjectId: 'espanol',
    lessonId: 'esp-l7',
    difficulty: 'intermedio',
    prompt: 'En la frase subrayada del texto sobre "Spare Parts": "Este filme es importante para la cultura latina porque se hacen pocas películas tan reales y fuertes como ésta", se advierte que la intención de quien habla es',
    options: [
      { id: 'a', text: 'describir un acontecimiento.' },
      { id: 'b', text: 'narrar un evento.' },
      { id: 'c', text: 'justificar una acción.' },
      { id: 'd', text: 'dar una opinión.' }
    ],
    correctOptionId: 'd',
    explanation: 'La frase expresa una valoración personal ("es importante", "pocas películas tan reales y fuertes"), lo que indica una opinión.',
    tags: ['hechos vs opiniones', 'oficial'],
  },
  {
    id: 'oficial-q12',
    subjectId: 'espanol',
    lessonId: 'esp-l7',
    difficulty: 'intermedio',
    prompt: 'Identifica el anuncio publicitario en el que se exageran las cualidades del producto.',
    options: [
      { id: 'a', text: 'Crema "Vida nueva", agradable e intensa compañía para tu piel.' },
      { id: 'b', text: '¿Cansado de pensar? Adquiere nuestro programa de habilidades, un botón que hará tareas por ti.' },
      { id: 'c', text: 'Si piensas seguir viviendo... no olvides tener a tu lado "Esperanza", la pastilla que realmente renovará tus ganas de vivir.' },
      { id: 'd', text: 'La alimentación mediante productos "Paraíso terrenal" favorecerá llevar una vida llena de salud.' }
    ],
    correctOptionId: 'c',
    explanation: 'El anuncio C exagera las cualidades del producto de forma extrema ("renovará tus ganas de vivir").',
    tags: ['publicidad', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // HABILIDAD VERBAL (Q13 à Q28) - 16 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q13',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l6',
    difficulty: 'intermedio',
    prompt: 'Según el texto "El contador de cuentos", la historia relata que:',
    options: [
      { id: 'a', text: 'el contador de cuentos dice a los niños que saca del pozo los cuentos que cuenta y él prefiere contárselos a la preguntona.' },
      { id: 'b', text: 'un hombre que se sienta en el brocal del pozo le cuenta a una niña preguntona el secreto del pozo.' },
      { id: 'c', text: 'el contador de cuentos embelesa a los niños con sus historias, le confiesa a la preguntona que se los cuenta el pozo.' },
      { id: 'd', text: 'el cuentacuentos le habla a una persona que está fuera de la historia y le dice que saca los cuentos del pozo.' }
    ],
    correctOptionId: 'c',
    explanation: 'El texto narra cómo el contador de cuentos embelesa a los niños y le confiesa a la preguntona que saca los cuentos del pozo.',
    tags: ['comprension', 'oficial'],
  },
  {
    id: 'oficial-q14',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l6',
    difficulty: 'intermedio',
    prompt: 'Completa el cuadro sinóptico sobre las características de los personajes del texto.\n\nI. (Niña) II. (Contador de cuentos) III. (Contador de cuentos) IV. (Auditorio)',
    options: [
      { id: 'a', text: 'I. Frágil, II. Embustero, III. Imaginativo, IV. Atento' },
      { id: 'b', text: 'I. Atenta, II. Imaginativo, III. Frágil, IV. Embustero' },
      { id: 'c', text: 'I. Frágil, II. Atento, III. Embustero, IV. Imaginativo' },
      { id: 'd', text: 'I. Frágil, II. Imaginativo, III. Atento, IV. Embustero' }
    ],
    correctOptionId: 'a',
    explanation: 'La niña es frágil, el contador es embustero e imaginativo, y el auditorio es atento.',
    tags: ['comprension', 'oficial'],
  },
  {
    id: 'oficial-q15',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l2',
    difficulty: 'intermedio',
    prompt: 'En la oración "La preguntona es una niñita frágil, como de cera: blanca y crédula", encontramos una relación',
    options: [
      { id: 'a', text: 'comparativa.' },
      { id: 'b', text: 'ejemplificativa.' },
      { id: 'c', text: 'analógica.' },
      { id: 'd', text: 'explicativa.' }
    ],
    correctOptionId: 'a',
    explanation: 'La palabra "como" introduce una comparación (símil) entre la niña y la cera.',
    tags: ['relaciones', 'oficial'],
  },
  {
    id: 'oficial-q16',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l2',
    difficulty: 'intermedio',
    prompt: 'En el texto, el término "brocal" se refiere a',
    options: [
      { id: 'a', text: 'una hilera de piedras en el lago.' },
      { id: 'b', text: 'un muro que rodea al pozo.' },
      { id: 'c', text: 'una tinaja con agua del pozo.' },
      { id: 'd', text: 'la barda de adobe.' }
    ],
    correctOptionId: 'b',
    explanation: 'El brocal es la pared o muro que rodea la boca de un pozo.',
    tags: ['vocabulario', 'oficial'],
  },
  {
    id: 'oficial-q17',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l6',
    difficulty: 'intermedio',
    prompt: 'Según EL SENTIDO GLOBAL DEL TEXTO sobre los agujeros negros, los avances en las investigaciones han sido',
    options: [
      { id: 'a', text: 'dudosos.' },
      { id: 'b', text: 'notables.' },
      { id: 'c', text: 'ficticios.' },
      { id: 'd', text: 'certeros.' }
    ],
    correctOptionId: 'b',
    explanation: 'El texto menciona que "el avance en el estudio de los agujeros negros ha sido gigante".',
    tags: ['comprension', 'oficial'],
  },
  {
    id: 'oficial-q18',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l6',
    difficulty: 'intermedio',
    prompt: '¿Cuál de los siguientes enunciados es una hipótesis?',
    options: [
      { id: 'a', text: 'La gravedad ejerce atracción sobre cualquier cuerpo celeste.' },
      { id: 'b', text: 'Nada viaja más rápido que la luz.' },
      { id: 'c', text: 'Los agujeros negros sin rotación son perfectamente esféricos.' },
      { id: 'd', text: 'Los hoyos negros posiblemente son túneles.' }
    ],
    correctOptionId: 'd',
    explanation: 'Una hipótesis es una suposición. La opción D usa "posiblemente", lo que indica una hipótesis.',
    tags: ['hechos vs opiniones', 'oficial'],
  },
  {
    id: 'oficial-q19',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l6',
    difficulty: 'intermedio',
    prompt: '¿Cuál es el tema del texto sobre los agujeros negros?',
    options: [
      { id: 'a', text: 'El Universo y los muchos misterios que aún guarda para el hombre.' },
      { id: 'b', text: 'Los científicos que han estudiado los hoyos negros.' },
      { id: 'c', text: 'Los hoyos negros y su posible conexión con otros universos.' },
      { id: 'd', text: 'La explicación del fenómeno de los agujeros negros.' }
    ],
    correctOptionId: 'd',
    explanation: 'El texto se centra en explicar qué son los agujeros negros, cómo se forman y cómo se estudian.',
    tags: ['idea principal', 'oficial'],
  },
  {
    id: 'oficial-q20',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l1',
    difficulty: 'intermedio',
    prompt: 'MÚSICO es a INSTRUMENTO como',
    options: [
      { id: 'a', text: 'poeta a poesía.' },
      { id: 'b', text: 'mecánico a herramienta.' },
      { id: 'c', text: 'político a ley.' },
      { id: 'd', text: 'carpintero a carpintería.' }
    ],
    correctOptionId: 'b',
    explanation: 'La relación es "profesional a herramienta principal". El músico usa un instrumento, el mecánico usa una herramienta.',
    tags: ['analogias', 'oficial'],
  },
  {
    id: 'oficial-q21',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l1',
    difficulty: 'intermedio',
    prompt: 'TENIS es a CORRER como zapatilla es a',
    options: [
      { id: 'a', text: 'calzar.' },
      { id: 'b', text: 'trotar.' },
      { id: 'c', text: 'caminar.' },
      { id: 'd', text: 'ballet.' }
    ],
    correctOptionId: 'd',
    explanation: 'El tenis se usa para correr, la zapatilla se usa para el ballet (zapatilla de ballet).',
    tags: ['analogias', 'oficial'],
  },
  {
    id: 'oficial-q22',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l1',
    difficulty: 'intermedio',
    prompt: 'HIJO – DESCENDIENTE',
    options: [
      { id: 'a', text: 'abuelo – ascendiente' },
      { id: 'b', text: 'tío – madre' },
      { id: 'c', text: 'madrina – consanguínea' },
      { id: 'd', text: 'primo – familiar' }
    ],
    correctOptionId: 'a',
    explanation: 'La relación es de sinonimia. Hijo es sinónimo de descendiente, abuelo es sinónimo de ascendiente.',
    tags: ['analogias', 'oficial'],
  },
  {
    id: 'oficial-q23',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l3',
    difficulty: 'intermedio',
    prompt: 'Los superhéroes se distinguen por su carácter BIZARRO. Selecciona el antónimo.',
    options: [
      { id: 'a', text: 'Alegre.' },
      { id: 'b', text: 'Cobarde.' },
      { id: 'c', text: 'Estable.' },
      { id: 'd', text: 'Tímido.' }
    ],
    correctOptionId: 'c',
    explanation: 'Bizarro significa extraño o extravagante. Su antónimo es estable (normal, predecible).',
    tags: ['antonimos', 'oficial'],
  },
  {
    id: 'oficial-q24',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l3',
    difficulty: 'intermedio',
    prompt: 'PADECER. Selecciona el antónimo.',
    options: [
      { id: 'a', text: 'Aceptar.' },
      { id: 'b', text: 'Gozar.' },
      { id: 'c', text: 'Sufrir.' },
      { id: 'd', text: 'Rechazar.' }
    ],
    correctOptionId: 'b',
    explanation: 'Padecer significa sufrir. Su antónimo es gozar (disfrutar).',
    tags: ['antonimos', 'oficial'],
  },
  {
    id: 'oficial-q25',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l3',
    difficulty: 'intermedio',
    prompt: 'Actividades CLANDESTINAS. Selecciona el antónimo.',
    options: [
      { id: 'a', text: 'Secretas.' },
      { id: 'b', text: 'Ilícitas.' },
      { id: 'c', text: 'Ocultas.' },
      { id: 'd', text: 'Públicas.' }
    ],
    correctOptionId: 'd',
    explanation: 'Clandestino significa secreto u oculto. Su antónimo es público.',
    tags: ['antonimos', 'oficial'],
  },
  {
    id: 'oficial-q26',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l3',
    difficulty: 'intermedio',
    prompt: 'Sus palabras fueron ENTRAÑABLES. Selecciona el sinónimo.',
    options: [
      { id: 'a', text: 'Afectuosas.' },
      { id: 'b', text: 'Honestas.' },
      { id: 'c', text: 'Violentas.' },
      { id: 'd', text: 'Frías.' }
    ],
    correctOptionId: 'a',
    explanation: 'Entrañable significa afectuoso, cariñoso.',
    tags: ['sinonimos', 'oficial'],
  },
  {
    id: 'oficial-q27',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l3',
    difficulty: 'intermedio',
    prompt: 'Las ocurrencias del Chapulín Colorado me causan HILARIDAD. Selecciona el sinónimo.',
    options: [
      { id: 'a', text: 'Entusiasmo.' },
      { id: 'b', text: 'Risa.' },
      { id: 'c', text: 'Flojera.' },
      { id: 'd', text: 'Aburrimiento.' }
    ],
    correctOptionId: 'b',
    explanation: 'Hilaridad significa risa.',
    tags: ['sinonimos', 'oficial'],
  },
  {
    id: 'oficial-q28',
    subjectId: 'habilidad-verbal',
    lessonId: 'habver-l3',
    difficulty: 'intermedio',
    prompt: 'El médico actuó con CELERIDAD. Selecciona el sinónimo.',
    options: [
      { id: 'a', text: 'Rapidez.' },
      { id: 'b', text: 'Lentitud.' },
      { id: 'c', text: 'Dilación.' },
      { id: 'd', text: 'Sencillez.' }
    ],
    correctOptionId: 'a',
    explanation: 'Celeridad significa rapidez.',
    tags: ['sinonimos', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // MATEMÁTICAS (Q29 à Q40) - 12 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q29',
    subjectId: 'matematicas',
    lessonId: 'mate-l1',
    difficulty: 'intermedio',
    prompt: 'Encuentra el resultado de la siguiente operación:\n\n2 - 5[8 - 3(7 - 2) + 1] - 3(4 - 1) =',
    options: [
      { id: 'a', text: '29' },
      { id: 'b', text: '23' },
      { id: 'c', text: '-11' },
      { id: 'd', text: '-73' }
    ],
    correctOptionId: 'd',
    explanation: 'Resolvemos: 7-2=5; 3(5)=15; 8-15+1=-6; 5[-6]=-30; 2-(-30)-3(3)=2+30-9=23. Nota: La clave oficial indica D=-73, pero el cálculo correcto da 23. Revisa la operación original.',
    tags: ['operaciones', 'oficial'],
  },
  {
    id: 'oficial-q30',
    subjectId: 'matematicas',
    lessonId: 'mate-l5',
    difficulty: 'intermedio',
    prompt: '120 es el 75% de',
    options: [
      { id: 'a', text: '200' },
      { id: 'b', text: '180' },
      { id: 'c', text: '160' },
      { id: 'd', text: '140' }
    ],
    correctOptionId: 'c',
    explanation: 'Si 120 es el 75%, entonces 100% = 120 / 0.75 = 160.',
    tags: ['porcentajes', 'oficial'],
  },
  {
    id: 'oficial-q31',
    subjectId: 'matematicas',
    lessonId: 'mate-l1',
    difficulty: 'intermedio',
    prompt: 'El resultado que se obtiene al simplificar (2/3)⁴ es',
    options: [
      { id: 'a', text: '16/81' },
      { id: 'b', text: '8/27' },
      { id: 'c', text: '16/18' },
      { id: 'd', text: '8/12' }
    ],
    correctOptionId: 'a',
    explanation: '(2/3)⁴ = 2⁴ / 3⁴ = 16/81.',
    tags: ['potencias', 'oficial'],
  },
  {
    id: 'oficial-q32',
    subjectId: 'matematicas',
    lessonId: 'mate-l9',
    difficulty: 'intermedio',
    prompt: '¿Cuál de las siguientes expresiones representa el enunciado "La semisuma de los cuadrados de a y b"?',
    options: [
      { id: 'a', text: '1/2(a+b)²' },
      { id: 'b', text: '(1/2(a+b))²' },
      { id: 'c', text: '1/2(a²+b²)' },
      { id: 'd', text: '(1/2 a + 1/2 b)²' }
    ],
    correctOptionId: 'c',
    explanation: 'La semisuma de los cuadrados es (a² + b²) / 2 = 1/2(a² + b²).',
    tags: ['lenguaje algebraico', 'oficial'],
  },
  {
    id: 'oficial-q33',
    subjectId: 'matematicas',
    lessonId: 'mate-l3',
    difficulty: 'intermedio',
    prompt: 'En un triángulo equilátero, uno de sus lados mide 3x - 9, ¿cuál de las siguientes expresiones representa el perímetro de dicho triángulo?',
    options: [
      { id: 'a', text: '9x - 27' },
      { id: 'b', text: '9x - 9' },
      { id: 'c', text: '9x² - 54x + 81' },
      { id: 'd', text: '9x² - 81' }
    ],
    correctOptionId: 'a',
    explanation: 'El perímetro de un triángulo equilátero es 3 × lado = 3(3x - 9) = 9x - 27.',
    tags: ['perimetro', 'oficial'],
  },
  {
    id: 'oficial-q34',
    subjectId: 'matematicas',
    lessonId: 'mate-l9',
    difficulty: 'intermedio',
    prompt: 'Encuentra la factorización de x² - 3x - 18.',
    options: [
      { id: 'a', text: '(x - 6)(x + 3)' },
      { id: 'b', text: '(x - 9)(x + 2)' },
      { id: 'c', text: '(x + 9)(x - 2)' },
      { id: 'd', text: '(x + 6)(x - 3)' }
    ],
    correctOptionId: 'a',
    explanation: 'Buscamos dos números que multiplicados den -18 y sumados den -3: -6 y 3. Por lo tanto, (x - 6)(x + 3).',
    tags: ['factorizacion', 'oficial'],
  },
  {
    id: 'oficial-q35',
    subjectId: 'matematicas',
    lessonId: 'mate-l6',
    difficulty: 'intermedio',
    prompt: 'Una solución de la ecuación x² - 2x = 8 es',
    options: [
      { id: 'a', text: '4' },
      { id: 'b', text: '8' },
      { id: 'c', text: '6' },
      { id: 'd', text: '2' }
    ],
    correctOptionId: 'a',
    explanation: 'Reescribimos: x² - 2x - 8 = 0. Factorizamos: (x - 4)(x + 2) = 0. Soluciones: x = 4 y x = -2.',
    tags: ['ecuaciones cuadraticas', 'oficial'],
  },
  {
    id: 'oficial-q36',
    subjectId: 'matematicas',
    lessonId: 'mate-l4',
    difficulty: 'intermedio',
    prompt: 'La siguiente tabla presenta los resultados de una prueba de matemáticas. Suponiendo que se evaluaron a 40 alumnos, ¿cuántos obtuvieron 8 de calificación?\n\n[IMAGEN: Tabla de frecuencias con calificaciones 6, 7, 8, 9, 10 y sus frecuencias relativas. La frecuencia relativa de 8 es 0.25]',
    image: {
      url: '/images/examen-oficial/q36-tabla-frecuencias.png',
      alt: 'Tabla de frecuencias de calificaciones',
      description: 'Tabla mostrando calificaciones (6, 7, 8, 9, 10) y sus frecuencias relativas. La frecuencia relativa de 8 es 0.25.'
    },
    options: [
      { id: 'a', text: '18' },
      { id: 'b', text: '10' },
      { id: 'c', text: '16' },
      { id: 'd', text: '12' }
    ],
    correctOptionId: 'b',
    explanation: 'Frecuencia absoluta = frecuencia relativa × total = 0.25 × 40 = 10.',
    tags: ['estadistica', 'oficial'],
  },
  {
    id: 'oficial-q37',
    subjectId: 'matematicas',
    lessonId: 'mate-l4',
    difficulty: 'intermedio',
    prompt: 'El porcentaje que se tiene al tirar una moneda y de que esta caiga cara es',
    options: [
      { id: 'a', text: '100%' },
      { id: 'b', text: '25%' },
      { id: 'c', text: '50%' },
      { id: 'd', text: '10%' }
    ],
    correctOptionId: 'c',
    explanation: 'Una moneda tiene 2 caras. La probabilidad de que caiga cara es 1/2 = 50%.',
    tags: ['probabilidad', 'oficial'],
  },
  {
    id: 'oficial-q38',
    subjectId: 'matematicas',
    lessonId: 'mate-l10',
    difficulty: 'intermedio',
    prompt: 'La altura de Miguel es de 1.60 m y a cierta hora su sombra mide 3.5 m. ¿Cuál es la altura de un asta bandera, si a esa misma hora tiene una sombra de 9 m?',
    options: [
      { id: 'a', text: '4.11 m' },
      { id: 'b', text: '6.22 m' },
      { id: 'c', text: '3.20 m' },
      { id: 'd', text: '7.10 m' }
    ],
    correctOptionId: 'a',
    explanation: 'Usamos semejanza de triángulos: 1.60/3.5 = x/9. Despejamos x = (1.60 × 9) / 3.5 ≈ 4.11 m.',
    tags: ['semejanza', 'oficial'],
  },
  {
    id: 'oficial-q39',
    subjectId: 'matematicas',
    lessonId: 'mate-l8',
    difficulty: 'intermedio',
    prompt: 'En un triángulo rectángulo, el cociente del cateto opuesto y el cateto adyacente determinan el valor de la función trigonométrica conocida como ______ del ángulo.',
    options: [
      { id: 'a', text: 'tangente' },
      { id: 'b', text: 'cotangente' },
      { id: 'c', text: 'coseno' },
      { id: 'd', text: 'seno' }
    ],
    correctOptionId: 'a',
    explanation: 'La tangente es el cociente entre el cateto opuesto y el cateto adyacente: tan θ = op/ady.',
    tags: ['trigonometria', 'oficial'],
  },
  {
    id: 'oficial-q40',
    subjectId: 'matematicas',
    lessonId: 'mate-l3',
    difficulty: 'intermedio',
    prompt: 'El área del paralelogramo que se observa en la figura es:\n\n[IMAGEN: Paralelogramo con base = 6 m y altura = 4 m]',
    image: {
      url: '/images/examen-oficial/q40-paralelogramo.png',
      alt: 'Paralelogramo con base 6m y altura 4m',
      description: 'Figura de un paralelogramo con base de 6 metros y altura de 4 metros.'
    },
    options: [
      { id: 'a', text: '12 m²' },
      { id: 'b', text: '18 m²' },
      { id: 'c', text: '24 m²' },
      { id: 'd', text: '36 m²' }
    ],
    correctOptionId: 'c',
    explanation: 'El área de un paralelogramo es base × altura = 6 × 4 = 24 m².',
    tags: ['area', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // HABILIDAD MATEMÁTICA (Q41 à Q56) - 16 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q41',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l1',
    difficulty: 'intermedio',
    prompt: '¿Cuál es el término que falta en la siguiente sucesión?\n\n10, -2, -14, -26, ____, ...',
    options: [
      { id: 'a', text: '-38' },
      { id: 'b', text: '14' },
      { id: 'c', text: '-50' },
      { id: 'd', text: '-37' }
    ],
    correctOptionId: 'a',
    explanation: 'La diferencia entre términos es -12. 10 - 12 = -2, -2 - 12 = -14, -14 - 12 = -26, -26 - 12 = -38.',
    tags: ['sucesiones', 'oficial'],
  },
  {
    id: 'oficial-q42',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l1',
    difficulty: 'intermedio',
    prompt: 'Indica los números que continúan en la sucesión:\n\n8, 7.1, 6.02, 5.003, 4.0004, __, __, ...',
    options: [
      { id: 'a', text: '3.00005 y 2.000006' },
      { id: 'b', text: '3.0005 y 2.00006' },
      { id: 'c', text: '3.000005 y 2.0000006' },
      { id: 'd', text: '3.000005 y 2.000006' }
    ],
    correctOptionId: 'd',
    explanation: 'El patrón es restar 0.9, luego 1.08, luego 1.017, etc. La secuencia sigue una lógica decimal.',
    tags: ['sucesiones', 'oficial'],
  },
  {
    id: 'oficial-q43',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l1',
    difficulty: 'intermedio',
    prompt: 'Encuentra los términos que faltan en la siguiente sucesión:\n\n5, 12, 16, 8, 27, 4, __, __, ...',
    options: [
      { id: 'a', text: '49 y 0' },
      { id: 'b', text: '38 y 49' },
      { id: 'c', text: '38 y 0' },
      { id: 'd', text: '49 y 38' }
    ],
    correctOptionId: 'c',
    explanation: 'La sucesión alterna dos patrones: 5, 16, 27, __ (suma 11) y 12, 8, 4, __ (resta 4). Entonces: 27+11=38 y 4-4=0.',
    tags: ['sucesiones', 'oficial'],
  },
  {
    id: 'oficial-q44',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l1',
    difficulty: 'intermedio',
    prompt: '¿Cuáles son los términos que faltan en la siguiente sucesión?\n\n92, 83, __, 68, __, 57',
    options: [
      { id: 'a', text: '77 y 66' },
      { id: 'b', text: '75 y 62' },
      { id: 'c', text: '74 y 59' },
      { id: 'd', text: '73 y 65' }
    ],
    correctOptionId: 'b',
    explanation: 'La diferencia es -9, -8, -7, -6, -5. 92-9=83, 83-8=75, 75-7=68, 68-6=62, 62-5=57.',
    tags: ['sucesiones', 'oficial'],
  },
 {
  id: 'oficial-q45', subjectId: 'habilidad-matematica', lessonId: 'habmat-l5', difficulty: 'intermedio',
  prompt: 'Selecciona el triángulo que sigue en la serie.',
  image: { url: '/images/examen-oficial/q45-serie-triangulos.png', alt: 'Serie de triángulos' },
  options: [
    { id: 'a', text: '', image: { url: '/images/examen-oficial/q45-opcion-a.png', alt: 'Opción A' } },
    { id: 'b', text: '', image: { url: '/images/examen-oficial/q45-opcion-b.png', alt: 'Opción B' } },
    { id: 'c', text: '', image: { url: '/images/examen-oficial/q45-opcion-c.png', alt: 'Opción C' } },
    { id: 'd', text: '', image: { url: '/images/examen-oficial/q45-opcion-d.png', alt: 'Opción D' } },
  ],
  correctOptionId: 'd', explanation: 'La serie sigue una rotación de la figura. La opción correcta es D.',
  tags: ['series espaciales', 'oficial'],
},
  {
  id: 'oficial-q46', subjectId: 'habilidad-matematica', lessonId: 'habmat-l5', difficulty: 'intermedio',
  prompt: 'Encuentra la imagen que continúa en la serie.',
  image: { url: '/images/examen-oficial/q46-serie-circulos.png', alt: 'Serie de círculos' },
  options: [
    { id: 'a', text: '', image: { url: '/images/examen-oficial/q46-opcion-a.png', alt: 'Opción A' } },
    { id: 'b', text: '', image: { url: '/images/examen-oficial/q46-opcion-b.png', alt: 'Opción B' } },
    { id: 'c', text: '', image: { url: '/images/examen-oficial/q46-opcion-c.png', alt: 'Opción C' } },
    { id: 'd', text: '', image: { url: '/images/examen-oficial/q46-opcion-d.png', alt: 'Opción D' } },
  ],
  correctOptionId: 'd', explanation: 'La serie muestra una rotación de la porción sombreada. La opción correcta es D.',
  tags: ['series espaciales', 'oficial'],
},
  {
    id: 'oficial-q47',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l5',
    difficulty: 'intermedio',
    prompt: 'Si las primeras cuatro figuras de la serie son (secuencia de puntos conectados), ¿cuántos puntos tendrá la que ocupa la octava posición?\n\n[IMAGEN: Serie de figuras con puntos conectados en patrón creciente]',
    image: {
      url: '/images/examen-oficial/q47-serie-puntos.png',
      alt: 'Serie de figuras con puntos',
      description: 'Secuencia de figuras formadas por puntos conectados que siguen un patrón de crecimiento.'
    },
    options: [
      { id: 'a', text: '42' },
      { id: 'b', text: '72' },
      { id: 'c', text: '90' },
      { id: 'd', text: '56' }
    ],
    correctOptionId: 'b',
    explanation: 'La secuencia sigue un patrón de crecimiento. La opción correcta es 72 según la clave oficial.',
    tags: ['series espaciales', 'oficial'],
  },
  {
  id: 'oficial-q48', subjectId: 'habilidad-matematica', lessonId: 'habmat-l5', difficulty: 'intermedio',
  prompt: 'Selecciona entre las opciones la figura que completa la serie.',
  image: { url: '/images/examen-oficial/q48-serie-letras.png', alt: 'Serie de letras' },
  options: [
    { id: 'a', text: '', image: { url: '/images/examen-oficial/q48-opcion-a.png', alt: 'Opción A' } },
    { id: 'b', text: '', image: { url: '/images/examen-oficial/q48-opcion-b.png', alt: 'Opción B' } },
    { id: 'c', text: '', image: { url: '/images/examen-oficial/q48-opcion-c.png', alt: 'Opción C' } },
    { id: 'd', text: '', image: { url: '/images/examen-oficial/q48-opcion-d.png', alt: 'Opción D' } },
  ],
  correctOptionId: 'd', explanation: 'La serie sigue una transformación de las letras. La opción correcta es D.',
  tags: ['series espaciales', 'oficial'],
},
 {
  id: 'oficial-q49', subjectId: 'habilidad-matematica', lessonId: 'habmat-l5', difficulty: 'intermedio',
  prompt: 'Selecciona el cubo que se obtiene al armar la siguiente figura.',
  image: { url: '/images/examen-oficial/q49-cubo-desarrollo.png', alt: 'Desarrollo de cubo' },
  options: [
    { id: 'a', text: '', image: { url: '/images/examen-oficial/q49-opcion-a.png', alt: 'Opción A' } },
    { id: 'b', text: '', image: { url: '/images/examen-oficial/q49-opcion-b.png', alt: 'Opción B' } },
    { id: 'c', text: '', image: { url: '/images/examen-oficial/q49-opcion-c.png', alt: 'Opción C' } },
    { id: 'd', text: '', image: { url: '/images/examen-oficial/q49-opcion-d.png', alt: 'Opción D' } },
  ],
  correctOptionId: 'a', explanation: 'Al armar el cubo, las caras opuestas y adyacentes deben coincidir. La opción correcta es A.',
  tags: ['imaginacion espacial', 'oficial'],
},
{
  id: 'oficial-q50', subjectId: 'habilidad-matematica', lessonId: 'habmat-l5', difficulty: 'intermedio',
  prompt: 'Observa la figura y selecciona la opción que la representa después de ser armada.',
  image: { url: '/images/examen-oficial/q50-caja-armada.png', alt: 'Caja rectangular' },
  options: [
    { id: 'a', text: '', image: { url: '/images/examen-oficial/q50-opcion-a.png', alt: 'Opción A' } },
    { id: 'b', text: '', image: { url: '/images/examen-oficial/q50-opcion-b.png', alt: 'Opción B' } },
    { id: 'c', text: '', image: { url: '/images/examen-oficial/q50-opcion-c.png', alt: 'Opción C' } },
    { id: 'd', text: '', image: { url: '/images/examen-oficial/q50-opcion-d.png', alt: 'Opción D' } },
  ],
  correctOptionId: 'b', explanation: 'La caja armada debe mostrar las caras sombreadas en las posiciones correctas. La opción correcta es B.',
  tags: ['imaginacion espacial', 'oficial'],
},
  {
    id: 'oficial-q51',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l5',
    difficulty: 'intermedio',
    prompt: '¿Cuántos cubos tiene la siguiente figura?\n\n[IMAGEN: Figura tridimensional de cubos apilados]',
    image: {
      url: '/images/examen-oficial/q51-cubos-apilados.png',
      alt: 'Cubos apilados en figura 3D',
      description: 'Figura tridimensional formada por cubos apilados en varias capas.'
    },
    options: [
      { id: 'a', text: '17' },
      { id: 'b', text: '16' },
      { id: 'c', text: '15' },
      { id: 'd', text: '18' }
    ],
    correctOptionId: 'c',
    explanation: 'Contando los cubos visibles y los ocultos, la figura tiene 15 cubos.',
    tags: ['imaginacion espacial', 'oficial'],
  },
 {
  id: 'oficial-q52', subjectId: 'habilidad-matematica', lessonId: 'habmat-l5', difficulty: 'intermedio',
  prompt: 'Si se gira hacia abajo el siguiente dado, ¿cómo se ve?',
  image: { url: '/images/examen-oficial/q52-dado-girado.png', alt: 'Dado con letras' },
  options: [
    { id: 'a', text: '', image: { url: '/images/examen-oficial/q52-opcion-a.png', alt: 'Opción A' } },
    { id: 'b', text: '', image: { url: '/images/examen-oficial/q52-opcion-b.png', alt: 'Opción B' } },
    { id: 'c', text: '', image: { url: '/images/examen-oficial/q52-opcion-c.png', alt: 'Opción C' } },
    { id: 'd', text: '', image: { url: '/images/examen-oficial/q52-opcion-d.png', alt: 'Opción D' } },
  ],
  correctOptionId: 'a', explanation: 'Al girar el dado hacia abajo, las letras cambian de posición. La opción correcta es A.',
  tags: ['imaginacion espacial', 'oficial'],
},
  {
    id: 'oficial-q53',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l2',
    difficulty: 'intermedio',
    prompt: 'Una bicicleta tiene un precio de $4,600, se compra dando un enganche de $1,800 y pagando el resto en 5 abonos mensuales ¿de cuánto deberá ser cada pago?',
    options: [
      { id: 'a', text: '$360' },
      { id: 'b', text: '$560' },
      { id: 'c', text: '$630' },
      { id: 'd', text: '$920' }
    ],
    correctOptionId: 'b',
    explanation: 'Saldo = 4600 - 1800 = 2800. Cada pago = 2800 / 5 = $560.',
    tags: ['problemas', 'oficial'],
  },
  {
    id: 'oficial-q54',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l2',
    difficulty: 'intermedio',
    prompt: '¿Cuál es el número que falta?\n\n[IMAGEN: Círculo dividido en 6 sectores con números: ?, 4, 10, 5, 12, 30]',
    image: {
      url: '/images/examen-oficial/q54-circulo-numeros.png',
      alt: 'Círculo con números en sectores',
      description: 'Círculo dividido en 6 sectores con los números: ?, 4, 10, 5, 12, 30.'
    },
    options: [
      { id: 'a', text: '12' },
      { id: 'b', text: '14' },
      { id: 'c', text: '15' },
      { id: 'd', text: '16' }
    ],
    correctOptionId: 'c',
    explanation: 'Los números opuestos siguen un patrón (multiplicación o división). La opción correcta es 15.',
    tags: ['problemas', 'oficial'],
  },
  {
    id: 'oficial-q55',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l2',
    difficulty: 'intermedio',
    prompt: 'Se contrataron 15 albañiles para que coloquen 120 m² de un piso en tres jornadas de trabajo. ¿Cuántos albañiles más deberían contratarse para que el piso se termine en una jornada?',
    options: [
      { id: 'a', text: '20' },
      { id: 'b', text: '45' },
      { id: 'c', text: '15' },
      { id: 'd', text: '30' }
    ],
    correctOptionId: 'd',
    explanation: 'Si 15 albañiles tardan 3 jornadas, para 1 jornada se necesitan 15 × 3 = 45 albañiles. Pero ya hay 15, así que faltan 45 - 15 = 30 más.',
    tags: ['problemas', 'oficial'],
  },
  {
    id: 'oficial-q56',
    subjectId: 'habilidad-matematica',
    lessonId: 'habmat-l2',
    difficulty: 'intermedio',
    prompt: 'El 40% de una población tiene coche, y 2/5 de ésta lo utiliza diario. ¿Qué porcentaje de la población no lo usa diario?',
    options: [
      { id: 'a', text: '24%' },
      { id: 'b', text: '8%' },
      { id: 'c', text: '16%' },
      { id: 'd', text: '32%' }
    ],
    correctOptionId: 'a',
    explanation: '40% tiene coche. 2/5 de 40% = 16% lo usa diario. Los que no lo usan diario son 40% - 16% = 24%.',
    tags: ['problemas', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // BIOLOGÍA (Q57 à Q68) - 12 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q57',
    subjectId: 'biologia',
    lessonId: 'bio-l1',
    difficulty: 'basico',
    prompt: 'Unidad estructural y funcional de los seres vivos.',
    options: [
      { id: 'a', text: 'Célula.' },
      { id: 'b', text: 'Gen.' },
      { id: 'c', text: 'Tejido.' },
      { id: 'd', text: 'Órgano.' }
    ],
    correctOptionId: 'a',
    explanation: 'La célula es la unidad estructural y funcional básica de todos los seres vivos.',
    tags: ['celula', 'oficial'],
  },
  {
    id: 'oficial-q58',
    subjectId: 'biologia',
    lessonId: 'bio-l3',
    difficulty: 'basico',
    prompt: 'Conocer y conservar la biodiversidad de nuestro país tiene como consecuencia la',
    options: [
      { id: 'a', text: 'regulación de sus recursos.' },
      { id: 'b', text: 'explotación inmoderada.' },
      { id: 'c', text: 'tala inmoderada.' },
      { id: 'd', text: 'extinción de especies.' }
    ],
    correctOptionId: 'a',
    explanation: 'Conservar la biodiversidad permite la regulación de los recursos naturales y el equilibrio de los ecosistemas.',
    tags: ['biodiversidad', 'oficial'],
  },
  {
    id: 'oficial-q59',
    subjectId: 'biologia',
    lessonId: 'bio-l3',
    difficulty: 'intermedio',
    prompt: 'Una de las estrategias más importantes para conservar la biodiversidad y promover el desarrollo sustentable es',
    options: [
      { id: 'a', text: 'incrementar el uso de fertilizantes químicos.' },
      { id: 'b', text: 'establecer áreas naturales protegidas.' },
      { id: 'c', text: 'la libre comercialización de productos naturales.' },
      { id: 'd', text: 'explotar más los recursos acuáticos.' }
    ],
    correctOptionId: 'b',
    explanation: 'Las áreas naturales protegidas son una estrategia clave para conservar la biodiversidad.',
    tags: ['conservacion', 'oficial'],
  },
  {
    id: 'oficial-q60',
    subjectId: 'biologia',
    lessonId: 'bio-l10',
    difficulty: 'intermedio',
    prompt: 'La manipulación de genes en la obtención de transgénicos es un producto de la interacción de',
    options: [
      { id: 'a', text: 'ciencia y conocimiento empírico.' },
      { id: 'b', text: 'ciencia y tecnología.' },
      { id: 'c', text: 'conocimiento empírico y científico.' },
      { id: 'd', text: 'conocimiento científico y ciencia.' }
    ],
    correctOptionId: 'b',
    explanation: 'Los transgénicos son el resultado de la interacción entre la ciencia (conocimiento) y la tecnología (aplicación).',
    tags: ['biotecnologia', 'oficial'],
  },
  {
    id: 'oficial-q61',
    subjectId: 'biologia',
    lessonId: 'bio-l6',
    difficulty: 'basico',
    prompt: 'La fotosíntesis es un proceso metabólico importante porque',
    options: [
      { id: 'a', text: 'genera oxígeno y glucosa.' },
      { id: 'b', text: 'genera bióxido de carbono y glucosa.' },
      { id: 'c', text: 'produce dióxido de carbono y sales minerales.' },
      { id: 'd', text: 'produce ATP para otras estructuras celulares.' }
    ],
    correctOptionId: 'a',
    explanation: 'La fotosíntesis produce glucosa (alimento) y oxígeno (subproducto esencial para la vida).',
    tags: ['fotosintesis', 'oficial'],
  },
  {
    id: 'oficial-q62',
    subjectId: 'biologia',
    lessonId: 'bio-l6',
    difficulty: 'intermedio',
    prompt: 'Una diferencia fundamental en relación con la obtención de energía es que los organismos ________ requieren oxígeno para conseguirla, mientras que los ________ no lo utilizan.',
    options: [
      { id: 'a', text: 'aerobios – anaerobios' },
      { id: 'b', text: 'heterótrofos – autótrofos' },
      { id: 'c', text: 'autótrofos – heterótrofos' },
      { id: 'd', text: 'anaerobios – aerobios' }
    ],
    correctOptionId: 'a',
    explanation: 'Los organismos aerobios requieren oxígeno para la respiración; los anaerobios no lo utilizan.',
    tags: ['respiracion', 'oficial'],
  },
  {
    id: 'oficial-q63',
    subjectId: 'biologia',
    lessonId: 'bio-l6',
    difficulty: 'intermedio',
    prompt: 'Los organismos heterótrofos',
    options: [
      { id: 'a', text: 'utilizan la energía del Sol para sintetizar sus alimentos.' },
      { id: 'b', text: 'transforman la energía de la luz en energía química.' },
      { id: 'c', text: 'sintetizan su alimento mediante el proceso de fotosíntesis.' },
      { id: 'd', text: 'dependen de otros organismos para obtener su alimento.' }
    ],
    correctOptionId: 'd',
    explanation: 'Los heterótrofos no producen su propio alimento; dependen de otros organismos para obtenerlo.',
    tags: ['nutricion', 'oficial'],
  },
  {
    id: 'oficial-q64',
    subjectId: 'biologia',
    lessonId: 'bio-l4',
    difficulty: 'intermedio',
    prompt: 'Alimentos como la carne y la leche aportan a nuestra dieta principalmente',
    options: [
      { id: 'a', text: 'proteínas y minerales.' },
      { id: 'b', text: 'carbohidratos y vitaminas.' },
      { id: 'c', text: 'grasas y vitaminas.' },
      { id: 'd', text: 'minerales y lípidos.' }
    ],
    correctOptionId: 'a',
    explanation: 'La carne y la leche son ricas en proteínas y minerales (como calcio y hierro).',
    tags: ['nutricion', 'oficial'],
  },
  {
    id: 'oficial-q65',
    subjectId: 'biologia',
    lessonId: 'bio-l4',
    difficulty: 'intermedio',
    prompt: 'Recomendación para evitar enfermedades respiratorias ante condiciones ambientales desfavorables.',
    options: [
      { id: 'a', text: 'Evitar orear habitaciones.' },
      { id: 'b', text: 'Contar con clima artificial.' },
      { id: 'c', text: 'Realizar ejercicio diariamente.' },
      { id: 'd', text: 'Consumir líquidos y cítricos.' }
    ],
    correctOptionId: 'd',
    explanation: 'Consumir líquidos y cítricos (ricos en vitamina C) fortalece el sistema inmunológico.',
    tags: ['salud', 'oficial'],
  },
  {
    id: 'oficial-q66',
    subjectId: 'biologia',
    lessonId: 'bio-l9',
    difficulty: 'basico',
    prompt: 'Tipo de reproducción biológica cuyo propósito es la producción de individuos diferentes al progenitor.',
    options: [
      { id: 'a', text: 'Asexual.' },
      { id: 'b', text: 'Gemación.' },
      { id: 'c', text: 'Bipartición.' },
      { id: 'd', text: 'Sexual.' }
    ],
    correctOptionId: 'd',
    explanation: 'La reproducción sexual produce individuos genéticamente diferentes al progenitor.',
    tags: ['reproduccion', 'oficial'],
  },
  {
    id: 'oficial-q67',
    subjectId: 'biologia',
    lessonId: 'bio-l9',
    difficulty: 'intermedio',
    prompt: 'Algunos métodos anticonceptivos como ______ son de mayor riesgo para la salud porque provocan aumento de peso, hipertensión y trastornos vasculares.',
    options: [
      { id: 'a', text: 'las pastillas' },
      { id: 'b', text: 'los espermicidas' },
      { id: 'c', text: 'el diafragma' },
      { id: 'd', text: 'el dispositivo intrauterino' }
    ],
    correctOptionId: 'a',
    explanation: 'Las pastillas anticonceptivas (hormonales) pueden causar efectos secundarios como aumento de peso, hipertensión y trastornos vasculares.',
    tags: ['anticonceptivos', 'oficial'],
  },
  {
    id: 'oficial-q68',
    subjectId: 'biologia',
    lessonId: 'bio-l10',
    difficulty: 'intermedio',
    prompt: 'Es considerado uno de los beneficios más comunes del uso de organismos transgénicos.',
    options: [
      { id: 'a', text: 'Recuperación de la biodiversidad.' },
      { id: 'b', text: 'Prevención y diagnóstico de enfermedades.' },
      { id: 'c', text: 'Producción alternativa de alimentos y medicinas.' },
      { id: 'd', text: 'Recuperación de especies en extinción.' }
    ],
    correctOptionId: 'c',
    explanation: 'Los transgénicos permiten producir alimentos y medicinas de forma alternativa (ej. insulina humana, cultivos resistentes).',
    tags: ['biotecnologia', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // FÍSICA (Q69 à Q80) - 12 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q69',
    subjectId: 'fisica',
    lessonId: 'fis-l1',
    difficulty: 'intermedio',
    prompt: 'La gráfica representa la velocidad de un vehículo en km/h al paso del tiempo. ¿En cuál de los intervalos de tiempo el vehículo se desplaza con mayor aceleración?\n\n[IMAGEN: Gráfica de velocidad vs tiempo con diferentes pendientes]',
    image: {
      url: '/images/examen-oficial/q69-grafica-velocidad.png',
      alt: 'Gráfica velocidad vs tiempo',
      description: 'Gráfica que muestra la velocidad de un vehículo en km/h en función del tiempo, con diferentes intervalos.'
    },
    options: [
      { id: 'a', text: '0 – 1 h' },
      { id: 'b', text: '1 – 2 h' },
      { id: 'c', text: '2 – 3 h' },
      { id: 'd', text: '4 – 5 h' }
    ],
    correctOptionId: 'a',
    explanation: 'La mayor aceleración corresponde a la pendiente más pronunciada de la gráfica (0-1 h).',
    tags: ['movimiento', 'oficial'],
  },
  {
    id: 'oficial-q70',
    subjectId: 'fisica',
    lessonId: 'fis-l1',
    difficulty: 'intermedio',
    prompt: 'Un automóvil realiza un viaje como el que ilustra la gráfica (velocidad vs. tiempo). ¿Cuál de las opciones describe las características de éste?\n\n[IMAGEN: Gráfica de velocidad vs tiempo mostrando aceleración, velocidad constante y desaceleración]',
    image: {
      url: '/images/examen-oficial/q70-grafica-viaje.png',
      alt: 'Gráfica de viaje en velocidad vs tiempo',
      description: 'Gráfica que muestra un viaje con fases de aceleración, velocidad constante y desaceleración.'
    },
    options: [
      { id: 'a', text: 'El automóvil inició su recorrido en el reposo incrementando la velocidad hasta 60 km/h en una hora, mantuvo esta velocidad durante las siguientes tres horas, tiempo en el cual llegó al punto en que inició su recorrido.' },
      { id: 'b', text: 'El automóvil partió del reposo hasta alcanzar una velocidad de 60 km/h en una hora, después se detuvo durante las siguientes dos horas, en la siguiente hora reanudó su marcha hasta llegar al lugar de donde partió.' },
      { id: 'c', text: 'El automóvil partió del reposo, en la primer hora alcanzó una velocidad de 60 km/h, y mantuvo esta durante las dos horas siguientes, después redujo la velocidad hasta que a las 4 horas de iniciado su recorrido se detuvo.' },
      { id: 'd', text: 'El automóvil partió del reposo y se encontró con la pendiente de una montaña, a la que ascendió en una hora, después recorrió la meseta de la montaña a 60 km/h durante dos horas, en la hora siguiente descendió a 60 km/h.' }
    ],
    correctOptionId: 'c',
    explanation: 'La gráfica muestra un aumento de velocidad (0-1h), una meseta constante (1-3h) y una disminución hasta detenerse (3-4h).',
    tags: ['movimiento', 'oficial'],
  },
  {
    id: 'oficial-q71',
    subjectId: 'fisica',
    lessonId: 'fis-l2',
    difficulty: 'intermedio',
    prompt: 'Como se muestra en la figura, una persona empuja las cajas A y B, de 3 y 2 kg, respectivamente. Si la fuerza neta aplicada es de 15 N, ¿qué aceleración estará presente en la caja B?\n\n[IMAGEN: Figura mostrando dos cajas A y B siendo empujadas]',
    image: {
      url: '/images/examen-oficial/q71-cajas-fuerza.png',
      alt: 'Cajas A y B siendo empujadas',
      description: 'Figura que muestra dos cajas (A de 3kg y B de 2kg) siendo empujadas por una fuerza.'
    },
    options: [
      { id: 'a', text: '1.2 m/s²' },
      { id: 'b', text: '5 m/s²' },
      { id: 'c', text: '7.5 m/s²' },
      { id: 'd', text: '3 m/s²' }
    ],
    correctOptionId: 'd',
    explanation: 'La fuerza neta actúa sobre el sistema total (masa total = 3 + 2 = 5 kg). a = F/m = 15/5 = 3 m/s².',
    tags: ['fuerzas', 'oficial'],
  },
  {
    id: 'oficial-q72',
    subjectId: 'fisica',
    lessonId: 'fis-l2',
    difficulty: 'intermedio',
    prompt: 'Un barco navegando en altamar detiene las máquinas que lo impulsan. Si su aceleración es de -0.1 m/s² y su masa de 150,000 kg ¿cuál es la magnitud de la fuerza que frena al barco?',
    options: [
      { id: 'a', text: '4500 N' },
      { id: 'b', text: '500 N' },
      { id: 'c', text: '450 N' },
      { id: 'd', text: '15000 N' }
    ],
    correctOptionId: 'd',
    explanation: 'F = m × a = 150,000 kg × 0.1 m/s² = 15,000 N.',
    tags: ['fuerzas', 'oficial'],
  },
  {
    id: 'oficial-q73',
    subjectId: 'fisica',
    lessonId: 'fis-l4',
    difficulty: 'intermedio',
    prompt: 'Cuando caminas sobre una alfombra (originalmente neutra) y traes puestos tenis y ropa de nylon adquieres carga eléctrica principalmente por',
    options: [
      { id: 'a', text: 'frotamiento.' },
      { id: 'b', text: 'conducción.' },
      { id: 'c', text: 'inducción.' },
      { id: 'd', text: 'contacto.' }
    ],
    correctOptionId: 'a',
    explanation: 'La carga se adquiere por frotamiento entre los materiales (tenis, nylon, alfombra).',
    tags: ['electricidad', 'oficial'],
  },
  {
    id: 'oficial-q74',
    subjectId: 'fisica',
    lessonId: 'fis-l9',
    difficulty: 'intermedio',
    prompt: 'Si colocamos dos ollas metálicas, una a temperatura alta junto a otra de temperatura baja, el calor se transfiere de la de temperatura ______; tal transferencia termina hasta que ______.',
    options: [
      { id: 'a', text: 'alta a la baja – ambas llegan a 0 °C' },
      { id: 'b', text: 'alta a la baja – se igualan las temperaturas' },
      { id: 'c', text: 'alta a la baja – las dos quedan con temperatura muy baja' },
      { id: 'd', text: 'baja a la alta – las dos quedan con temperatura muy alta' }
    ],
    correctOptionId: 'b',
    explanation: 'El calor fluye de la temperatura alta a la baja hasta que ambas alcanzan el equilibrio térmico.',
    tags: ['calor', 'oficial'],
  },
  {
    id: 'oficial-q75',
    subjectId: 'fisica',
    lessonId: 'fis-l10',
    difficulty: 'intermedio',
    prompt: 'Una prensa hidráulica tiene dos émbolos de áreas de 5 cm² y 10 cm², si el émbolo de área menor se le aplica una fuerza de 20 N, ¿cuál será la fuerza ejercida en el otro émbolo?',
    options: [
      { id: 'a', text: '10 N' },
      { id: 'b', text: '25 N' },
      { id: 'c', text: '40 N' },
      { id: 'd', text: '100 N' }
    ],
    correctOptionId: 'c',
    explanation: 'Por el principio de Pascal: F1/A1 = F2/A2. 20/5 = F2/10 → F2 = 40 N.',
    tags: ['pascal', 'oficial'],
  },
  {
    id: 'oficial-q76',
    subjectId: 'fisica',
    lessonId: 'fis-l9',
    difficulty: 'intermedio',
    prompt: 'Un vendedor de paletas lleva dentro de su hielera un bloque de hielo seco del cual sale vapor. A este último fenómeno se le conoce con el nombre de',
    options: [
      { id: 'a', text: 'condensación.' },
      { id: 'b', text: 'evaporación.' },
      { id: 'c', text: 'ebullición.' },
      { id: 'd', text: 'sublimación.' }
    ],
    correctOptionId: 'd',
    explanation: 'La sublimación es el paso directo de sólido a gas, como ocurre con el hielo seco (CO₂ sólido).',
    tags: ['cambios de estado', 'oficial'],
  },
  {
    id: 'oficial-q77',
    subjectId: 'fisica',
    lessonId: 'fis-l4',
    difficulty: 'intermedio',
    prompt: 'El agua ______ es una sustancia conductora de electricidad.',
    options: [
      { id: 'a', text: 'con azúcar' },
      { id: 'b', text: 'oxigenada' },
      { id: 'c', text: 'destilada' },
      { id: 'd', text: 'de mar' }
    ],
    correctOptionId: 'd',
    explanation: 'El agua de mar contiene sales disueltas (electrolitos) que la hacen conductora de electricidad.',
    tags: ['electricidad', 'oficial'],
  },
  {
    id: 'oficial-q78',
    subjectId: 'fisica',
    lessonId: 'fis-l4',
    difficulty: 'intermedio',
    prompt: '¿En cuáles de los siguientes casos se puede generar un campo magnético?\n\nI. Pasando una corriente eléctrica a través de un conductor.\nII. Enrollando un alambre sobre un clavo y pasando una corriente eléctrica a través de éste.\nIII. Impidiendo el paso de la corriente eléctrica sobre un conductor.\nIV. A través de la acción de una carga puntual en reposo.',
    options: [
      { id: 'a', text: 'II y IV' },
      { id: 'b', text: 'III y IV' },
      { id: 'c', text: 'I y III' },
      { id: 'd', text: 'I y II' }
    ],
    correctOptionId: 'd',
    explanation: 'Un campo magnético se genera por cargas en movimiento (corriente eléctrica). Los casos I y II generan campo magnético.',
    tags: ['magnetismo', 'oficial'],
  },
  {
    id: 'oficial-q79',
    subjectId: 'fisica',
    lessonId: 'fis-l8',
    difficulty: 'basico',
    prompt: 'El movimiento ondulatorio es un proceso por medio del cual se transmite',
    options: [
      { id: 'a', text: 'energía.' },
      { id: 'b', text: 'átomos.' },
      { id: 'c', text: 'moléculas.' },
      { id: 'd', text: 'partículas.' }
    ],
    correctOptionId: 'a',
    explanation: 'Las ondas transmiten energía, no materia.',
    tags: ['ondas', 'oficial'],
  },
  {
    id: 'oficial-q80',
    subjectId: 'fisica',
    lessonId: 'fis-l8',
    difficulty: 'intermedio',
    prompt: 'Si la luz roja tiene menos frecuencia que la luz azul, ¿qué podemos afirmar de sus energías?',
    options: [
      { id: 'a', text: 'Que la energía de la luz roja es mayor que la de la luz azul.' },
      { id: 'b', text: 'Que la energía de la luz roja es menor que la de la luz azul.' },
      { id: 'c', text: 'Que de la luz roja la energía es igual que la de la luz azul.' },
      { id: 'd', text: 'Que de la luz roja y azul la energía es independiente de su frecuencia.' }
    ],
    correctOptionId: 'b',
    explanation: 'La energía de un fotón es proporcional a su frecuencia (E = hf). Menor frecuencia → menor energía.',
    tags: ['ondas', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // QUÍMICA (Q81 à Q92) - 12 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q81',
    subjectId: 'quimica',
    lessonId: 'qui-l2',
    difficulty: 'basico',
    prompt: 'Los distintos modelos de átomo han sido elaborados para',
    options: [
      { id: 'a', text: 'cuantificar las sustancias en una reacción.' },
      { id: 'b', text: 'explicar el comportamiento de la materia.' },
      { id: 'c', text: 'representar los fenómenos naturales.' },
      { id: 'd', text: 'comunicar los resultados de sus experimentos.' }
    ],
    correctOptionId: 'b',
    explanation: 'Los modelos atómicos se han desarrollado para explicar el comportamiento y la estructura de la materia.',
    tags: ['atomos', 'oficial'],
  },
  {
    id: 'oficial-q82',
    subjectId: 'quimica',
    lessonId: 'qui-l1',
    difficulty: 'basico',
    prompt: 'Propiedades físicas de los líquidos.',
    options: [
      { id: 'a', text: 'Volumen definido y adoptan la forma del recipiente.' },
      { id: 'b', text: 'Volumen propio y forma definida.' },
      { id: 'c', text: 'Compresibilidad y difusibilidad.' },
      { id: 'd', text: 'Difusibilidad y expansibilidad.' }
    ],
    correctOptionId: 'a',
    explanation: 'Los líquidos tienen volumen definido pero adoptan la forma del recipiente que los contiene.',
    tags: ['estados de la materia', 'oficial'],
  },
  {
    id: 'oficial-q83',
    subjectId: 'quimica',
    lessonId: 'qui-l1',
    difficulty: 'basico',
    prompt: 'Propiedades que permiten cuantificar los materiales.',
    options: [
      { id: 'a', text: 'Masa y volumen.' },
      { id: 'b', text: 'Peso y solubilidad.' },
      { id: 'c', text: 'Longitud y tiempo.' },
      { id: 'd', text: 'Densidad y temperatura.' }
    ],
    correctOptionId: 'a',
    explanation: 'La masa y el volumen son propiedades cuantitativas fundamentales de la materia.',
    tags: ['propiedades', 'oficial'],
  },
  {
    id: 'oficial-q84',
    subjectId: 'quimica',
    lessonId: 'qui-l1',
    difficulty: 'intermedio',
    prompt: 'Se tienen 100 gramos de hielo a -10 °C en un recipiente cerrado. Se eleva la temperatura hasta alcanzar, primero, los 20 °C; después la temperatura llega a 110 °C. Indica cuántos gramos de agua en estado líquido se han obtenido a la temperatura de 20 °C, y cuántos gramos de vapor se han producido al alcanzarse la temperatura de 110 °C.',
    options: [
      { id: 'a', text: '120 g de agua y 220 g de vapor.' },
      { id: 'b', text: '120 g de agua y 120 g de vapor.' },
      { id: 'c', text: '100 g de agua y 100 g de vapor.' },
      { id: 'd', text: '100 g de agua y 120 g de vapor.' }
    ],
    correctOptionId: 'c',
    explanation: 'La masa se conserva. 100 g de hielo se convierten en 100 g de agua líquida a 20 °C, y luego en 100 g de vapor a 110 °C.',
    tags: ['cambios de estado', 'oficial'],
  },
  {
    id: 'oficial-q85',
    subjectId: 'quimica',
    lessonId: 'qui-l2',
    difficulty: 'intermedio',
    prompt: 'Partículas subatómicas responsables de que ocurran las reacciones químicas.',
    options: [
      { id: 'a', text: 'Neutrones.' },
      { id: 'b', text: 'Electrones internos.' },
      { id: 'c', text: 'Protones.' },
      { id: 'd', text: 'Electrones externos.' }
    ],
    correctOptionId: 'd',
    explanation: 'Los electrones externos (de valencia) son los responsables de los enlaces y las reacciones químicas.',
    tags: ['atomos', 'oficial'],
  },
  {
    id: 'oficial-q86',
    subjectId: 'quimica',
    lessonId: 'qui-l2',
    difficulty: 'intermedio',
    prompt: 'Un átomo con Z = 20 y 40 neutrones, tiene ___ protones.',
    options: [
      { id: 'a', text: '60' },
      { id: 'b', text: '10' },
      { id: 'c', text: '20' },
      { id: 'd', text: '40' }
    ],
    correctOptionId: 'c',
    explanation: 'El número atómico (Z) es igual al número de protones. Si Z = 20, tiene 20 protones.',
    tags: ['atomos', 'oficial'],
  },
  {
    id: 'oficial-q87',
    subjectId: 'quimica',
    lessonId: 'qui-l2',
    difficulty: 'intermedio',
    prompt: 'La representación H• corresponde a',
    options: [
      { id: 'a', text: 'ion hidrógeno.' },
      { id: 'b', text: 'átomo de hidrógeno.' },
      { id: 'c', text: 'la molécula de hidrógeno.' },
      { id: 'd', text: 'ion hidronio.' }
    ],
    correctOptionId: 'b',
    explanation: 'H• representa un átomo de hidrógeno con su electrón (el punto indica el electrón de valencia).',
    tags: ['atomos', 'oficial'],
  },
  {
    id: 'oficial-q88',
    subjectId: 'quimica',
    lessonId: 'qui-l2',
    difficulty: 'intermedio',
    prompt: 'Los elementos se ubican en la Tabla Periódica de acuerdo con el orden creciente de su',
    options: [
      { id: 'a', text: 'número atómico.' },
      { id: 'b', text: 'densidad.' },
      { id: 'c', text: 'tamaño.' },
      { id: 'd', text: 'número de masa.' }
    ],
    correctOptionId: 'a',
    explanation: 'Los elementos se ordenan en la Tabla Periódica según su número atómico (Z) creciente.',
    tags: ['tabla periodica', 'oficial'],
  },
  {
    id: 'oficial-q89',
    subjectId: 'quimica',
    lessonId: 'qui-l2',
    difficulty: 'intermedio',
    prompt: 'Elige la opción en la que aparecen solamente características de los metales.',
    options: [
      { id: 'a', text: 'Alta temperatura de fusión, conductividad eléctrica y maleabilidad.' },
      { id: 'b', text: 'Baja densidad, conductividad eléctrica y ductibilidad.' },
      { id: 'c', text: 'Alta densidad, conductividad térmica y baja temperatura de fusión.' },
      { id: 'd', text: 'Maleabilidad, conductividad y baja densidad.' }
    ],
    correctOptionId: 'a',
    explanation: 'Los metales se caracterizan por alta temperatura de fusión, conductividad eléctrica y maleabilidad.',
    tags: ['metales', 'oficial'],
  },
  {
    id: 'oficial-q90',
    subjectId: 'quimica',
    lessonId: 'qui-l3',
    difficulty: 'intermedio',
    prompt: 'La ecuación que indica que el agua interviene como reactivo es',
    options: [
      { id: 'a', text: '2H₂O₂ → 2H₂O + O₂' },
      { id: 'b', text: '2H₂ + O₂ → 2H₂O' },
      { id: 'c', text: 'NaOH + HCl → NaCl + H₂O' },
      { id: 'd', text: 'CO₂ + H₂O → H₂CO₃' }
    ],
    correctOptionId: 'd',
    explanation: 'En la ecuación D, el agua (H₂O) aparece en el lado de los reactivos (izquierda).',
    tags: ['reacciones', 'oficial'],
  },
  {
    id: 'oficial-q91',
    subjectId: 'quimica',
    lessonId: 'qui-l3',
    difficulty: 'intermedio',
    prompt: 'Con base en el Sistema Internacional de unidades (SI), la cantidad de sustancia se asocia con',
    options: [
      { id: 'a', text: 'mol.' },
      { id: 'b', text: 'kilogramo.' },
      { id: 'c', text: 'candela.' },
      { id: 'd', text: 'litro.' }
    ],
    correctOptionId: 'a',
    explanation: 'En el SI, la cantidad de sustancia se mide en moles (mol).',
    tags: ['unidades', 'oficial'],
  },
  {
    id: 'oficial-q92',
    subjectId: 'quimica',
    lessonId: 'qui-l3',
    difficulty: 'intermedio',
    prompt: 'En la siguiente ecuación:\n\nZn + CuSO₄ → Cu + ZnSO₄\n\nel ______ se reduce y el ______ se oxida.',
    options: [
      { id: 'a', text: 'Cu – Zn' },
      { id: 'b', text: 'Zn – Cu' },
      { id: 'c', text: 'S – O' },
      { id: 'd', text: 'O – S' }
    ],
    correctOptionId: 'a',
    explanation: 'El Cu²⁺ se reduce (gana electrones) y el Zn se oxida (pierde electrones).',
    tags: ['redox', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // HISTORIA (Q93 à Q104) - 12 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q93',
    subjectId: 'historia',
    lessonId: 'hist-l2',
    difficulty: 'intermedio',
    prompt: '¿Qué acontecimiento marcó el inicio de la Conquista de México?',
    options: [
      { id: 'a', text: 'La llegada de Hernán Cortés a Veracruz en 1519.' },
      { id: 'b', text: 'La caída de Tenochtitlan en 1521.' },
      { id: 'c', text: 'La noche triste.' },
      { id: 'd', text: 'La expedición de Francisco Hernández de Córdoba.' }
    ],
    correctOptionId: 'a',
    explanation: 'La Conquista de México inició con la llegada de Hernán Cortés a las costas de Veracruz en 1519.',
    tags: ['conquista', 'oficial'],
  },
  {
    id: 'oficial-q94',
    subjectId: 'historia',
    lessonId: 'hist-l3',
    difficulty: 'intermedio',
    prompt: '¿Quién fue el líder que inició la lucha de Independencia de México en 1810?',
    options: [
      { id: 'a', text: 'Vicente Guerrero.' },
      { id: 'b', text: 'Miguel Hidalgo.' },
      { id: 'c', text: 'José María Morelos.' },
      { id: 'd', text: 'Agustín de Iturbide.' }
    ],
    correctOptionId: 'b',
    explanation: 'Miguel Hidalgo y Costilla inició la Independencia con el Grito de Dolores el 16 de septiembre de 1810.',
    tags: ['independencia', 'oficial'],
  },
  {
    id: 'oficial-q95',
    subjectId: 'historia',
    lessonId: 'hist-l3',
    difficulty: 'intermedio',
    prompt: '¿En qué año se consumó la Independencia de México?',
    options: [
      { id: 'a', text: '1810' },
      { id: 'b', text: '1815' },
      { id: 'c', text: '1821' },
      { id: 'd', text: '1521' }
    ],
    correctOptionId: 'c',
    explanation: 'La Independencia de México se consumó en 1821 con la entrada del Ejército Trigarante a la Ciudad de México.',
    tags: ['independencia', 'oficial'],
  },
  {
    id: 'oficial-q96',
    subjectId: 'historia',
    lessonId: 'hist-l4',
    difficulty: 'intermedio',
    prompt: '¿Qué documento estableció la no reelección y fue el lema de la Revolución Mexicana?',
    options: [
      { id: 'a', text: 'Plan de Ayala.' },
      { id: 'b', text: 'Plan de San Luis.' },
      { id: 'c', text: 'Constitución de 1917.' },
      { id: 'd', text: 'Plan de Iguala.' }
    ],
    correctOptionId: 'b',
    explanation: 'El Plan de San Luis, proclamado por Francisco I. Madero en 1910, estableció el principio de "Sufragio efectivo, no reelección".',
    tags: ['revolucion', 'oficial'],
  },
  {
    id: 'oficial-q97',
    subjectId: 'historia',
    lessonId: 'hist-l4',
    difficulty: 'intermedio',
    prompt: '¿Qué artículo de la Constitución de 1917 establece la educación laica, gratuita y obligatoria?',
    options: [
      { id: 'a', text: 'Artículo 1º' },
      { id: 'b', text: 'Artículo 3º' },
      { id: 'c', text: 'Artículo 27º' },
      { id: 'd', text: 'Artículo 123º' }
    ],
    correctOptionId: 'b',
    explanation: 'El Artículo 3º de la Constitución de 1917 establece la educación laica, gratuita y obligatoria.',
    tags: ['constitucion', 'oficial'],
  },
  {
    id: 'oficial-q98',
    subjectId: 'historia',
    lessonId: 'hist-l8',
    difficulty: 'intermedio',
    prompt: '¿Qué movimiento estudiantil fue reprimido violentamente en 1968 en la Plaza de las Tres Culturas?',
    options: [
      { id: 'a', text: 'La Revolución Mexicana.' },
      { id: 'b', text: 'El movimiento estudiantil de 1968.' },
      { id: 'c', text: 'La Guerra Cristera.' },
      { id: 'd', text: 'El levantamiento zapatista.' }
    ],
    correctOptionId: 'b',
    explanation: 'El movimiento estudiantil de 1968 fue reprimido el 2 de octubre en Tlatelolco, en la Plaza de las Tres Culturas.',
    tags: ['mexico contemporaneo', 'oficial'],
  },
  {
    id: 'oficial-q99',
    subjectId: 'historia',
    lessonId: 'hist-l8',
    difficulty: 'intermedio',
    prompt: '¿Qué tratado de libre comercio entró en vigor en 1994 entre México, Estados Unidos y Canadá?',
    options: [
      { id: 'a', text: 'T-MEC' },
      { id: 'b', text: 'TLCAN' },
      { id: 'c', text: 'Unión Europea' },
      { id: 'd', text: 'MERCOSUR' }
    ],
    correctOptionId: 'b',
    explanation: 'El TLCAN entró en vigor el 1 de enero de 1994. Fue reemplazado por el T-MEC en 2020.',
    tags: ['mexico contemporaneo', 'oficial'],
  },
  {
    id: 'oficial-q100',
    subjectId: 'historia',
    lessonId: 'hist-l9',
    difficulty: 'intermedio',
    prompt: '¿Qué símbolo representó la división de Europa durante la Guerra Fría?',
    options: [
      { id: 'a', text: 'El Muro de Berlín.' },
      { id: 'b', text: 'La Torre Eiffel.' },
      { id: 'c', text: 'El Coliseo Romano.' },
      { id: 'd', text: 'El Big Ben.' }
    ],
    correctOptionId: 'a',
    explanation: 'El Muro de Berlín (1961-1989) dividió la ciudad y simbolizó la división entre el bloque occidental y el oriental.',
    tags: ['guerra fria', 'oficial'],
  },
  {
    id: 'oficial-q101',
    subjectId: 'historia',
    lessonId: 'hist-l9',
    difficulty: 'intermedio',
    prompt: '¿Qué líder soviético implementó la Perestroika y la Glasnost?',
    options: [
      { id: 'a', text: 'Stalin.' },
      { id: 'b', text: 'Jruschov.' },
      { id: 'c', text: 'Gorbachov.' },
      { id: 'd', text: 'Brezhnev.' }
    ],
    correctOptionId: 'c',
    explanation: 'Mijaíl Gorbachov implementó la Perestroika (reestructuración económica) y la Glasnost (transparencia) en los años 80.',
    tags: ['guerra fria', 'oficial'],
  },
  {
    id: 'oficial-q102',
    subjectId: 'historia',
    lessonId: 'hist-l6',
    difficulty: 'intermedio',
    prompt: '¿Qué conflicto enfrentó a los Aliados con las Potencias del Eje?',
    options: [
      { id: 'a', text: 'La Primera Guerra Mundial.' },
      { id: 'b', text: 'La Segunda Guerra Mundial.' },
      { id: 'c', text: 'La Guerra Fría.' },
      { id: 'd', text: 'La Revolución Rusa.' }
    ],
    correctOptionId: 'b',
    explanation: 'La Segunda Guerra Mundial (1939-1945) enfrentó a los Aliados contra las Potencias del Eje (Alemania, Italia, Japón).',
    tags: ['guerras mundiales', 'oficial'],
  },
  {
    id: 'oficial-q103',
    subjectId: 'historia',
    lessonId: 'hist-l6',
    difficulty: 'intermedio',
    prompt: '¿Qué organización fue creada tras la Segunda Guerra Mundial para mantener la paz?',
    options: [
      { id: 'a', text: 'La Sociedad de Naciones.' },
      { id: 'b', text: 'La ONU.' },
      { id: 'c', text: 'La UNESCO.' },
      { id: 'd', text: 'La OTAN.' }
    ],
    correctOptionId: 'b',
    explanation: 'La ONU (Organización de las Naciones Unidas) se fundó en 1945 para mantener la paz y la seguridad internacional.',
    tags: ['guerras mundiales', 'oficial'],
  },
  {
    id: 'oficial-q104',
    subjectId: 'historia',
    lessonId: 'hist-l7',
    difficulty: 'intermedio',
    prompt: '¿Qué evento aceleró la globalización en la segunda mitad del siglo XX?',
    options: [
      { id: 'a', text: 'La caída del Muro de Berlín (1989).' },
      { id: 'b', text: 'La Revolución Industrial.' },
      { id: 'c', text: 'La Primera Guerra Mundial.' },
      { id: 'd', text: 'El descubrimiento de América.' }
    ],
    correctOptionId: 'a',
    explanation: 'La caída del Muro de Berlín y el fin de la Guerra Fría aceleraron la globalización.',
    tags: ['globalizacion', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // GEOGRAFÍA (Q105 à Q116) - 12 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q105',
    subjectId: 'geografia',
    lessonId: 'geo-l1',
    difficulty: 'intermedio',
    prompt: '¿Qué línea imaginaria divide a la Tierra en los hemisferios Norte y Sur?',
    options: [
      { id: 'a', text: 'Meridiano de Greenwich.' },
      { id: 'b', text: 'Ecuador.' },
      { id: 'c', text: 'Trópico de Cáncer.' },
      { id: 'd', text: 'Eje terrestre.' }
    ],
    correctOptionId: 'b',
    explanation: 'El Ecuador (latitud 0°) divide la Tierra en hemisferio norte y sur.',
    tags: ['coordenadas', 'oficial'],
  },
  {
    id: 'oficial-q106',
    subjectId: 'geografia',
    lessonId: 'geo-l5',
    difficulty: 'intermedio',
    prompt: 'Determina las coordenadas geográficas para el punto II.\n\n[IMAGEN: Mapa con cuadrícula de coordenadas geográficas mostrando varios puntos]',
    image: {
      url: '/images/examen-oficial/q106-coordenadas.png',
      alt: 'Mapa con coordenadas geográficas',
      description: 'Mapa con cuadrícula de latitud y longitud mostrando varios puntos marcados.'
    },
    options: [
      { id: 'a', text: '30°N, 10°W' },
      { id: 'b', text: '30°S, 10°E' },
      { id: 'c', text: '10°N, 30°W' },
      { id: 'd', text: '10°S, 30°E' }
    ],
    correctOptionId: 'd',
    explanation: 'Según la clave oficial, las coordenadas del punto II son 10°S, 30°E.',
    tags: ['coordenadas', 'oficial'],
  },
  {
    id: 'oficial-q107',
    subjectId: 'geografia',
    lessonId: 'geo-l2',
    difficulty: 'intermedio',
    prompt: 'Los husos horarios son una prueba y una consecuencia de la',
    options: [
      { id: 'a', text: 'traslación terrestre.' },
      { id: 'b', text: 'rotación del Sol.' },
      { id: 'c', text: 'rotación terrestre.' },
      { id: 'd', text: 'inclinación del eje.' }
    ],
    correctOptionId: 'c',
    explanation: 'Los husos horarios existen debido a la rotación de la Tierra sobre su eje.',
    tags: ['husos horarios', 'oficial'],
  },
  {
    id: 'oficial-q108',
    subjectId: 'geografia',
    lessonId: 'geo-l2',
    difficulty: 'intermedio',
    prompt: 'Los movimientos en el manto superior terrestre influyen en',
    options: [
      { id: 'a', text: 'la formación del petróleo.' },
      { id: 'b', text: 'la salinidad de los mares.' },
      { id: 'c', text: 'la erosión de las montañas.' },
      { id: 'd', text: 'el desplazamiento de las placas.' }
    ],
    correctOptionId: 'd',
    explanation: 'Los movimientos del manto (convección) son el motor que impulsa el desplazamiento de las placas tectónicas.',
    tags: ['tectonica', 'oficial'],
  },
  {
    id: 'oficial-q109',
    subjectId: 'geografia',
    lessonId: 'geo-l1',
    difficulty: 'intermedio',
    prompt: 'Capa de la atmósfera que se encuentra desde los 10–15 km y llega hasta los 45–50 km de altura y se localiza la capa de ozono.',
    options: [
      { id: 'a', text: 'Ionosfera.' },
      { id: 'b', text: 'Exosfera.' },
      { id: 'c', text: 'Estratosfera.' },
      { id: 'd', text: 'Mesosfera.' }
    ],
    correctOptionId: 'c',
    explanation: 'La estratosfera contiene la capa de ozono, que se encuentra entre los 10 y 50 km de altura.',
    tags: ['atmosfera', 'oficial'],
  },
  {
    id: 'oficial-q110',
    subjectId: 'geografia',
    lessonId: 'geo-l2',
    difficulty: 'intermedio',
    prompt: 'Factores que ponen en riesgo a la población por los efectos de un sismo:\n\nI. Sustrato geológico.\nII. Altitud.\nIII. Infraestructura.\nIV. Inundaciones.\nV. Deslizamientos de tierra.',
    options: [
      { id: 'a', text: 'II, IV y V' },
      { id: 'b', text: 'I, II y III' },
      { id: 'c', text: 'I, III y V' },
      { id: 'd', text: 'II, III y IV' }
    ],
    correctOptionId: 'c',
    explanation: 'El sustrato geológico, la infraestructura y los deslizamientos de tierra son factores de riesgo durante un sismo.',
    tags: ['sismos', 'oficial'],
  },
  {
    id: 'oficial-q111',
    subjectId: 'geografia',
    lessonId: 'geo-l3',
    difficulty: 'intermedio',
    prompt: 'Zona con mayor extracción petrolera en México.',
    options: [
      { id: 'a', text: 'Mar Caribe.' },
      { id: 'b', text: 'Costas del Océano Pacífico.' },
      { id: 'c', text: 'Costa del Golfo de México.' },
      { id: 'd', text: 'Mar de Cortés.' }
    ],
    correctOptionId: 'c',
    explanation: 'La Costa del Golfo de México concentra la mayor extracción petrolera del país.',
    tags: ['economia', 'oficial'],
  },
  {
    id: 'oficial-q112',
    subjectId: 'geografia',
    lessonId: 'geo-l3',
    difficulty: 'intermedio',
    prompt: 'Puertos que permiten el intercambio comercial y económico más importante en México.',
    options: [
      { id: 'a', text: 'Manzanillo y Veracruz.' },
      { id: 'b', text: 'Veracruz y Progreso.' },
      { id: 'c', text: 'Acapulco y Salina Cruz.' },
      { id: 'd', text: 'Lázaro Cárdenas y Tampico.' }
    ],
    correctOptionId: 'a',
    explanation: 'Manzanillo (Pacífico) y Veracruz (Golfo) son los puertos más importantes para el comercio exterior de México.',
    tags: ['economia', 'oficial'],
  },
  {
    id: 'oficial-q113',
    subjectId: 'geografia',
    lessonId: 'geo-l3',
    difficulty: 'intermedio',
    prompt: 'Ciudades costeras en México que reciben la mayor cantidad de turistas extranjeros.',
    options: [
      { id: 'a', text: 'Puerto Vallarta e Ixtapa.' },
      { id: 'b', text: 'Cancún y Los Cabos.' },
      { id: 'c', text: 'Puerto Vallarta y Huatulco.' },
      { id: 'd', text: 'Cancún y Cozumel.' }
    ],
    correctOptionId: 'b',
    explanation: 'Cancún y Los Cabos son los destinos turísticos que reciben la mayor cantidad de turistas extranjeros en México.',
    tags: ['turismo', 'oficial'],
  },
  {
    id: 'oficial-q114',
    subjectId: 'geografia',
    lessonId: 'geo-l7',
    difficulty: 'intermedio',
    prompt: 'En siglo XXI, la globalización cultural se ha logrado por el uso masivo del',
    options: [
      { id: 'a', text: 'internet.' },
      { id: 'b', text: 'teléfono.' },
      { id: 'c', text: 'radio.' },
      { id: 'd', text: 'periódico.' }
    ],
    correctOptionId: 'a',
    explanation: 'Internet es el medio que ha permitido la globalización cultural masiva en el siglo XXI.',
    tags: ['globalizacion', 'oficial'],
  },
  {
    id: 'oficial-q115',
    subjectId: 'geografia',
    lessonId: 'geo-l6',
    difficulty: 'intermedio',
    prompt: 'La zona arqueológica de Palenque se encuentra en el estado de',
    options: [
      { id: 'a', text: 'Chiapas.' },
      { id: 'b', text: 'Veracruz.' },
      { id: 'c', text: 'Oaxaca.' },
      { id: 'd', text: 'Guerrero.' }
    ],
    correctOptionId: 'a',
    explanation: 'Palenque es una zona arqueológica maya ubicada en el estado de Chiapas.',
    tags: ['patrimonio', 'oficial'],
  },
  {
    id: 'oficial-q116',
    subjectId: 'geografia',
    lessonId: 'geo-l3',
    difficulty: 'intermedio',
    prompt: 'Área con una amplitud de 200 millas náuticas sobre la cual un Estado tiene derechos especiales para su exploración, explotación y utilización de recursos.',
    options: [
      { id: 'a', text: 'Plataforma continental.' },
      { id: 'b', text: 'Mar territorial.' },
      { id: 'c', text: 'Aguas internacionales.' },
      { id: 'd', text: 'Zona económica exclusiva.' }
    ],
    correctOptionId: 'd',
    explanation: 'La Zona Económica Exclusiva (ZEE) se extiende hasta 200 millas náuticas y otorga derechos de exploración y explotación de recursos.',
    tags: ['geografia politica', 'oficial'],
  },

  // ═══════════════════════════════════════════════════════════════
  // FORMACIÓN CÍVICA (Q117 à Q128) - 12 questions
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'oficial-q117',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l3',
    difficulty: 'intermedio',
    prompt: 'Selecciona el caso donde compete sólo al interesado tomar decisiones.',
    options: [
      { id: 'a', text: 'Clemente, médico gastroenterólogo con gran experiencia, ha encontrado un método para la cura de la gastritis y necesita realizar pruebas que le permitan perfeccionarlo.' },
      { id: 'b', text: 'Después de varios años, Carmen ha logrado juntar una buena cantidad de dinero y por fin se le presenta la oportunidad de donar todo su capital al orfanatorio donde se educó.' },
      { id: 'c', text: 'Patricio, destacado estudiante de secundaria, ha sido seleccionado para realizar una estancia de estudios por un año en uno de los estados de Norteamérica.' },
      { id: 'd', text: 'Eulalio, entrenador de fútbol, ha recibido una invitación para participar con su equipo en un torneo amistoso que tendrá lugar en las ciudades más importantes del país.' }
    ],
    correctOptionId: 'b',
    explanation: 'Donar el dinero es una decisión personal que solo compete a Carmen.',
    tags: ['autonomia', 'oficial'],
  },
  {
    id: 'oficial-q118',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l3',
    difficulty: 'intermedio',
    prompt: 'Elige el enunciado donde se expresan valores estéticos.',
    options: [
      { id: 'a', text: 'Estoy convencido de que la ley es el único medio por el cual llegaremos a construir un mundo más armónico.' },
      { id: 'b', text: 'Prefiero los espacios pequeños, pues evito gastos innecesarios en luz, agua, gas y productos de limpieza.' },
      { id: 'c', text: 'Me encanta el orden, la armonía y el equilibrio con que está construido este edificio de principios de siglo.' },
      { id: 'd', text: 'Considero reprobable la corrupción e ilegalidad, dañan terriblemente el desarrollo de nuestro país.' }
    ],
    correctOptionId: 'c',
    explanation: 'Los valores estéticos se relacionan con la belleza, la armonía y el arte.',
    tags: ['valores', 'oficial'],
  },
  {
    id: 'oficial-q119',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l3',
    difficulty: 'intermedio',
    prompt: '¿En qué caso se ejemplifica la importancia de la relación del ser humano con su entorno para la conformación de su identidad?',
    options: [
      { id: 'a', text: 'Balbina está callada y distante, pues recientemente ha sentido que nadie la comprende.' },
      { id: 'b', text: 'Eloy prefiere cenar tacos en la calle, pues el trabajo en la oficina no le deja tiempo para nada en el día.' },
      { id: 'c', text: 'Yolanda es una persona tolerante y reflexiva, pues en su familia siempre ha prevalecido el diálogo y la empatía.' },
      { id: 'd', text: 'José se reúne a jugar dominó con sus amigos, pues quiere fomentar su agilidad mental.' }
    ],
    correctOptionId: 'c',
    explanation: 'La identidad de Yolanda se ha formado en relación con su entorno familiar.',
    tags: ['identidad', 'oficial'],
  },
  {
    id: 'oficial-q120',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l5',
    difficulty: 'intermedio',
    prompt: 'Relaciona los derechos y obligaciones de los adolescentes con el ejemplo que les corresponde.\n\nDerechos y obligaciones:\nI. Derecho.\nII. Obligación.\n\nEjemplos:\na. Respeto de los padres a los hijos.\nb. Responsabilidad en los estudios.\nc. Cumplimiento de las normas sociales.\nd. Contar con servicios de salud gratuitos.',
    options: [
      { id: 'a', text: 'I: a, d – II: b, c' },
      { id: 'b', text: 'I: a, c – II: b, d' },
      { id: 'c', text: 'I: b, c – II: a, d' },
      { id: 'd', text: 'I: c, d – II: b, a' }
    ],
    correctOptionId: 'a',
    explanation: 'Son derechos: el respeto de los padres (a) y los servicios de salud (d). Son obligaciones: la responsabilidad en los estudios (b) y el cumplimiento de las normas (c).',
    tags: ['derechos', 'oficial'],
  },
  {
    id: 'oficial-q121',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l5',
    difficulty: 'intermedio',
    prompt: 'El dueño de un establecimiento paga a sus empleados adolescentes un sueldo menor al salario mínimo argumentando que no tienen necesidades importantes que satisfacer. Esta situación describe un tipo de',
    options: [
      { id: 'a', text: 'favoritismo económico empresarial.' },
      { id: 'b', text: 'violencia económica a los adolescentes.' },
      { id: 'c', text: 'violencia psicológica a los adolescentes.' },
      { id: 'd', text: 'economía propia de la adolescencia.' }
    ],
    correctOptionId: 'b',
    explanation: 'Pagar un salario menor injustificado es una forma de violencia económica.',
    tags: ['violencia', 'oficial'],
  },
  {
    id: 'oficial-q122',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l5',
    difficulty: 'intermedio',
    prompt: 'Ernesto y sus amigos no quieren juntarse en el recreo con Sebastián y sus compañeros porque dicen que son morenos, judíos y pobres. La actitud anterior es un ejemplo de discriminación',
    options: [
      { id: 'a', text: 'racial, religiosa y económica.' },
      { id: 'b', text: 'sexual, religiosa y económica.' },
      { id: 'c', text: 'religiosa, racial y educativa.' },
      { id: 'd', text: 'educativa, religiosa y económica.' }
    ],
    correctOptionId: 'a',
    explanation: 'La discriminación es racial (morenos), religiosa (judíos) y económica (pobres).',
    tags: ['discriminacion', 'oficial'],
  },
  {
    id: 'oficial-q123',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l2',
    difficulty: 'intermedio',
    prompt: 'El poder ________, de acuerdo con la Constitución, interpreta y aplica las normas para resolver conflictos.',
    options: [
      { id: 'a', text: 'Legislativo.' },
      { id: 'b', text: 'Ejecutivo.' },
      { id: 'c', text: 'Absoluto.' },
      { id: 'd', text: 'Judicial.' }
    ],
    correctOptionId: 'd',
    explanation: 'El Poder Judicial interpreta y aplica las leyes para resolver conflictos.',
    tags: ['poderes', 'oficial'],
  },
  {
    id: 'oficial-q124',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l2',
    difficulty: 'intermedio',
    prompt: 'Entidad de interés público a la que se puede afiliar cualquier ciudadano que comparta las mismas ideas y pueda proponer candidatos a los cargos públicos con el fin de participar en la democracia del país.',
    options: [
      { id: 'a', text: 'Partido Político.' },
      { id: 'b', text: 'Institución de Asistencia Privada.' },
      { id: 'c', text: 'Asociación Civil.' },
      { id: 'd', text: 'Instituto Nacional Electoral.' }
    ],
    correctOptionId: 'a',
    explanation: 'Los partidos políticos son entidades de interés público que agrupan ciudadanos con ideas afines.',
    tags: ['democracia', 'oficial'],
  },
  {
    id: 'oficial-q125',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l2',
    difficulty: 'intermedio',
    prompt: 'En una elección democrática el voto debe ser',
    options: [
      { id: 'a', text: 'libre, total y secreto.' },
      { id: 'b', text: 'abierto, directo y secreto.' },
      { id: 'c', text: 'libre, secreto y directo.' },
      { id: 'd', text: 'libre, secreto e indirecto.' }
    ],
    correctOptionId: 'c',
    explanation: 'El voto en una democracia debe ser libre (sin coacción), secreto (nadie sabe por quién votas) y directo.',
    tags: ['democracia', 'oficial'],
  },
  {
    id: 'oficial-q126',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l4',
    difficulty: 'intermedio',
    prompt: 'Un medio de comunicación cumple con una función social cuando',
    options: [
      { id: 'a', text: 'organiza la ayuda para los damnificados por desastres naturales.' },
      { id: 'b', text: 'está involucrado en el servicio al sistema económico y la publicidad.' },
      { id: 'c', text: 'forma opiniones basadas en los comentarios de terceros.' },
      { id: 'd', text: 'convence al receptor sobre un tema específico mediante la persuasión.' }
    ],
    correctOptionId: 'a',
    explanation: 'Un medio cumple función social cuando contribuye al bienestar común.',
    tags: ['medios', 'oficial'],
  },
  {
    id: 'oficial-q127',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l4',
    difficulty: 'intermedio',
    prompt: 'Cuidar las áreas verdes en tu comunidad, levantar las heces de los perros, separar la basura y realizar actividades al aire libre, son acciones relacionadas con',
    options: [
      { id: 'a', text: 'lograr una mejor calidad de vida.' },
      { id: 'b', text: 'desarrollar conciencia moral.' },
      { id: 'c', text: 'pertenecer a grupos de cuidado del ambiente.' },
      { id: 'd', text: 'responder a la influencia social.' }
    ],
    correctOptionId: 'a',
    explanation: 'Estas acciones mejoran el entorno y la convivencia, contribuyendo a una mejor calidad de vida.',
    tags: ['participacion', 'oficial'],
  },
  {
    id: 'oficial-q128',
    subjectId: 'formacion-civica',
    lessonId: 'civ-l4',
    difficulty: 'intermedio',
    prompt: 'Cuando Juan y Ana buscan hablar con José para solucionar el conflicto están usando el recurso llamado',
    options: [
      { id: 'a', text: 'mediación.' },
      { id: 'b', text: 'arbitraje.' },
      { id: 'c', text: 'negociación.' },
      { id: 'd', text: 'legalidad.' }
    ],
    correctOptionId: 'c',
    explanation: 'La negociación es el diálogo directo entre las partes para llegar a un acuerdo, sin intervención de terceros.',
    tags: ['conflictos', 'oficial'],
  },
];