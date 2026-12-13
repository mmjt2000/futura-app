import type { Question } from '../types';

export const EXAMEN_OFICIAL_2026: Question[] = [
  // --- ESPAÑOL (Q1 à Q12) ---
  {
    id: 'oficial-q1', subjectId: 'espanol', lessonId: 'esp-l8', difficulty: 'intermedio',
    prompt: 'La ficha bibliográfica es un instrumento de investigación que',
    options: [
      { id: 'a', text: 'organiza la información con una base temporal o alfabética.' },
      { id: 'b', text: 'da cuenta de estudios de campo, de laboratorio y estadísticas.' },
      { id: 'c', text: 'permite almacenar datos de las publicaciones, por temas, títulos o autores.' },
      { id: 'd', text: 'registra exclusivamente noticias de documentos de reciente creación.' }
    ],
    correctOptionId: 'c', explanation: 'La ficha bibliográfica registra los datos de una publicación (autor, título, editorial, año) para organizarlos por temas, títulos o autores.',
    tags: ['fichas bibliograficas', 'oficial'],
  },
  {
    id: 'oficial-q2', subjectId: 'espanol', lessonId: 'esp-l1', difficulty: 'intermedio',
    prompt: 'Selecciona el tema del siguiente texto: "Manuel Gutiérrez Nájera se inició, desde muy joven, como escritor. A los diecisiete años apareció su primera publicación, y durante las dos décadas siguientes, colaboró en cerca de treinta y seis diarios y revistas literarias de la época, en ocasiones hasta con cinco entregas al día. Para tan ardua tarea utilizó alrededor de veintiséis seudónimos..."',
    options: [
      { id: 'a', text: 'Manuel Gutiérrez Nájera tuvo una carrera productiva desde joven.' },
      { id: 'b', text: 'Manuel Gutiérrez Nájera usó diferentes seudónimos para firmar su obra.' },
      { id: 'c', text: 'Manuel Gutiérrez Nájera escribía mucho para numerosas publicaciones.' },
      { id: 'd', text: 'Manuel Gutiérrez Nájera tenía, a los 17 años, más de 25 seudónimos.' }
    ],
    correctOptionId: 'a', explanation: 'El tema central es la carrera productiva de Gutiérrez Nájera desde su juventud. Las demás opciones son detalles secundarios (seudónimos, cantidad de publicaciones).',
    tags: ['idea principal', 'oficial'],
  },
  {
    id: 'oficial-q3', subjectId: 'espanol', lessonId: 'esp-l6', difficulty: 'intermedio',
    prompt: '¿Mediante qué recurso se desarrollan las ideas en el siguiente párrafo? "Para facilitar su estudio, los especialistas dividen la prehistoria en tres grandes etapas: el Paleolítico, el Mesolítico y el Neolítico. El periodo Paleolítico abarca desde la aparición de los primeros homínidos... El Mesolítico es una etapa de tránsito... Finalmente, la práctica de la agricultura y la ganadería es el hecho que determina el inicio del Neolítico."',
    options: [
      { id: 'a', text: 'Repeticiones.' },
      { id: 'b', text: 'Explicaciones.' },
      { id: 'c', text: 'Paráfrasis.' },
      { id: 'd', text: 'Ejemplos.' }
    ],
    correctOptionId: 'b', explanation: 'El texto utiliza explicaciones para desarrollar las ideas, definiendo y describiendo cada una de las etapas de la prehistoria.',
    tags: ['recursos', 'oficial'],
  },
  {
    id: 'oficial-q4', subjectId: 'espanol', lessonId: 'esp-l2', difficulty: 'intermedio',
    prompt: 'Elige las oraciones que usan nexos para introducir ideas. I. El Estridentismo en México inició en 1921; fue un grupo de intelectuales que reunió pintores, músicos, además de escritores destacados. II. ...surgieron en Francia; influyeron, por ejemplo, en el Modernismo... III. El Modernismo es considerado como el movimiento que inaugura las literaturas de vanguardia. IV. Los Contemporáneos se conocían como "El grupo sin grupo"... V. Estudiar los movimientos de vanguardia nos lleva a entender la mentalidad del hombre del siglo XX.',
    options: [
      { id: 'a', text: 'I y IV' },
      { id: 'b', text: 'II y III' },
      { id: 'c', text: 'I y II' },
      { id: 'd', text: 'II y V' }
    ],
    correctOptionId: 'c', explanation: 'Las oraciones I y II usan nexos para introducir ideas ("además" en I, "por ejemplo" en II).',
    tags: ['nexos', 'oficial'],
  },
  {
    id: 'oficial-q5', subjectId: 'espanol', lessonId: 'esp-l2', difficulty: 'intermedio',
    prompt: 'Las palabras subrayadas en el siguiente fragmento tienen como propósito: "Durante mucho tiempo el ser humano ha tenido sed de saber qué son los sueños. Mi teoría, en primer lugar, considera que son una realidad alterna...; también pueden ser considerados una forma en la que nuestros cerebros logran vivir otras realidades; finalmente, como muchos artistas han demostrado, son fruto de mentes creativas..."',
    options: [
      { id: 'a', text: 'indicar el modo en que surgen las ideas.' },
      { id: 'b', text: 'establecer los lugares de los eventos.' },
      { id: 'c', text: 'dar un orden a las ideas.' },
      { id: 'd', text: 'señalar el tiempo en el párrafo.' }
    ],
    correctOptionId: 'c', explanation: 'Los nexos "en primer lugar", "también" y "finalmente" se usan para dar un orden a las ideas en el texto.',
    tags: ['nexos', 'oficial'],
  },
  {
    id: 'oficial-q6', subjectId: 'espanol', lessonId: 'esp-l2', difficulty: 'intermedio',
    prompt: 'Determina cuál es el signo de puntuación que debe sustituir a la línea en el siguiente párrafo: "Hace poco más de una semana entrevisté a Emmanuel Carballo. No sé si fue la última entrevista que dio, realmente quisiera que no lo fuera. Me gustaría poder hacer lo que acordamos al despedirnos ______ volver a verlo en unos días, llevarle el libro que me prestó tras prometerle que era devuelve-libros, y continuar con esa conversación que ya quedó por siempre trunca."',
    options: [
      { id: 'a', text: 'comillas' },
      { id: 'b', text: 'punto y seguido' },
      { id: 'c', text: 'dos puntos' },
      { id: 'd', text: 'coma' }
    ],
    correctOptionId: 'c', explanation: 'Los dos puntos se usan para introducir una enumeración o explicación de lo que se acaba de mencionar. Aquí introducen las acciones acordadas.',
    tags: ['puntuacion', 'oficial'],
  },
  {
    id: 'oficial-q7', subjectId: 'espanol', lessonId: 'esp-l1', difficulty: 'intermedio',
    prompt: 'Identifica la oración principal en el siguiente texto: "ABUELO, ¿QUÉ SON LAS FLORES? –Las flores son los ojos de las plantas, como tus ojos son las flores en el jardín de tu rostro. Por esas flores, ojos de colores con aromas, las plantas miran, atraen, alegran y curan el alma de los hombres."',
    options: [
      { id: 'a', text: 'Por esas flores, ojos con aromas.' },
      { id: 'b', text: 'Las flores son los ojos de las plantas.' },
      { id: 'c', text: 'Abuelo, ¿qué son las flores?' },
      { id: 'd', text: 'Curan el alma de los hombres.' }
    ],
    correctOptionId: 'b', explanation: 'La oración principal es la que responde directamente a la pregunta: "Las flores son los ojos de las plantas". Las demás son explicaciones o detalles.',
    tags: ['oracion principal', 'oficial'],
  },
  {
    id: 'oficial-q8', subjectId: 'espanol', lessonId: 'esp-l2', difficulty: 'intermedio',
    prompt: '¿Cuál de las siguientes oraciones está en tiempo presente de indicativo histórico?',
    options: [
      { id: 'a', text: 'Mi mamá cocina un rico pastel.' },
      { id: 'b', text: 'Cristóbal Colón descubre América en 1492.' },
      { id: 'c', text: 'Mañana regresa mi abuela de Celaya.' },
      { id: 'd', text: 'Me lavo los dientes todas las mañanas.' }
    ],
    correctOptionId: 'b', explanation: 'El presente histórico se usa para narrar eventos pasados como si estuvieran ocurriendo ahora. "Cristóbal Colón descubre América en 1492" es un ejemplo clásico.',
    tags: ['tiempos verbales', 'oficial'],
  },
  {
    id: 'oficial-q9', subjectId: 'espanol', lessonId: 'esp-l2', difficulty: 'intermedio',
    prompt: 'Lee el siguiente párrafo e indica a qué categoría pertenecen los elementos subrayados: "Jorge era un hombre, un grave guerrero, hermoso a su manera, digno de la admiración con que le miraba Miguel. Alto y membrudo, llevaba con marcial desembarazo [...] el arnés entero de batalla [...] El rostro de Jorge respiraba ardor y lealtad: pálido, de garzos ojos, una puntiaguda barba castaña lo hacía más varonil."',
    options: [
      { id: 'a', text: 'Sustantivos.' },
      { id: 'b', text: 'Gerundios.' },
      { id: 'c', text: 'Participios.' },
      { id: 'd', text: 'Adjetivos.' }
    ],
    correctOptionId: 'd', explanation: 'Las palabras subrayadas (grave, hermoso, digno, alto, membrudo, marcial, pálido, garzos, puntiaguda, castaña, varonil) son adjetivos que describen al personaje.',
    tags: ['categorias gramaticales', 'oficial'],
  },
  {
    id: 'oficial-q10', subjectId: 'espanol', lessonId: 'esp-l2', difficulty: 'intermedio',
    prompt: '¿En qué tiempo están conjugados los verbos subrayados en el siguiente texto? "Aureliano, el primer ser humano que nació en Macondo [...] Mientras le cortaban el ombligo movía la cabeza de un lado a otro reconociendo las cosas del cuarto, y examinaba el rostro de la gente con una curiosidad sin asombro."',
    options: [
      { id: 'a', text: 'Antepretérito.' },
      { id: 'b', text: 'Copretérito.' },
      { id: 'c', text: 'Pretérito.' },
      { id: 'd', text: 'Antepospretérito.' }
    ],
    correctOptionId: 'b', explanation: 'El copretérito (imperfecto) se usa para describir acciones pasadas que ocurrían de forma continua o habitual. "Movía", "examinaba" son copretéritos.',
    tags: ['tiempos verbales', 'oficial'],
  },
  {
    id: 'oficial-q11', subjectId: 'espanol', lessonId: 'esp-l7', difficulty: 'intermedio',
    prompt: 'En la frase subrayada del texto sobre "Spare Parts": "Este filme es importante para la cultura latina porque se hacen pocas películas tan reales y fuertes como ésta", se advierte que la intención de quien habla es',
    options: [
      { id: 'a', text: 'describir un acontecimiento.' },
      { id: 'b', text: 'narrar un evento.' },
      { id: 'c', text: 'justificar una acción.' },
      { id: 'd', text: 'dar una opinión.' }
    ],
    correctOptionId: 'd', explanation: 'La frase expresa una valoración personal ("es importante", "pocas películas tan reales y fuertes"), lo que indica una opinión.',
    tags: ['hechos vs opiniones', 'oficial'],
  },
  {
    id: 'oficial-q12', subjectId: 'espanol', lessonId: 'esp-l7', difficulty: 'intermedio',
    prompt: 'Identifica el anuncio publicitario en el que se exageran las cualidades del producto.',
    options: [
      { id: 'a', text: 'Crema "Vida nueva", agradable e intensa compañía para tu piel.' },
      { id: 'b', text: '¿Cansado de pensar? Adquiere nuestro programa de habilidades, un botón que hará tareas por ti.' },
      { id: 'c', text: 'Si piensas seguir viviendo... no olvides tener a tu lado "Esperanza", la pastilla que realmente renovará tus ganas de vivir.' },
      { id: 'd', text: 'La alimentación mediante productos "Paraíso terrenal" favorecerá llevar una vida llena de salud.' }
    ],
    correctOptionId: 'c', explanation: 'El anuncio C exagera las cualidades del producto de forma extrema ("renovará tus ganas de vivir"), lo que es un ejemplo claro de exageración publicitaria.',
    tags: ['publicidad', 'oficial'],
  },

  // --- HABILIDAD VERBAL (Q13 à Q28) ---
  {
    id: 'oficial-q13', subjectId: 'habilidad-verbal', lessonId: 'habver-l6', difficulty: 'intermedio',
    prompt: 'Según el texto "El contador de cuentos", la historia relata que:',
    options: [
      { id: 'a', text: 'el contador de cuentos dice a los niños que saca del pozo los cuentos que cuenta y él prefiere contárselos a la preguntona.' },
      { id: 'b', text: 'un hombre que se sienta en el brocal del pozo le cuenta a una niña preguntona el secreto del pozo.' },
      { id: 'c', text: 'el contador de cuentos embelesa a los niños con sus historias, le confiesa a la preguntona que se los cuenta el pozo.' },
      { id: 'd', text: 'el cuentacuentos le habla a una persona que está fuera de la historia y le dice que saca los cuentos del pozo.' }
    ],
    correctOptionId: 'c', explanation: 'El texto narra cómo el contador de cuentos embelesa a los niños y le confiesa a la preguntona que saca los cuentos del pozo.',
    tags: ['comprension', 'oficial'],
  },
  {
    id: 'oficial-q14', subjectId: 'habilidad-verbal', lessonId: 'habver-l6', difficulty: 'intermedio',
    prompt: 'Completa el cuadro sinóptico sobre las características de los personajes del texto. I. (Niña) II. (Contador de cuentos) III. (Contador de cuentos) IV. (Auditorio). Opciones:',
    options: [
      { id: 'a', text: 'I. Frágil, II. Embustero, III. Imaginativo, IV. Atento' },
      { id: 'b', text: 'I. Atenta, II. Imaginativo, III. Frágil, IV. Embustero' },
      { id: 'c', text: 'I. Frágil, II. Atento, III. Embustero, IV. Imaginativo' },
      { id: 'd', text: 'I. Frágil, II. Imaginativo, III. Atento, IV. Embustero' }
    ],
    correctOptionId: 'a', explanation: 'La niña es frágil, el contador es embustero e imaginativo, y el auditorio es atento. La opción A es la correcta.',
    tags: ['comprension', 'oficial'],
  },
  {
    id: 'oficial-q15', subjectId: 'habilidad-verbal', lessonId: 'habver-l2', difficulty: 'intermedio',
    prompt: 'En la oración "La preguntona es una niñita frágil, como de cera: blanca y crédula", encontramos una relación',
    options: [
      { id: 'a', text: 'comparativa.' },
      { id: 'b', text: 'ejemplificativa.' },
      { id: 'c', text: 'analógica.' },
      { id: 'd', text: 'explicativa.' }
    ],
    correctOptionId: 'a', explanation: 'La palabra "como" introduce una comparación (símil) entre la niña y la cera.',
    tags: ['relaciones', 'oficial'],
  },
  {
    id: 'oficial-q16', subjectId: 'habilidad-verbal', lessonId: 'habver-l2', difficulty: 'intermedio',
    prompt: 'En el texto, el término "brocal" se refiere a',
    options: [
      { id: 'a', text: 'una hilera de piedras en el lago.' },
      { id: 'b', text: 'un muro que rodea al pozo.' },
      { id: 'c', text: 'una tinaja con agua del pozo.' },
      { id: 'd', text: 'la barda de adobe.' }
    ],
    correctOptionId: 'b', explanation: 'El brocal es la pared o muro que rodea la boca de un pozo.',
    tags: ['vocabulario', 'oficial'],
  },
  {
    id: 'oficial-q17', subjectId: 'habilidad-verbal', lessonId: 'habver-l6', difficulty: 'intermedio',
    prompt: 'Según EL SENTIDO GLOBAL DEL TEXTO sobre los agujeros negros, los avances en las investigaciones han sido',
    options: [
      { id: 'a', text: 'dudosos.' },
      { id: 'b', text: 'notables.' },
      { id: 'c', text: 'ficticios.' },
      { id: 'd', text: 'certeros.' }
    ],
    correctOptionId: 'b', explanation: 'El texto menciona que "el avance en el estudio de los agujeros negros ha sido gigante", lo que indica que los avances han sido notables.',
    tags: ['comprension', 'oficial'],
  },
  {
    id: 'oficial-q18', subjectId: 'habilidad-verbal', lessonId: 'habver-l6', difficulty: 'intermedio',
    prompt: '¿Cuál de los siguientes enunciados es una hipótesis?',
    options: [
      { id: 'a', text: 'La gravedad ejerce atracción sobre cualquier cuerpo celeste.' },
      { id: 'b', text: 'Nada viaja más rápido que la luz.' },
      { id: 'c', text: 'Los agujeros negros sin rotación son perfectamente esféricos.' },
      { id: 'd', text: 'Los hoyos negros posiblemente son túneles.' }
    ],
    correctOptionId: 'd', explanation: 'Una hipótesis es una suposición que se plantea como posibilidad. La opción D usa "posiblemente", lo que indica una hipótesis.',
    tags: ['hechos vs opiniones', 'oficial'],
  },
  {
    id: 'oficial-q19', subjectId: 'habilidad-verbal', lessonId: 'habver-l6', difficulty: 'intermedio',
    prompt: '¿Cuál es el tema del texto sobre los agujeros negros?',
    options: [
      { id: 'a', text: 'El Universo y los muchos misterios que aún guarda para el hombre.' },
      { id: 'b', text: 'Los científicos que han estudiado los hoyos negros.' },
      { id: 'c', text: 'Los hoyos negros y su posible conexión con otros universos.' },
      { id: 'd', text: 'La explicación del fenómeno de los agujeros negros.' }
    ],
    correctOptionId: 'd', explanation: 'El texto se centra en explicar qué son los agujeros negros, cómo se forman y cómo se estudian. El tema es la explicación del fenómeno.',
    tags: ['idea principal', 'oficial'],
  },
  {
    id: 'oficial-q20', subjectId: 'habilidad-verbal', lessonId: 'habver-l1', difficulty: 'intermedio',
    prompt: 'MÚSICO es a INSTRUMENTO como',
    options: [
      { id: 'a', text: 'poeta a poesía.' },
      { id: 'b', text: 'mecánico a herramienta.' },
      { id: 'c', text: 'político a ley.' },
      { id: 'd', text: 'carpintero a carpintería.' }
    ],
    correctOptionId: 'b', explanation: 'La relación es "profesional a herramienta principal". El músico usa un instrumento, el mecánico usa una herramienta.',
    tags: ['analogias', 'oficial'],
  },
  {
    id: 'oficial-q21', subjectId: 'habilidad-verbal', lessonId: 'habver-l1', difficulty: 'intermedio',
    prompt: 'TENIS es a CORRER como zapatilla es a',
    options: [
      { id: 'a', text: 'calzar.' },
      { id: 'b', text: 'trotar.' },
      { id: 'c', text: 'caminar.' },
      { id: 'd', text: 'ballet.' }
    ],
    correctOptionId: 'd', explanation: 'El tenis se usa para correr, la zapatilla se usa para el ballet (zapatilla de ballet). La relación es "calzado a actividad específica".',
    tags: ['analogias', 'oficial'],
  },
  {
    id: 'oficial-q22', subjectId: 'habilidad-verbal', lessonId: 'habver-l1', difficulty: 'intermedio',
    prompt: 'HIJO – DESCENDIENTE',
    options: [
      { id: 'a', text: 'abuelo – ascendiente' },
      { id: 'b', text: 'tío – madre' },
      { id: 'c', text: 'madrina – consanguínea' },
      { id: 'd', text: 'primo – familiar' }
    ],
    correctOptionId: 'a', explanation: 'La relación es de sinonimia. Hijo es sinónimo de descendiente, abuelo es sinónimo de ascendiente.',
    tags: ['analogias', 'oficial'],
  },
  {
    id: 'oficial-q23', subjectId: 'habilidad-verbal', lessonId: 'habver-l3', difficulty: 'intermedio',
    prompt: 'Los superhéroes se distinguen por su carácter BIZARRO. Selecciona el antónimo.',
    options: [
      { id: 'a', text: 'Alegre.' },
      { id: 'b', text: 'Cobarde.' },
      { id: 'c', text: 'Estable.' },
      { id: 'd', text: 'Tímido.' }
    ],
    correctOptionId: 'c', explanation: 'Bizarro significa extraño o extravagante. Su antónimo es estable (normal, predecible).',
    tags: ['antonimos', 'oficial'],
  },
  {
    id: 'oficial-q24', subjectId: 'habilidad-verbal', lessonId: 'habver-l3', difficulty: 'intermedio',
    prompt: 'PADECER. Selecciona el antónimo.',
    options: [
      { id: 'a', text: 'Aceptar.' },
      { id: 'b', text: 'Gozar.' },
      { id: 'c', text: 'Sufrir.' },
      { id: 'd', text: 'Rechazar.' }
    ],
    correctOptionId: 'b', explanation: 'Padecer significa sufrir. Su antónimo es gozar (disfrutar).',
    tags: ['antonimos', 'oficial'],
  },
  {
    id: 'oficial-q25', subjectId: 'habilidad-verbal', lessonId: 'habver-l3', difficulty: 'intermedio',
    prompt: 'Actividades CLANDESTINAS. Selecciona el antónimo.',
    options: [
      { id: 'a', text: 'Secretas.' },
      { id: 'b', text: 'Ilícitas.' },
      { id: 'c', text: 'Ocultas.' },
      { id: 'd', text: 'Públicas.' }
    ],
    correctOptionId: 'd', explanation: 'Clandestino significa secreto u oculto. Su antónimo es público.',
    tags: ['antonimos', 'oficial'],
  },
  {
    id: 'oficial-q26', subjectId: 'habilidad-verbal', lessonId: 'habver-l3', difficulty: 'intermedio',
    prompt: 'Sus palabras fueron ENTRAÑABLES. Selecciona el sinónimo.',
    options: [
      { id: 'a', text: 'Afectuosas.' },
      { id: 'b', text: 'Honestas.' },
      { id: 'c', text: 'Violentas.' },
      { id: 'd', text: 'Frías.' }
    ],
    correctOptionId: 'a', explanation: 'Entrañable significa afectuoso, cariñoso. Su sinónimo es afectuosas.',
    tags: ['sinonimos', 'oficial'],
  },
  {
    id: 'oficial-q27', subjectId: 'habilidad-verbal', lessonId: 'habver-l3', difficulty: 'intermedio',
    prompt: 'Las ocurrencias del Chapulín Colorado me causan HILARIDAD. Selecciona el sinónimo.',
    options: [
      { id: 'a', text: 'Entusiasmo.' },
      { id: 'b', text: 'Risa.' },
      { id: 'c', text: 'Flojera.' },
      { id: 'd', text: 'Aburrimiento.' }
    ],
    correctOptionId: 'b', explanation: 'Hilaridad significa risa. Su sinónimo es risa.',
    tags: ['sinonimos', 'oficial'],
  },
  {
    id: 'oficial-q28', subjectId: 'habilidad-verbal', lessonId: 'habver-l3', difficulty: 'intermedio',
    prompt: 'El médico actuó con CELERIDAD. Selecciona el sinónimo.',
    options: [
      { id: 'a', text: 'Rapidez.' },
      { id: 'b', text: 'Lentitud.' },
      { id: 'c', text: 'Dilación.' },
      { id: 'd', text: 'Sencillez.' }
    ],
    correctOptionId: 'a', explanation: 'Celeridad significa rapidez. Su sinónimo es rapidez.',
    tags: ['sinonimos', 'oficial'],
  },
];