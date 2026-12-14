import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Card {
  id: number;
  text: string;
  type: 'derecho' | 'obligacion';
}

const cards: Card[] = [
  { id: 1, text: 'Recibir educación gratuita y laica', type: 'derecho' },
  { id: 2, text: 'Respetar las leyes y normas', type: 'obligacion' },
  { id: 3, text: 'Tener acceso a la salud', type: 'derecho' },
  { id: 4, text: 'Cuidar el medio ambiente', type: 'obligacion' },
  { id: 5, text: 'Expresar libremente tus opiniones', type: 'derecho' },
  { id: 6, text: 'Pagar impuestos', type: 'obligacion' },
  { id: 7, text: 'Ser tratado con dignidad y respeto', type: 'derecho' },
  { id: 8, text: 'Participar en la comunidad', type: 'obligacion' },
  { id: 9, text: 'Tener una nacionalidad', type: 'derecho' },
  { id: 10, text: 'Cuidar los recursos públicos', type: 'obligacion' },
  { id: 11, text: 'Recibir protección contra el maltrato', type: 'derecho' },
  { id: 12, text: 'Tener un nombre y una identidad', type: 'derecho' },
  { id: 13, text: 'Respetar los derechos de los demás', type: 'obligacion' },
  { id: 14, text: 'Asistir a la escuela', type: 'obligacion' },
  { id: 15, text: 'Respetar las señales de tránsito', type: 'obligacion' },
  { id: 16, text: 'Cuidar el patrimonio cultural', type: 'obligacion' },
  { id: 17, text: 'Denunciar actos de corrupción', type: 'obligacion' },
  { id: 18, text: 'Respetar la diversidad cultural', type: 'obligacion' },
  { id: 19, text: 'Cumplir con las tareas escolares', type: 'obligacion' },
  { id: 20, text: 'Ser solidario con los demás', type: 'obligacion' },
  { id: 21, text: 'Tener libertad de religión', type: 'derecho' },
  { id: 22, text: 'Votar en elecciones (al ser mayor de edad)', type: 'derecho' },
  { id: 23, text: 'Acceder a la justicia', type: 'derecho' },
  { id: 24, text: 'Participar en la vida cultural', type: 'derecho' },
  { id: 25, text: 'Tener una vivienda digna', type: 'derecho' },
];

const QUIZ = [
  {
    question: '¿Qué es un derecho humano?',
    options: [
      'Una regla de tránsito',
      'Una garantía inherente a todas las personas',
      'Un premio por buen comportamiento',
      'Una ley que solo aplica a adultos',
    ],
    correct: 1,
    explanation: 'Los derechos humanos son universales e inalienables, inherentes a todas las personas.',
  },
  {
    question: '¿Qué derecho se ejerce al asistir a la escuela?',
    options: ['Derecho a la salud', 'Derecho a la educación', 'Derecho al trabajo', 'Derecho a la vivienda'],
    correct: 1,
    explanation: 'La educación es un derecho fundamental reconocido en la Constitución.',
  },
  {
    question: '¿Cuál es una responsabilidad del adolescente?',
    options: ['Exigir sin cumplir', 'Respetar a los demás y cumplir las normas', 'No hacer tareas', 'Votar en elecciones'],
    correct: 1,
    explanation: 'Los derechos van acompañados de responsabilidades, como respetar a los demás y cumplir las normas.',
  },
  {
    question: '¿Qué documento establece los derechos en México?',
    options: ['La Constitución Política', 'El código penal', 'Un contrato', 'El acta de nacimiento'],
    correct: 0,
    explanation: 'La Constitución Política de los Estados Unidos Mexicanos garantiza los derechos fundamentales.',
  },
  {
    question: '¿Por qué se dice que los derechos son interdependientes?',
    options: [
      'Porque unos valen más que otros',
      'Porque el cumplimiento de uno facilita el de otros',
      'Porque solo aplican en la escuela',
      'Porque son opcionales',
    ],
    correct: 1,
    explanation: 'Por ejemplo, sin educación difícilmente se ejerce el derecho al trabajo.',
  },
  {
    question: '¿Qué es la equidad de género?',
    options: [
      'Que hombres y mujeres sean idénticos',
      'La justicia en el trato de mujeres y hombres, considerando sus necesidades específicas',
      'Que solo las mujeres tengan derechos',
      'Un sistema económico',
    ],
    correct: 1,
    explanation: 'La equidad de género busca compensar las desventajas históricas para lograr una igualdad real de oportunidades.',
  },
  {
    question: '¿Cuál de las siguientes es una acción que promueve la equidad de género en la escuela?',
    options: [
      'Asignar tareas de limpieza solo a las niñas',
      'Fomentar que tanto niños como niñas participen en todas las materias y deportes por igual',
      'Crear grupos separados por sexo para todas las actividades',
      'Ignorar los comentarios sexistas',
    ],
    correct: 1,
    explanation: 'Romper con los estereotipos de género permite que todos los estudiantes desarrollen sus capacidades sin limitaciones impuestas.',
  },
];

