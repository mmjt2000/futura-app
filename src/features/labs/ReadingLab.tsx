import { useState } from 'react';
import { Link } from 'react-router-dom';

interface ReadingExercise {
  id: number;
  text: string;
  question: string;
  options: string[];
  correct: string;
  explanation: string;
}

const exercises: ReadingExercise[] = [
  {
    id: 1,
    text: 'El ajedrez no solo es un juego; también es una herramienta educativa. Diversos estudios muestran que los estudiantes que lo practican mejoran su concentración y su capacidad para resolver problemas. Además, fomenta la paciencia y el respeto por las reglas.',
    question: '¿Cuál es la idea principal del texto?',
    options: ['El ajedrez es aburrido.', 'El ajedrez es una herramienta educativa.', 'Los estudiantes no deben jugar ajedrez.', 'El ajedrez es solo para adultos.'],
    correct: 'El ajedrez es una herramienta educativa.',
    explanation: 'La primera oración enuncia el mensaje central; las demás la apoyan (concentración, paciencia).',
  },
  {
    id: 2,
    text: 'La lectura diaria mejora el vocabulario. Quien lee con frecuencia descubre palabras nuevas y aprende a usarlas. También desarrolla la imaginación y la empatía.',
    question: '¿Qué se puede inferir del texto?',
    options: ['Leer es una pérdida de tiempo.', 'La lectura tiene múltiples beneficios.', 'Solo los niños deben leer.', 'Leer es difícil.'],
    correct: 'La lectura tiene múltiples beneficios.',
    explanation: 'El texto menciona varios beneficios (vocabulario, imaginación, empatía), por lo que se infiere que leer es beneficioso.',
  },
  {
    id: 3,
    text: 'El reciclaje reduce la basura en los rellenos sanitarios. Además, ahorra energía y materias primas. Sin embargo, requiere separar los residuos en casa. A pesar de la molestia, los beneficios ambientales son mayores.',
    question: '¿Cuál es la conclusión del autor?',
    options: ['El reciclaje es innecesario.', 'El reciclaje tiene más beneficios que inconvenientes.', 'Nadie debería reciclar.', 'Separar residuos es imposible.'],
    correct: 'El reciclaje tiene más beneficios que inconvenientes.',
    explanation: 'El autor reconoce la molestia de separar residuos, pero concluye que los beneficios ambientales son mayores.',
  },
  {
    id: 4,
    text: 'Algunos creen que la tecnología aísla a los jóvenes. No obstante, las redes sociales también permiten mantener amistades y organizar actividades. Como todo, depende del uso.',
    question: '¿Cuál es la tesis del autor?',
    options: ['La tecnología siempre aísla.', 'Las redes sociales son siempre positivas.', 'El efecto de la tecnología depende del uso.', 'Los jóvenes no deben usar tecnología.'],
    correct: 'El efecto de la tecnología depende del uso.',
    explanation: 'El autor matiza la crítica y concluye que "depende del uso".',
  },
  {
    id: 5,
    text: 'El agua es un recurso limitado. Aunque el 70% del planeta está cubierto de agua, solo el 3% es agua dulce, y de ese porcentaje, una gran parte está congelada. Por eso, es fundamental cuidarla y no desperdiciarla.',
    question: '¿Qué tipo de relación se establece en el texto?',
    options: ['Causa-efecto', 'Problema-solución', 'Comparación', 'Secuencia cronológica'],
    correct: 'Problema-solución',
    explanation: 'El texto plantea un problema (el agua dulce es limitada) y una solución (cuidarla y no desperdiciarla).',
  },
  {
    id: 6,
    text: 'La fotosíntesis es el proceso mediante el cual las plantas producen su alimento a partir de la luz solar, el agua y el dióxido de carbono. En este proceso, liberan oxígeno, que es esencial para la vida en la Tierra.',
    question: 'Según el texto, ¿qué liberan las plantas durante la fotosíntesis?',
    options: ['Dióxido de carbono', 'Oxígeno', 'Agua', 'Luz solar'],
    correct: 'Oxígeno',
    explanation: 'El texto dice explícitamente que las plantas liberan oxígeno durante la fotosíntesis.',
  },
  {
    id: 7,
    text: 'El ejercicio físico regular no solo mejora la salud física, sino también la mental. Reduce el estrés, mejora el estado de ánimo y aumenta la autoestima. Por ello, se recomienda al menos 30 minutos de actividad diaria.',
    question: '¿Cuál es la idea principal del texto?',
    options: ['El ejercicio es aburrido.', 'El ejercicio tiene beneficios físicos y mentales.', 'El ejercicio solo sirve para bajar de peso.', 'No es necesario hacer ejercicio.'],
    correct: 'El ejercicio tiene beneficios físicos y mentales.',
    explanation: 'El texto menciona beneficios físicos y mentales, y recomienda actividad diaria.',
  },
  {
    id: 8,
    text: 'La contaminación del aire es un problema grave en las grandes ciudades. Los principales causantes son los automóviles y las fábricas. Para reducirla, es necesario usar transporte público, bicicleta o caminar, y promover energías limpias.',
    question: '¿Cuál es una solución propuesta en el texto?',
    options: ['Usar más automóviles.', 'Promover energías limpias.', 'Construir más fábricas.', 'Ignorar el problema.'],
    correct: 'Promover energías limpias.',
    explanation: 'El texto propone usar transporte público, bicicleta, caminar y promover energías limpias.',
  },
  {
    id: 9,
    text: 'El sueño es fundamental para la salud. Durante el sueño, el cerebro consolida la memoria y el cuerpo se recupera del desgaste diario. La falta de sueño puede afectar la concentración, el estado de ánimo y el sistema inmunológico.',
    question: '¿Qué se puede inferir del texto?',
    options: ['Dormir no es importante.', 'Dormir poco puede tener consecuencias negativas.', 'Solo los niños necesitan dormir.', 'El sueño no afecta la memoria.'],
    correct: 'Dormir poco puede tener consecuencias negativas.',
    explanation: 'El texto menciona que la falta de sueño afecta la concentración, el ánimo y el sistema inmunológico.',
  },
  {
    id: 10,
    text: 'La globalización ha permitido el intercambio de bienes, servicios e ideas entre países. Sin embargo, también ha generado desigualdad y ha puesto en riesgo las culturas locales. Es un fenómeno complejo con ventajas y desventajas.',
    question: '¿Cuál es la postura del autor sobre la globalización?',
    options: ['Es completamente positiva.', 'Es completamente negativa.', 'Tiene ventajas y desventajas.', 'No tiene importancia.'],
    correct: 'Tiene ventajas y desventajas.',
    explanation: 'El autor menciona tanto ventajas (intercambio) como desventajas (desigualdad, riesgo cultural).',
  },
];

