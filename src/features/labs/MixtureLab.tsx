import { useState } from 'react';
import { Link } from 'react-router-dom';

interface MixtureChallenge {
  id: number;
  mixture: string;
  description: string;
  methods: string[];
  correct: string;
  explanation: string;
}

const challenges: MixtureChallenge[] = [
  {
    id: 1,
    mixture: 'Agua y arena',
    description: 'Tienes un vaso con agua y arena. La arena no se disuelve.',
    methods: ['Filtración', 'Destilación', 'Imantación', 'Evaporación'],
    correct: 'Filtración',
    explanation: 'La filtración separa un sólido insoluble (arena) de un líquido (agua) usando un filtro.',
  },
  {
    id: 2,
    mixture: 'Agua y sal',
    description: 'Tienes agua con sal disuelta. Quieres recuperar la sal.',
    methods: ['Filtración', 'Destilación', 'Evaporación', 'Decantación'],
    correct: 'Evaporación',
    explanation: 'La evaporación elimina el agua (líquido) y deja la sal (sólido) en el recipiente.',
  },
  {
    id: 3,
    mixture: 'Agua y aceite',
    description: 'Tienes una mezcla de agua y aceite. No se mezclan y forman dos capas.',
    methods: ['Filtración', 'Destilación', 'Decantación', 'Imantación'],
    correct: 'Decantación',
    explanation: 'La decantación separa líquidos de diferente densidad, como el agua y el aceite, dejando reposar.',
  },
  {
    id: 4,
    mixture: 'Agua y alcohol',
    description: 'Tienes una mezcla de agua y alcohol. Ambos son líquidos miscibles.',
    methods: ['Filtración', 'Destilación', 'Decantación', 'Imantación'],
    correct: 'Destilación',
    explanation: 'La destilación separa líquidos con diferentes puntos de ebullición (el alcohol hierve a 78°C, el agua a 100°C).',
  },
  {
    id: 5,
    mixture: 'Limaduras de hierro y arena',
    description: 'Tienes una mezcla de limaduras de hierro y arena.',
    methods: ['Filtración', 'Destilación', 'Imantación', 'Evaporación'],
    correct: 'Imantación',
    explanation: 'La imantación usa un imán para atraer el hierro (material magnético) y separarlo de la arena.',
  },
  {
    id: 6,
    mixture: 'Tinta de colores',
    description: 'Tienes tinta negra que en realidad contiene varios colores mezclados.',
    methods: ['Filtración', 'Cromatografía', 'Destilación', 'Imantación'],
    correct: 'Cromatografía',
    explanation: 'La cromatografía separa los componentes de una mezcla según su velocidad de desplazamiento en un medio.',
  },
  {
    id: 7,
    mixture: 'Aceite y agua con sal',
    description: 'Tienes una mezcla de aceite, agua y sal disuelta.',
    methods: ['Decantación y evaporación', 'Filtración', 'Imantación', 'Cromatografía'],
    correct: 'Decantación y evaporación',
    explanation: 'Primero se separa el aceite del agua por decantación, luego se evapora el agua para recuperar la sal.',
  },
  {
    id: 8,
    mixture: 'Arena y agua con sal',
    description: 'Tienes una mezcla de arena, agua y sal disuelta.',
    methods: ['Filtración y evaporación', 'Decantación', 'Imantación', 'Destilación'],
    correct: 'Filtración y evaporación',
    explanation: 'Primero se filtra la arena, luego se evapora el agua para recuperar la sal.',
  },
];