export function RightsLab() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  // État du quiz
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const card = cards[current];

  function handleSelect(choice: 'derecho' | 'obligacion') {
    if (selected) return;
    setSelected(choice);
    if (choice === card.type) setScore(score + 1);
  }

  function next() {
    if (current < cards.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function reset() {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  }

  function handleQuizAnswer(index: number) {
    setSelectedAnswer(index);
    if (index === QUIZ[quizIndex].correct) setQuizScore((s) => s + 1);
  }

  function nextQuizQuestion() {
    if (quizIndex < QUIZ.length - 1) {
      setQuizIndex(quizIndex + 1);
      setSelectedAnswer(null);
    } else {
      setShowQuiz(false);
      setQuizIndex(0);
      setQuizScore(0);
    }
  }

  // ===== MODE QUIZ =====
  if (showQuiz) {
    const q = QUIZ[quizIndex];
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Cívica</h1>
          <p className="text-sm text-ink-500 mt-1">Pregunta {quizIndex + 1} de {QUIZ.length}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
          <h2 className="font-bold text-ink-900">{q.question}</h2>
          <div className="space-y-3">
            {q.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleQuizAnswer(index)}
                disabled={selectedAnswer !== null}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedAnswer === index
                    ? index === q.correct
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-red-500 bg-red-50'
                    : 'border-slate-200 bg-white hover:border-emerald-300'
                }`}
              >
                <span className="font-medium">{option}</span>
              </button>
            ))}
          </div>
          {selectedAnswer !== null && (
            <div className={`p-4 rounded-xl ${selectedAnswer === q.correct ? 'bg-emerald-50' : 'bg-red-50'}`}>
              <p className="font-bold mb-1">{selectedAnswer === q.correct ? '✅ Correcto' : '❌ Incorrecto'}</p>
              <p className="text-sm">{q.explanation}</p>
              <button
                onClick={nextQuizQuestion}
                className="mt-3 w-full py-3 bg-emerald-500 text-white font-bold rounded-xl"
              >
                {quizIndex < QUIZ.length - 1 ? 'Siguiente pregunta →' : 'Ver resultado final'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ===== MODE RÉSULTATS =====
  if (finished) {
    const pct = Math.round((score / cards.length) * 100);
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">⚖️ Derechos y Obligaciones</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-2">{score} de {cards.length} correctas</p>
        </div>
        <button onClick={reset} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl">
          🔄 Intentar de nuevo
        </button>
      </div>
    );
  }

  // ===== MODE LAB =====
  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>

      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">⚖️ Derechos y Obligaciones</h1>
        <p className="text-sm text-ink-500 mt-1">Tarjeta {current + 1} de {cards.length}</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/civ-l1" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Derechos →
        </Link>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6 min-h-[200px] flex flex-col justify-center items-center">
        <p className="text-lg font-semibold text-ink-900 text-center">{card.text}</p>

        <div className="flex gap-4 w-full">
          <button
            onClick={() => handleSelect('derecho')}
            disabled={!!selected}
            className={`flex-1 py-4 rounded-xl font-bold text-lg transition ${
              selected === 'derecho'
                ? card.type === 'derecho'
                  ? 'bg-emerald-100 border-2 border-emerald-500 text-emerald-800'
                  : 'bg-red-100 border-2 border-red-500 text-red-800'
                : selected
                ? 'bg-slate-50 opacity-50'
                : 'bg-blue-50 text-blue-700 border-2 border-blue-100 active:scale-95'
            }`}
          >
            Derecho
          </button>
          <button
            onClick={() => handleSelect('obligacion')}
            disabled={!!selected}
            className={`flex-1 py-4 rounded-xl font-bold text-lg transition ${
              selected === 'obligacion'
                ? card.type === 'obligacion'
                  ? 'bg-emerald-100 border-2 border-emerald-500 text-emerald-800'
                  : 'bg-red-100 border-2 border-red-500 text-red-800'
                : selected
                ? 'bg-slate-50 opacity-50'
                : 'bg-amber-50 text-amber-700 border-2 border-amber-100 active:scale-95'
            }`}
          >
            Obligación
          </button>
        </div>
      </div>

      {selected && (
        <div className={`p-4 rounded-xl text-center font-bold ${selected === card.type ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
          {selected === card.type ? '✅ ¡Correcto!' : `❌ Incorrecto. Era una ${card.type}.`}
        </div>
      )}

      {selected && (
        <button onClick={next} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
          {current < cards.length - 1 ? 'Siguiente tarjeta →' : 'Ver resultados'}
        </button>
      )}

      {/* BOUTONS QUIZ + PRATIQUER */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setShowQuiz(true)}
          className="py-3 bg-amber-500 text-white font-bold rounded-xl active:bg-amber-600 transition"
        >
          🎯 Hacer quiz
        </button>
        <Link
          to="/simulacro"
          className="py-3 bg-blue-500 text-white font-bold rounded-xl text-center active:bg-blue-600 transition"
        >
          📝 Practicar
        </Link>
      </div>
    </div>
  );
}