export function ReadingLab() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const exercise = exercises[current];

  function handleSelect(option: string) {
    if (selected) return;
    setSelected(option);
    if (option === exercise.correct) setScore(score + 1);
  }

  function next() {
    if (current < exercises.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function reset() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / exercises.length) * 100);
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">📖 Comprensión Lectora</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-2">{score} de {exercises.length} correctas</p>
        </div>
        <button onClick={reset} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
          🔄 Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">📖 Comprensión Lectora</h1>
        <p className="text-sm text-ink-500 mt-1">Texto {current + 1} de {exercises.length}</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/esp-l1" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Comprensión Lectora →
        </Link>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        
        {/* Texte */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <p className="text-sm text-ink-700 leading-relaxed">{exercise.text}</p>
        </div>

        {/* Question */}
        <div>
          <p className="text-sm font-bold text-ink-900 mb-3">{exercise.question}</p>
          <div className="space-y-2">
            {exercise.options.map(option => (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                disabled={!!selected}
                className={`w-full text-left p-3 rounded-xl border-2 transition ${
                  selected === option
                    ? option === exercise.correct
                      ? 'bg-emerald-100 border-emerald-500'
                      : 'bg-red-100 border-red-500'
                    : selected
                      ? 'bg-slate-50 opacity-50 border-slate-200'
                      : 'bg-white border-slate-200 active:scale-[0.98]'
                }`}
              >
                <span className="text-sm text-ink-800">{option}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        {selected && (
          <div className={`p-4 rounded-xl text-sm ${selected === exercise.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
            <p className="font-bold mb-1">{selected === exercise.correct ? '✅ ¡Correcto!' : '❌ Incorrecto'}</p>
            <p>{exercise.explanation}</p>
          </div>
        )}

        {selected && (
          <button 
            onClick={next} 
            className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition"
          >
            {current < exercises.length - 1 ? 'Siguiente texto →' : 'Ver resultados'}
          </button>
        )}

      </div>
    </div>
  );
}