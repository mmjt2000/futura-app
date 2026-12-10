import type { Question } from '../types';

export const ALL_QUESTIONS: Question[] = [
  // --- MATEMÁTICAS L1 ---
  {
    id: 'mate-l1-q1', subjectId: 'matematicas', lessonId: 'mate-l1', difficulty: 'basico',
    prompt: '¿Cuánto es 1/4 + 1/6?',
    options: [{ id: 'a', text: '2/10' }, { id: 'b', text: '5/12' }, { id: 'c', text: '2/12' }, { id: 'd', text: '5/10' }],
    correctOptionId: 'b', explanation: 'mcm(4,6)=12. 1/4=3/12 y 1/6=2/12. Suma: 3/12+2/12=5/12.',
    distractorsExplanation: { a: 'Sumar numeradores y denominadores directamente es incorrecto.', c: 'Solo se convirtió una fracción.', d: 'Se usó denominador 10 en lugar del mcm 12.' },
    tags: ['fracciones', 'mcm', 'suma'],
  },
  {
    id: 'mate-l1-q2', subjectId: 'matematicas', lessonId: 'mate-l1', difficulty: 'basico',
    prompt: '¿Cuál es el resultado de 3/5 − 1/4?',
    options: [{ id: 'a', text: '2/1' }, { id: 'b', text: '7/20' }, { id: 'c', text: '2/9' }, { id: 'd', text: '2/20' }],
    correctOptionId: 'b', explanation: 'mcm(5,4)=20. 3/5=12/20 y 1/4=5/20. Resta: 12/20−5/20=7/20.',
    distractorsExplanation: { a: 'Restar numeradores y denominadores directamente es incorrecto.', c: 'Se restaron también los denominadores.', d: 'Error aritmético: 12−5=7, no 2.' },
    tags: ['fracciones', 'mcm', 'resta'],
  },
  {
    id: 'mate-l1-q3', subjectId: 'matematicas', lessonId: 'mate-l1', difficulty: 'intermedio',
    prompt: 'Simplifica el resultado de 5/6 + 1/4.',
    options: [{ id: 'a', text: '6/10' }, { id: 'b', text: '13/12' }, { id: 'c', text: '13/24' }, { id: 'd', text: '6/24' }],
    correctOptionId: 'b', explanation: 'mcm(6,4)=12. 5/6=10/12 y 1/4=3/12. Suma: 13/12. Ya está simplificada.',
    distractorsExplanation: { a: 'Sumar directamente es incorrecto.', c: 'Se usó 24 en lugar del mcm 12.', d: 'Error de conversión.' },
    tags: ['fracciones', 'simplificar', 'suma'],
  },
  {
    id: 'mate-l1-q4', subjectId: 'matematicas', lessonId: 'mate-l1', difficulty: 'intermedio',
    prompt: '¿Cuál es el mcm de 8 y 12?',
    options: [{ id: 'a', text: '4' }, { id: 'b', text: '24' }, { id: 'c', text: '48' }, { id: 'd', text: '96' }],
    correctOptionId: 'b', explanation: '8=2³ y 12=2²·3. mcm = 2³·3 = 24.',
    distractorsExplanation: { a: '4 es el MCD, no el mcm.', c: '48 es múltiplo común pero no el mínimo.', d: '96 también es múltiplo pero no el mínimo.' },
    tags: ['mcm', 'descomposición'],
  },
  {
    id: 'mate-l1-q5', subjectId: 'matematicas', lessonId: 'mate-l1', difficulty: 'avanzado',
    prompt: 'Calcula 2/3 + 3/4 − 5/6 y da el resultado simplificado.',
    options: [{ id: 'a', text: '7/12' }, { id: 'b', text: '5/12' }, { id: 'c', text: '10/12' }, { id: 'd', text: '7/6' }],
    correctOptionId: 'a', explanation: 'mcm=12. 8/12 + 9/12 − 10/12 = 7/12.',
    distractorsExplanation: { b: 'Error aritmético: 8+9−10=7, no 5.', c: 'Se olvidó restar la tercera fracción.', d: 'Error de conversión.' },
    tags: ['fracciones', 'suma', 'resta', 'mcm'],
  },

    // --- MATEMÁTICAS L2 ---
  {
    id: 'mate-l2-q1', subjectId: 'matematicas', lessonId: 'mate-l2', difficulty: 'basico',
    prompt: 'Resuelve la ecuación: x + 7 = 12',
    options: [{ id: 'a', text: 'x = 5' }, { id: 'b', text: 'x = 19' }, { id: 'c', text: 'x = 7' }, { id: 'd', text: 'x = -5' }],
    correctOptionId: 'a', explanation: 'Para despejar x, restamos 7 a ambos lados: x = 12 - 7 = 5.',
    tags: ['ecuaciones', 'despeje'],
  },
  {
    id: 'mate-l2-q2', subjectId: 'matematicas', lessonId: 'mate-l2', difficulty: 'basico',
    prompt: 'Resuelve la ecuación: 2x = 18',
    options: [{ id: 'a', text: 'x = 9' }, { id: 'b', text: 'x = 36' }, { id: 'c', text: 'x = 20' }, { id: 'd', text: 'x = 16' }],
    correctOptionId: 'a', explanation: 'Como 2 está multiplicando, pasa dividiendo: x = 18 / 2 = 9.',
    tags: ['ecuaciones', 'despeje'],
  },
  {
    id: 'mate-l2-q3', subjectId: 'matematicas', lessonId: 'mate-l2', difficulty: 'intermedio',
    prompt: 'Resuelve la ecuación: 3x - 4 = 11',
    options: [{ id: 'a', text: 'x = 5' }, { id: 'b', text: 'x = 7' }, { id: 'c', text: 'x = 15' }, { id: 'd', text: 'x = 3' }],
    correctOptionId: 'a', explanation: 'Sumamos 4 en ambos lados: 3x = 15. Luego dividimos entre 3: x = 5.',
    tags: ['ecuaciones', 'despeje'],
  },
  {
    id: 'mate-l2-q4', subjectId: 'matematicas', lessonId: 'mate-l2', difficulty: 'intermedio',
    prompt: 'Resuelve la ecuación: 5x + 2 = 3x + 10',
    options: [{ id: 'a', text: 'x = 4' }, { id: 'b', text: 'x = 6' }, { id: 'c', text: 'x = 2' }, { id: 'd', text: 'x = 8' }],
    correctOptionId: 'a', explanation: 'Restamos 3x en ambos lados: 2x + 2 = 10. Restamos 2: 2x = 8. Dividimos entre 2: x = 4.',
    tags: ['ecuaciones', 'despeje'],
  },
  {
    id: 'mate-l2-q5', subjectId: 'matematicas', lessonId: 'mate-l2', difficulty: 'avanzado',
    prompt: 'Resuelve la ecuación: 2(x - 3) = 10',
    options: [{ id: 'a', text: 'x = 8' }, { id: 'b', text: 'x = 5' }, { id: 'c', text: 'x = 2' }, { id: 'd', text: 'x = 13' }],
    correctOptionId: 'a', explanation: 'Primero aplicamos propiedad distributiva: 2x - 6 = 10. Sumamos 6: 2x = 16. Dividimos entre 2: x = 8. (También se puede dividir entre 2 primero: x - 3 = 5, entonces x = 8).',
    tags: ['ecuaciones', 'propiedad distributiva'],
  },
    // --- MATEMÁTICAS L3 ---
  {
    id: 'mate-l3-q1', subjectId: 'matematicas', lessonId: 'mate-l3', difficulty: 'basico',
    prompt: '¿Cuál es el área de un cuadrado cuyo lado mide 6 cm?',
    options: [{ id: 'a', text: '12 cm²' }, { id: 'b', text: '24 cm²' }, { id: 'c', text: '36 cm²' }, { id: 'd', text: '6 cm²' }],
    correctOptionId: 'c', explanation: 'Área del cuadrado = lado × lado = 6 × 6 = 36 cm².',
    distractorsExplanation: { a: '12 es el perímetro (4 × 3), o el doble del lado.', b: '24 es el perímetro (4 × 6).', d: '6 es solo el valor del lado, no el área.' },
    tags: ['geometria', 'area', 'cuadrado'],
  },
  {
    id: 'mate-l3-q2', subjectId: 'matematicas', lessonId: 'mate-l3', difficulty: 'basico',
    prompt: '¿Cuál es el perímetro de un rectángulo de 10 m de base y 4 m de altura?',
    options: [{ id: 'a', text: '40 m' }, { id: 'b', text: '28 m' }, { id: 'c', text: '14 m' }, { id: 'd', text: '20 m' }],
    correctOptionId: 'b', explanation: 'Perímetro = 2 × (base + altura) = 2 × (10 + 4) = 2 × 14 = 28 m.',
    distractorsExplanation: { a: '40 es el área (10 × 4).', c: '14 es la suma de un lado y una altura, falta multiplicar por 2.', d: '20 es solo dos veces la base.' },
    tags: ['geometria', 'perimetro', 'rectangulo'],
  },
  {
    id: 'mate-l3-q3', subjectId: 'matematicas', lessonId: 'mate-l3', difficulty: 'intermedio',
    prompt: 'Un triángulo tiene una base de 12 cm y una altura de 8 cm. ¿Cuál es su área?',
    options: [{ id: 'a', text: '96 cm²' }, { id: 'b', text: '48 cm²' }, { id: 'c', text: '20 cm²' }, { id: 'd', text: '24 cm²' }],
    correctOptionId: 'b', explanation: 'Área del triángulo = (base × altura) / 2 = (12 × 8) / 2 = 96 / 2 = 48 cm².',
    distractorsExplanation: { a: '96 es el área del rectángulo, olvidaste dividir entre 2.', c: '20 es la suma de base y altura.', d: '24 es la mitad de 48, un error de cálculo.' },
    tags: ['geometria', 'area', 'triangulo'],
  },
  {
    id: 'mate-l3-q4', subjectId: 'matematicas', lessonId: 'mate-l3', difficulty: 'intermedio',
    prompt: 'Si el radio de un círculo mide 5 cm, ¿cuál es su circunferencia (perímetro)? (Usa π = 3.14)',
    options: [{ id: 'a', text: '15.7 cm' }, { id: 'b', text: '31.4 cm' }, { id: 'c', text: '78.5 cm' }, { id: 'd', text: '10 cm' }],
    correctOptionId: 'b', explanation: 'Circunferencia = 2 × π × r = 2 × 3.14 × 5 = 31.4 cm.',
    distractorsExplanation: { a: '15.7 es π × r (solo medio perímetro).', c: '78.5 es el área (π × r² = 3.14 × 25).', d: '10 es el diámetro.' },
    tags: ['geometria', 'perimetro', 'circulo'],
  },
  {
    id: 'mate-l3-q5', subjectId: 'matematicas', lessonId: 'mate-l3', difficulty: 'avanzado',
    prompt: 'Un terreno rectangular mide 15 m de largo y 8 m de ancho. Se quiere poner una cerca alrededor y sembrar pasto en el interior. ¿Qué cantidad de cerca (perímetro) y qué cantidad de pasto (área) se necesitan?',
    options: [{ id: 'a', text: 'Cerca: 46 m, Pasto: 120 m²' }, { id: 'b', text: 'Cerca: 120 m, Pasto: 46 m²' }, { id: 'c', text: 'Cerca: 23 m, Pasto: 120 m²' }, { id: 'd', text: 'Cerca: 46 m, Pasto: 60 m²' }],
    correctOptionId: 'a', explanation: 'Perímetro (cerca) = 2 × (15 + 8) = 46 m. Área (pasto) = 15 × 8 = 120 m².',
    distractorsExplanation: { b: 'Intercambiaste las fórmulas de perímetro y área.', c: '23 es la mitad del perímetro (olvidaste multiplicar por 2).', d: '60 es la mitad del área.' },
    tags: ['geometria', 'area', 'perimetro', 'problema'],
  },
    // --- MATEMÁTICAS L4 ---
  {
    id: 'mate-l4-q1', subjectId: 'matematicas', lessonId: 'mate-l4', difficulty: 'basico',
    prompt: '¿Cuál es la media (promedio) de los siguientes datos: 4, 6, 8, 10?',
    options: [{ id: 'a', text: '7' }, { id: 'b', text: '8' }, { id: 'c', text: '6' }, { id: 'd', text: '28' }],
    correctOptionId: 'a', explanation: 'Suma = 4+6+8+10 = 28. Media = 28 / 4 = 7.',
    distractorsExplanation: { b: '8 es el número más grande, no el promedio.', c: '6 es un número del conjunto.', d: '28 es la suma total, olvidaste dividir.' },
    tags: ['estadistica', 'media'],
  },
  {
    id: 'mate-l4-q2', subjectId: 'matematicas', lessonId: 'mate-l4', difficulty: 'basico',
    prompt: 'En el conjunto de datos {2, 3, 3, 4, 5, 3, 6}, ¿cuál es la moda?',
    options: [{ id: 'a', text: '3' }, { id: 'b', text: '4' }, { id: 'c', text: '5' }, { id: 'd', text: 'No hay moda' }],
    correctOptionId: 'a', explanation: 'El número 3 se repite 3 veces (más que cualquier otro). La moda es 3.',
    tags: ['estadistica', 'moda'],
  },
  {
    id: 'mate-l4-q3', subjectId: 'matematicas', lessonId: 'mate-l4', difficulty: 'intermedio',
    prompt: '¿Cuál es la mediana del conjunto: 12, 15, 11, 18, 14?',
    options: [{ id: 'a', text: '14' }, { id: 'b', text: '15' }, { id: 'c', text: '13' }, { id: 'd', text: '12' }],
    correctOptionId: 'a', explanation: 'Primero ordenamos: 11, 12, 14, 15, 18. El valor central (el tercero de cinco) es 14.',
    distractorsExplanation: { b: '15 es un valor mayor al centro.', c: '13 es el promedio de 12 y 14, pero no está en el conjunto.', d: '12 es el segundo valor, no el central.' },
    tags: ['estadistica', 'mediana'],
  },
  {
    id: 'mate-l4-q4', subjectId: 'matematicas', lessonId: 'mate-l4', difficulty: 'intermedio',
    prompt: 'Se lanza un dado común (de 6 caras) al aire. ¿Cuál es la probabilidad de sacar un número par?',
    options: [{ id: 'a', text: '1/6' }, { id: 'b', text: '1/2' }, { id: 'c', text: '1/3' }, { id: 'd', text: '2/3' }],
    correctOptionId: 'b', explanation: 'Los números pares en un dado son {2, 4, 6} → 3 casos favorables. Casos totales: 6. Probabilidad = 3/6 = 1/2 (o 50%).',
    distractorsExplanation: { a: '1/6 sería la probabilidad de sacar un número específico, como el 2.', c: '1/3 es la probabilidad de sacar un múltiplo de 3 (3 y 6).', d: '2/3 es la probabilidad de NO sacar un número par (los impares).' },
    tags: ['probabilidad', 'dado'],
  },
  {
    id: 'mate-l4-q5', subjectId: 'matematicas', lessonId: 'mate-l4', difficulty: 'avanzado',
    prompt: 'En una bolsa hay 4 canicas rojas, 6 azules y 2 verdes. Si sacas una canica al azar, ¿cuál es la probabilidad de que sea azul?',
    options: [{ id: 'a', text: '6/10' }, { id: 'b', text: '1/2' }, { id: 'c', text: '6/12' }, { id: 'd', text: '2/12' }],
    correctOptionId: 'b', explanation: 'Total de canicas = 4 + 6 + 2 = 12. Canicas azules (favorables) = 6. Probabilidad = 6/12 = 1/2 (simplificado).',
    distractorsExplanation: { a: '10 es el total de canicas rojas y azules, no el total general.', c: '6/12 es correcto pero no está simplificado (la opción b sí lo está).', d: '2/12 es la probabilidad de sacar una canica verde.' },
    tags: ['probabilidad', 'bolsa'],
  },
  // --- ESPAÑOL L1 ---
  {
    id: 'esp-l1-q1', subjectId: 'espanol', lessonId: 'esp-l1', difficulty: 'basico',
    prompt: 'Texto: "La lectura diaria mejora el vocabulario. Quien lee con frecuencia descubre palabras nuevas y aprende a usarlas. También desarrolla la imaginación." ¿Cuál es la idea principal?',
    options: [{ id: 'a', text: 'La lectura diaria mejora el vocabulario.' }, { id: 'b', text: 'Quien lee descubre palabras nuevas.' }, { id: 'c', text: 'La lectura desarrolla la imaginación.' }, { id: 'd', text: 'Leer es divertido.' }],
    correctOptionId: 'a', explanation: 'La primera oración enuncia el mensaje central; las demás la apoyan.',
    distractorsExplanation: { b: 'Es una idea secundaria.', c: 'También es secundaria.', d: 'No se afirma en el texto.' },
    tags: ['idea principal', 'comprensión'],
  },
  {
    id: 'esp-l1-q2', subjectId: 'espanol', lessonId: 'esp-l1', difficulty: 'basico',
    prompt: '¿Qué es una idea secundaria?',
    options: [{ id: 'a', text: 'El mensaje central del texto.' }, { id: 'b', text: 'Una información que apoya o detalla la idea principal.' }, { id: 'c', text: 'El título del texto.' }, { id: 'd', text: 'La opinión del lector.' }],
    correctOptionId: 'b', explanation: 'Las ideas secundarias amplían, ejemplifican o justifican la idea principal.',
    tags: ['idea secundaria', 'definición'],
  },
  {
    id: 'esp-l1-q3', subjectId: 'espanol', lessonId: 'esp-l1', difficulty: 'intermedio',
    prompt: 'Texto: "Reciclar reduce la basura en los rellenos sanitarios. Además, ahorra energía y materias primas. Sin embargo, requiere separar los residuos en casa." ¿Cuál es la idea principal?',
    options: [{ id: 'a', text: 'Reciclar ahorra energía.' }, { id: 'b', text: 'Reciclar requiere separar residuos.' }, { id: 'c', text: 'Reciclar tiene beneficios ambientales, aunque exige esfuerzo.' }, { id: 'd', text: 'Los rellenos sanitarios están llenos.' }],
    correctOptionId: 'c', explanation: 'El texto integra beneficios y una condición, por lo que la idea principal engloba ambos.',
    distractorsExplanation: { a: 'Es un beneficio secundario.', b: 'Es una condición secundaria.', d: 'Es un detalle de contexto.' },
    tags: ['idea principal', 'integración'],
  },
  {
    id: 'esp-l1-q4', subjectId: 'espanol', lessonId: 'esp-l1', difficulty: 'intermedio',
    prompt: '¿Cuál conector indica una idea que se opone a la anterior?',
    options: [{ id: 'a', text: 'Además' }, { id: 'b', text: 'Sin embargo' }, { id: 'c', text: 'Por ejemplo' }, { id: 'd', text: 'En consecuencia' }],
    correctOptionId: 'b', explanation: '"Sin embargo" introduce una objeción o contraste.',
    distractorsExplanation: { a: 'Añade información.', c: 'Introduce un ejemplo.', d: 'Señala una consecuencia.' },
    tags: ['conectores', 'contraste'],
  },
  {
    id: 'esp-l1-q5', subjectId: 'espanol', lessonId: 'esp-l1', difficulty: 'avanzado',
    prompt: 'Texto: "Algunos creen que la tecnología aísla a los jóvenes. No obstante, las redes sociales también permiten mantener amistades y organizar actividades. Como todo, depende del uso." ¿Cuál es la tesis del autor?',
    options: [{ id: 'a', text: 'La tecnología aísla a los jóvenes.' }, { id: 'b', text: 'Las redes sociales son siempre positivas.' }, { id: 'c', text: 'El efecto de la tecnología depende de cómo se use.' }, { id: 'd', text: 'Los jóvenes no deben usar redes sociales.' }],
    correctOptionId: 'c', explanation: 'El autor matiza la crítica y concluye que depende del uso.',
    distractorsExplanation: { a: 'Es la opinión que el autor matiza.', b: 'El texto no afirma que sean siempre positivas.', d: 'No se propone prohibir nada.' },
    tags: ['tesis', 'argumentación', 'matiz'],
  },

  // --- BIOLOGÍA L1 ---
  {
    id: 'bio-l1-q1', subjectId: 'biologia', lessonId: 'bio-l1', difficulty: 'basico',
    prompt: '¿Cuál es la función principal de la mitocondria?',
    options: [{ id: 'a', text: 'Realizar la fotosíntesis.' }, { id: 'b', text: 'Producir energía (ATP) mediante la respiración celular.' }, { id: 'c', text: 'Almacenar el ADN.' }, { id: 'd', text: 'Sintetizar proteínas.' }],
    correctOptionId: 'b', explanation: 'La mitocondria realiza la respiración celular y produce ATP.',
    distractorsExplanation: { a: 'La fotosíntesis ocurre en el cloroplasto.', c: 'El ADN se almacena en el núcleo.', d: 'La síntesis de proteínas ocurre en los ribosomas.' },
    tags: ['celula', 'mitocondria', 'energia'],
  },
  {
    id: 'bio-l1-q2', subjectId: 'biologia', lessonId: 'bio-l1', difficulty: 'basico',
    prompt: '¿Qué diferencia a una célula procariota de una eucariota?',
    options: [{ id: 'a', text: 'La procariota no tiene membrana plasmática.' }, { id: 'b', text: 'La procariota no tiene núcleo definido.' }, { id: 'c', text: 'La eucariota no tiene ADN.' }, { id: 'd', text: 'La procariota no tiene citoplasma.' }],
    correctOptionId: 'b', explanation: 'Las procariotas (bacterias) tienen ADN libre en el citoplasma, sin núcleo que lo encierre.',
    tags: ['celula', 'procariota', 'eucariota'],
  },
  {
    id: 'bio-l1-q3', subjectId: 'biologia', lessonId: 'bio-l1', difficulty: 'intermedio',
    prompt: 'Una célula con cloroplastos y pared celular es probablemente:',
    options: [{ id: 'a', text: 'Una célula animal.' }, { id: 'b', text: 'Una bacteria.' }, { id: 'c', text: 'Una célula vegetal.' }, { id: 'd', text: 'Un virus.' }],
    correctOptionId: 'c', explanation: 'Cloroplastos y pared celular son características de células vegetales.',
    distractorsExplanation: { a: 'Las animales no tienen cloroplastos ni pared celular.', b: 'Las bacterias son procariotas.', d: 'Los virus no son células.' },
    tags: ['celula', 'vegetal', 'cloroplasto'],
  },
  {
    id: 'bio-l1-q4', subjectId: 'biologia', lessonId: 'bio-l1', difficulty: 'intermedio',
    prompt: '¿Dónde se sintetizan las proteínas?',
    options: [{ id: 'a', text: 'En los ribosomas.' }, { id: 'b', text: 'En el núcleo.' }, { id: 'c', text: 'En la mitocondria.' }, { id: 'd', text: 'En el aparato de Golgi.' }],
    correctOptionId: 'a', explanation: 'Los ribosomas son los organelos encargados de la síntesis de proteínas.',
    tags: ['celula', 'ribosoma', 'proteinas'],
  },
  {
    id: 'bio-l1-q5', subjectId: 'biologia', lessonId: 'bio-l1', difficulty: 'avanzado',
    prompt: 'Una célula carece de núcleo, mitocondrias y cloroplastos. ¿Qué tipo de célula es?',
    options: [{ id: 'a', text: 'Vegetal.' }, { id: 'b', text: 'Animal.' }, { id: 'c', text: 'Procariota (bacteria).' }, { id: 'd', text: 'Hongos.' }],
    correctOptionId: 'c', explanation: 'La ausencia de núcleo y de organelos membranosos es propia de las procariotas.',
    tags: ['celula', 'procariota', 'organelos'],
  },

  // --- FÍSICA L1 ---
  {
    id: 'fis-l1-q1', subjectId: 'fisica', lessonId: 'fis-l1', difficulty: 'basico',
    prompt: 'Un auto viaja a 20 m/s durante 5 s. ¿Qué distancia recorre?',
    options: [{ id: 'a', text: '4 m' }, { id: 'b', text: '25 m' }, { id: 'c', text: '100 m' }, { id: 'd', text: '1000 m' }],
    correctOptionId: 'c', explanation: 'd = v·t = 20 m/s × 5 s = 100 m.',
    distractorsExplanation: { a: '4 m resulta de dividir 20/5.', b: '25 m resulta de sumar 20+5.', d: '1000 m es un error de factor 10.' },
    tags: ['mru', 'distancia', 'formula'],
  },
  {
    id: 'fis-l1-q2', subjectId: 'fisica', lessonId: 'fis-l1', difficulty: 'basico',
    prompt: '¿Cuál es la velocidad de un objeto que recorre 150 m en 30 s?',
    options: [{ id: 'a', text: '5 m/s' }, { id: 'b', text: '4500 m/s' }, { id: 'c', text: '0.2 m/s' }, { id: 'd', text: '180 m/s' }],
    correctOptionId: 'a', explanation: 'v = d/t = 150 m / 30 s = 5 m/s.',
    tags: ['mru', 'velocidad', 'formula'],
  },
  {
    id: 'fis-l1-q3', subjectId: 'fisica', lessonId: 'fis-l1', difficulty: 'intermedio',
    prompt: 'Convierte 72 km/h a m/s.',
    options: [{ id: 'a', text: '7.2 m/s' }, { id: 'b', text: '20 m/s' }, { id: 'c', text: '72 m/s' }, { id: 'd', text: '259.2 m/s' }],
    correctOptionId: 'b', explanation: '72 km/h = 72 000 m / 3600 s = 20 m/s.',
    distractorsExplanation: { a: '7.2 resulta de dividir entre 10.', d: '259.2 resulta de multiplicar 72×3.6.' },
    tags: ['mru', 'conversion', 'unidades'],
  },
  {
    id: 'fis-l1-q4', subjectId: 'fisica', lessonId: 'fis-l1', difficulty: 'intermedio',
    prompt: 'Un tren a 30 m/s tarda 40 s en cruzar un túnel. ¿Qué longitud tiene el túnel?',
    options: [{ id: 'a', text: '70 m' }, { id: 'b', text: '1200 m' }, { id: 'c', text: '0.75 m' }, { id: 'd', text: '120 m' }],
    correctOptionId: 'b', explanation: 'd = v·t = 30 m/s × 40 s = 1200 m.',
    tags: ['mru', 'distancia', 'formula'],
  },
  {
    id: 'fis-l1-q5', subjectId: 'fisica', lessonId: 'fis-l1', difficulty: 'avanzado',
    prompt: 'Un corredor va a 4 m/s. ¿Cuánto tarda en recorrer 1 km?',
    options: [{ id: 'a', text: '250 s' }, { id: 'b', text: '4000 s' }, { id: 'c', text: '0.004 s' }, { id: 'd', text: '4 s' }],
    correctOptionId: 'a', explanation: '1 km = 1000 m. t = d/v = 1000 m / 4 m/s = 250 s.',
    tags: ['mru', 'tiempo', 'conversion'],
  },

  // --- HABILIDAD MATEMÁTICA L1 ---
  { id: 'habmat-l1-q1', subjectId: 'habilidad-matematica', lessonId: 'habmat-l1', difficulty: 'basico', prompt: 'Siguiente en la sucesión: 3, 6, 9, 12...', options: [{ id: 'a', text: '13' }, { id: 'b', text: '15' }, { id: 'c', text: '18' }, { id: 'd', text: '14' }], correctOptionId: 'b', explanation: 'Patrón: +3. 12+3=15.', tags: ['sucesiones'] },
  { id: 'habmat-l1-q2', subjectId: 'habilidad-matematica', lessonId: 'habmat-l1', difficulty: 'basico', prompt: 'Siguiente en: 1, 2, 4, 8...', options: [{ id: 'a', text: '10' }, { id: 'b', text: '12' }, { id: 'c', text: '16' }, { id: 'd', text: '9' }], correctOptionId: 'c', explanation: 'Patrón: ×2. 8×2=16.', tags: ['sucesiones'] },
  { id: 'habmat-l1-q3', subjectId: 'habilidad-matematica', lessonId: 'habmat-l1', difficulty: 'intermedio', prompt: 'Siguiente en: 20, 17, 14, 11...', options: [{ id: 'a', text: '8' }, { id: 'b', text: '9' }, { id: 'c', text: '10' }, { id: 'd', text: '7' }], correctOptionId: 'a', explanation: 'Patrón: -3. 11-3=8.', tags: ['sucesiones'] },
  { id: 'habmat-l1-q4', subjectId: 'habilidad-matematica', lessonId: 'habmat-l1', difficulty: 'intermedio', prompt: 'Siguiente en: 2, 3, 5, 8, 12...', options: [{ id: 'a', text: '16' }, { id: 'b', text: '17' }, { id: 'c', text: '15' }, { id: 'd', text: '18' }], correctOptionId: 'b', explanation: 'Diferencias: +1, +2, +3, +4. Siguiente diferencia: +5. 12+5=17.', tags: ['sucesiones'] },
  { id: 'habmat-l1-q5', subjectId: 'habilidad-matematica', lessonId: 'habmat-l1', difficulty: 'avanzado', prompt: 'Siguiente en: 1, 1, 2, 3, 5, 8...', options: [{ id: 'a', text: '11' }, { id: 'b', text: '12' }, { id: 'c', text: '13' }, { id: 'd', text: '14' }], correctOptionId: 'c', explanation: 'Cada término es la suma de los dos anteriores (Fibonacci). 5+8=13.', tags: ['sucesiones'] },

  // --- HABILIDAD VERBAL L1 ---
  { id: 'habver-l1-q1', subjectId: 'habilidad-verbal', lessonId: 'habver-l1', difficulty: 'basico', prompt: 'Pájaro es a volar como pez es a...', options: [{ id: 'a', text: 'comer' }, { id: 'b', text: 'nadar' }, { id: 'c', text: 'respirar' }, { id: 'd', text: 'saltar' }], correctOptionId: 'b', explanation: 'Relación: animal y su acción principal de desplazamiento.', tags: ['analogias'] },
  { id: 'habver-l1-q2', subjectId: 'habilidad-verbal', lessonId: 'habver-l1', difficulty: 'basico', prompt: 'Médico es a hospital como maestro es a...', options: [{ id: 'a', text: 'libro' }, { id: 'b', text: 'escuela' }, { id: 'c', text: 'alumno' }, { id: 'd', text: 'examen' }], correctOptionId: 'b', explanation: 'Relación: profesional y su lugar de trabajo.', tags: ['analogias'] },
  { id: 'habver-l1-q3', subjectId: 'habilidad-verbal', lessonId: 'habver-l1', difficulty: 'intermedio', prompt: 'Rueda es a coche como ala es a...', options: [{ id: 'a', text: 'avión' }, { id: 'b', text: 'cielo' }, { id: 'c', text: 'volar' }, { id: 'd', text: 'pájaro' }], correctOptionId: 'a', explanation: 'Relación: parte y el todo al que pertenece (medio de transporte).', tags: ['analogias'] },
  { id: 'habver-l1-q4', subjectId: 'habilidad-verbal', lessonId: 'habver-l1', difficulty: 'intermedio', prompt: 'Frío es a invierno como calor es a...', options: [{ id: 'a', text: 'sol' }, { id: 'b', text: 'verano' }, { id: 'c', text: 'fuego' }, { id: 'd', text: 'playa' }], correctOptionId: 'b', explanation: 'Relación: característica y la estación del año.', tags: ['analogias'] },
  { id: 'habver-l1-q5', subjectId: 'habilidad-verbal', lessonId: 'habver-l1', difficulty: 'avanzado', prompt: 'Semilla es a árbol como huevo es a...', options: [{ id: 'a', text: 'gallina' }, { id: 'b', text: 'nido' }, { id: 'c', text: 'pluma' }, { id: 'd', text: 'comida' }], correctOptionId: 'a', explanation: 'Relación: origen y ser vivo en el que se desarrolla.', tags: ['analogias'] },

  // --- QUÍMICA L1 ---
  { id: 'qui-l1-q1', subjectId: 'quimica', lessonId: 'qui-l1', difficulty: 'basico', prompt: '¿Cuál es una propiedad física?', options: [{ id: 'a', text: 'La combustibilidad' }, { id: 'b', text: 'La densidad' }, { id: 'c', text: 'La oxidación' }, { id: 'd', text: 'La reactividad' }], correctOptionId: 'b', explanation: 'La densidad se mide sin cambiar la sustancia.', tags: ['propiedades'] },
  { id: 'qui-l1-q2', subjectId: 'quimica', lessonId: 'qui-l1', difficulty: 'basico', prompt: '¿Cuál es un cambio químico?', options: [{ id: 'a', text: 'Fundir hielo' }, { id: 'b', text: 'Rasgar papel' }, { id: 'c', text: 'Quemar madera' }, { id: 'd', text: 'Disolver azúcar' }], correctOptionId: 'c', explanation: 'Quemar madera produce nuevas sustancias (ceniza, CO2).', tags: ['cambios'] },
  { id: 'qui-l1-q3', subjectId: 'quimica', lessonId: 'qui-l1', difficulty: 'intermedio', prompt: 'El punto de ebullición del agua es...', options: [{ id: 'a', text: '0 °C' }, { id: 'b', text: '100 °C' }, { id: 'c', text: '50 °C' }, { id: 'd', text: '212 °C' }], correctOptionId: 'b', explanation: 'A presión atmosférica normal, el agua hierve a 100 °C.', tags: ['propiedades'] },
  { id: 'qui-l1-q4', subjectId: 'quimica', lessonId: 'qui-l1', difficulty: 'intermedio', prompt: '¿Qué estado de la materia tiene forma y volumen definidos?', options: [{ id: 'a', text: 'Sólido' }, { id: 'b', text: 'Líquido' }, { id: 'c', text: 'Gaseoso' }, { id: 'd', text: 'Plasma' }], correctOptionId: 'a', explanation: 'Los sólidos tienen partículas muy unidas, forma y volumen fijos.', tags: ['estados'] },
  { id: 'qui-l1-q5', subjectId: 'quimica', lessonId: 'qui-l1', difficulty: 'avanzado', prompt: '¿Cuál de los siguientes es un elemento químico?', options: [{ id: 'a', text: 'Agua (H2O)' }, { id: 'b', text: 'Sal (NaCl)' }, { id: 'c', text: 'Oxígeno (O)' }, { id: 'd', text: 'Dióxido de carbono (CO2)' }], correctOptionId: 'c', explanation: 'El oxígeno es un elemento; los demás son compuestos.', tags: ['elementos'] },

  // --- HISTORIA L1 ---
  { id: 'hist-l1-q1', subjectId: 'historia', lessonId: 'hist-l1', difficulty: 'basico', prompt: '¿Qué cultura es conocida como la "cultura madre" de Mesoamérica?', options: [{ id: 'a', text: 'Maya' }, { id: 'b', text: 'Azteca' }, { id: 'c', text: 'Olmeca' }, { id: 'd', text: 'Tolteca' }], correctOptionId: 'c', explanation: 'Los olmecas influyeron en las culturas posteriores.', tags: ['prehispanico'] },
  { id: 'hist-l1-q2', subjectId: 'historia', lessonId: 'hist-l1', difficulty: 'basico', prompt: '¿Dónde se estableció el imperio azteca?', options: [{ id: 'a', text: 'Tenochtitlan' }, { id: 'b', text: 'Tikal' }, { id: 'c', text: 'Chichén Itzá' }, { id: 'd', text: 'Monte Albán' }], correctOptionId: 'a', explanation: 'Los mexicas fundaron Tenochtitlan en el lago de Texcoco.', tags: ['aztecas'] },
  { id: 'hist-l1-q3', subjectId: 'historia', lessonId: 'hist-l1', difficulty: 'intermedio', prompt: '¿Qué cultura destacó por su escritura y astronomía?', options: [{ id: 'a', text: 'Olmeca' }, { id: 'b', text: 'Maya' }, { id: 'c', text: 'Azteca' }, { id: 'd', text: 'Chichimeca' }], correctOptionId: 'b', explanation: 'Los mayas tenían un calendario complejo y escritura jeroglífica.', tags: ['mayas'] },
  { id: 'hist-l1-q4', subjectId: 'historia', lessonId: 'hist-l1', difficulty: 'intermedio', prompt: '¿Cuál es un rasgo común de las culturas mesoamericanas?', options: [{ id: 'a', text: 'Uso del caballo' }, { id: 'b', text: 'Agricultura del maíz' }, { id: 'c', text: 'Escritura alfabética' }, { id: 'd', text: 'Religión monoteísta' }], correctOptionId: 'b', explanation: 'El maíz era la base alimenticia y cultural de Mesoamérica.', tags: ['mesoamerica'] },
  { id: 'hist-l1-q5', subjectId: 'historia', lessonId: 'hist-l1', difficulty: 'avanzado', prompt: '¿Qué significa que Mesoamérica fuera una "región cultural"?', options: [{ id: 'a', text: 'Que todos hablaban el mismo idioma.' }, { id: 'b', text: 'Que compartían rasgos culturales como el juego de pelota.' }, { id: 'c', text: 'Que estaban unidos bajo un solo imperio.' }, { id: 'd', text: 'Que no tenían diferencias entre sí.' }], correctOptionId: 'b', explanation: 'Compartían prácticas como el calendario, pirámides y el juego de pelota.', tags: ['mesoamerica'] },

  // --- GEOGRAFÍA L1 ---
  { id: 'geo-l1-q1', subjectId: 'geografia', lessonId: 'geo-l1', difficulty: 'basico', prompt: '¿Cuál es el factor climático que depende de la distancia al ecuador?', options: [{ id: 'a', text: 'Altitud' }, { id: 'b', text: 'Latitud' }, { id: 'c', text: 'Cercanía al mar' }, { id: 'd', text: 'Corrientes marinas' }], correctOptionId: 'b', explanation: 'La latitud determina la inclinación de los rayos solares.', tags: ['clima'] },
  { id: 'geo-l1-q2', subjectId: 'geografia', lessonId: 'geo-l1', difficulty: 'basico', prompt: '¿Qué diferencia hay entre clima y tiempo atmosférico?', options: [{ id: 'a', text: 'No hay diferencia.' }, { id: 'b', text: 'El clima es a corto plazo y el tiempo a largo plazo.' }, { id: 'c', text: 'El tiempo es a corto plazo y el clima a largo plazo.' }, { id: 'd', text: 'El clima solo existe en la costa.' }], correctOptionId: 'c', explanation: 'El tiempo es el estado actual; el clima es el promedio histórico.', tags: ['clima'] },
  { id: 'geo-l1-q3', subjectId: 'geografia', lessonId: 'geo-l1', difficulty: 'intermedio', prompt: '¿Por qué las zonas de mayor altitud suelen ser más frías?', options: [{ id: 'a', text: 'Porque están más cerca del sol.' }, { id: 'b', text: 'Porque la presión atmosférica es menor.' }, { id: 'c', text: 'Porque llueve más.' }, { id: 'd', text: 'Porque hay menos viento.' }], correctOptionId: 'b', explanation: 'A mayor altitud, menor presión y el aire se enfría.', tags: ['altitud'] },
  { id: 'geo-l1-q4', subjectId: 'geografia', lessonId: 'geo-l1', difficulty: 'intermedio', prompt: '¿Qué instrumento se usa para medir la temperatura?', options: [{ id: 'a', text: 'Barómetro' }, { id: 'b', text: 'Termómetro' }, { id: 'c', text: 'Pluviómetro' }, { id: 'd', text: 'Anemómetro' }], correctOptionId: 'b', explanation: 'El termómetro mide la temperatura.', tags: ['instrumentos'] },
  { id: 'geo-l1-q5', subjectId: 'geografia', lessonId: 'geo-l1', difficulty: 'avanzado', prompt: '¿Cuál es una consecuencia del cambio climático global?', options: [{ id: 'a', text: 'El aumento del nivel del mar.' }, { id: 'b', text: 'La desaparición de las estaciones.' }, { id: 'c', text: 'El fin de las lluvias.' }, { id: 'd', text: 'La rotación más rápida de la Tierra.' }], correctOptionId: 'a', explanation: 'El derretimiento de glaciares eleva el nivel del mar.', tags: ['cambio climatico'] },

  // --- FORMACIÓN CÍVICA L1 ---
  { id: 'civ-l1-q1', subjectId: 'formacion-civica', lessonId: 'civ-l1', difficulty: 'basico', prompt: '¿Qué es un derecho humano?', options: [{ id: 'a', text: 'Una regla de tránsito.' }, { id: 'b', text: 'Una garantía inherente a todas las personas.' }, { id: 'c', text: 'Un premio por buen comportamiento.' }, { id: 'd', text: 'Una ley que solo aplica a adultos.' }], correctOptionId: 'b', explanation: 'Los derechos humanos son universales e inalienables.', tags: ['derechos'] },
  { id: 'civ-l1-q2', subjectId: 'formacion-civica', lessonId: 'civ-l1', difficulty: 'basico', prompt: '¿Qué derecho se ejerce al asistir a la escuela?', options: [{ id: 'a', text: 'Derecho a la salud.' }, { id: 'b', text: 'Derecho a la educación.' }, { id: 'c', text: 'Derecho al trabajo.' }, { id: 'd', text: 'Derecho a la vivienda.' }], correctOptionId: 'b', explanation: 'La educación es un derecho fundamental.', tags: ['derechos'] },
  { id: 'civ-l1-q3', subjectId: 'formacion-civica', lessonId: 'civ-l1', difficulty: 'intermedio', prompt: '¿Cuál es una responsabilidad del adolescente?', options: [{ id: 'a', text: 'Exigir sin cumplir.' }, { id: 'b', text: 'Respetar a los demás y cumplir las normas.' }, { id: 'c', text: 'No hacer tareas.' }, { id: 'd', text: 'Votar en elecciones.' }], correctOptionId: 'b', explanation: 'Los derechos van acompañados de responsabilidades.', tags: ['responsabilidades'] },
  { id: 'civ-l1-q4', subjectId: 'formacion-civica', lessonId: 'civ-l1', difficulty: 'intermedio', prompt: '¿Qué documento establece los derechos en México?', options: [{ id: 'a', text: 'La Constitución Política.' }, { id: 'b', text: 'El código penal.' }, { id: 'c', text: 'Un contrato.' }, { id: 'd', text: 'El acta de nacimiento.' }], correctOptionId: 'a', explanation: 'La Constitución de 1917 garantiza los derechos fundamentales.', tags: ['constitucion'] },
  { id: 'civ-l1-q5', subjectId: 'formacion-civica', lessonId: 'civ-l1', difficulty: 'avanzado', prompt: '¿Por qué se dice que los derechos son interdependientes?', options: [{ id: 'a', text: 'Porque unos valen más que otros.' }, { id: 'b', text: 'Porque el cumplimiento de uno facilita el de otros.' }, { id: 'c', text: 'Porque solo aplican en la escuela.' }, { id: 'd', text: 'Porque son opcionales.' }], correctOptionId: 'b', explanation: 'Por ejemplo, sin educación difícilmente se ejerce el derecho al trabajo.', tags: ['derechos'] },
];

export function getQuestionsForLesson(lessonId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.lessonId === lessonId);
}