const QUIZ = [
  {
    question: '¿Qué método se usa para separar arena y agua?',
    options: ['Destilación', 'Filtración', 'Imantación', 'Evaporación'],
    correct: 1,
    explanation: 'La filtración separa un sólido insoluble (arena) de un líquido (agua) usando un filtro.',
  },
  {
    question: '¿Qué método se usa para separar agua y alcohol?',
    options: ['Filtración', 'Destilación', 'Decantación', 'Imantación'],
    correct: 1,
    explanation: 'La destilación separa líquidos con diferentes puntos de ebullición, como el agua y el alcohol.',
  },
  {
    question: '¿Qué método usarías para separar limaduras de hierro de arena?',
    options: ['Filtración', 'Destilación', 'Imantación', 'Evaporación'],
    correct: 2,
    explanation: 'La imantación usa un imán para separar materiales magnéticos (hierro) de no magnéticos (arena).',
  },
  {
    question: '¿Qué método se usa para recuperar la sal del agua salada?',
    options: ['Filtración', 'Evaporación', 'Decantación', 'Cromatografía'],
    correct: 1,
    explanation: 'La evaporación elimina el agua y deja la sal sólida en el recipiente.',
  },
  {
    question: '¿Qué método se usa para separar agua y aceite?',
    options: ['Filtración', 'Destilación', 'Decantación', 'Imantación'],
    correct: 2,
    explanation: 'La decantación separa líquidos de diferente densidad, como el agua y el aceite.',
  },
  {
    question: '¿Qué método separa los colores de una tinta?',
    options: ['Filtración', 'Destilación', 'Cromatografía', 'Imantación'],
    correct: 2,
    explanation: 'La cromatografía separa los componentes de una mezcla según su velocidad de desplazamiento en un medio.',
  },
  {
    question: '¿Cuál de los siguientes es un cambio físico?',
    options: ['Quemar madera', 'Fundir hielo', 'Oxidar hierro', 'Cocinar un huevo'],
    correct: 1,
    explanation: 'Fundir hielo es un cambio de estado (sólido a líquido) que no altera la composición química del agua.',
  },
];

export function MixtureLab() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // État du quiz
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const challenge = challenges[current];

  function handleSelect(method: string) {
    if (selected) return;
    setSelected(method);
    if (method === challenge.correct) setScore(score + 1);
  }

  function next() {
    if (current < challenges.length - 1) {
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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Mezclas</h1>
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

  // ===== MODE RÉSULTATS DU LABO =====
  if (finished) {
    const pct = Math.round((score / challenges.length) * 100);
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🧪 Separación de Mezclas</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-2">{score} de {challenges.length} correctas</p>
        </div>
        <button onClick={reset} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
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
        <h1 className="text-2xl font-bold text-ink-900">🧪 Separación de Mezclas</h1>
        <p className="text-sm text-ink-500 mt-1">Reto {current + 1} de {challenges.length}</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/qui-l7" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Conservación de la Masa y Separación →
        </Link>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Mezcla</p>
          <p className="text-lg font-bold text-ink-900 mb-1">{challenge.mixture}</p>
          <p className="text-sm text-ink-600">{challenge.description}</p>
        </div>

        <div>
          <p className="text-sm font-bold text-ink-900 mb-3">¿Qué método usarías para separarla?</p>
          <div className="grid grid-cols-2 gap-2">
            {challenge.methods.map((method) => (
              <button
                key={method}
                onClick={() => handleSelect(method)}
                disabled={!!selected}
                className={`p-3 rounded-xl border-2 text-sm font-medium transition ${
                  selected === method
                    ? method === challenge.correct
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                      : 'bg-red-100 border-red-500 text-red-800'
                    : selected
                    ? 'bg-slate-50 opacity-50 border-slate-200'
                    : 'bg-white border-slate-200 active:scale-[0.98]'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {selected && (
          <div className={`p-4 rounded-xl text-sm ${selected === challenge.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
            <p className="font-bold mb-1">{selected === challenge.correct ? '✅ ¡Correcto!' : '❌ Incorrecto'}</p>
            <p>{challenge.explanation}</p>
          </div>
        )}

        {selected && (
          <button
            onClick={next}
            className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition"
          >
            {current < challenges.length - 1 ? 'Siguiente reto →' : 'Ver resultados'}
          </button>
        )}
      </div>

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