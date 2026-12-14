import { useState } from 'react';
import { Link } from 'react-router-dom';

const QUIZ = [
  {
    question: '¿Qué es un alelo dominante?',
    options: [
      'El que solo se expresa si hay dos copias',
      'El que se expresa siempre que está presente',
      'El que nunca se expresa',
      'El que determina el sexo',
    ],
    correct: 1,
    explanation: 'El alelo dominante se expresa siempre, incluso si solo hay una copia.',
  },
  {
    question: 'Si un individuo tiene el genotipo Aa, ¿cómo se le llama?',
    options: ['Homocigoto dominante', 'Homocigoto recesivo', 'Heterocigoto', 'Gen dominante'],
    correct: 2,
    explanation: 'Aa tiene dos alelos diferentes, por lo que es heterocigoto.',
  },
  {
    question: 'En un cruce Aa × Aa, ¿cuál es la proporción de individuos con fenotipo recesivo?',
    options: ['1/4', '1/2', '3/4', '0'],
    correct: 0,
    explanation: 'El cuadro de Punnett da: AA, Aa, Aa, aa. Solo "aa" muestra el fenotipo recesivo, por lo que es 1/4.',
  },
  {
    question: '¿Qué diferencia hay entre genotipo y fenotipo?',
    options: [
      'El genotipo es la combinación de alelos; el fenotipo es la característica observable.',
      'El genotipo es la característica observable; el fenotipo es la combinación de alelos.',
      'Son lo mismo.',
      'El genotipo solo se refiere al sexo.',
    ],
    correct: 0,
    explanation: 'El genotipo es la información genética (letras) y el fenotipo es lo que se ve (característica).',
  },
  {
    question: 'Si una planta heterocigota (Aa) se cruza con una homocigota recesiva (aa), ¿qué proporción de la descendencia será heterocigota?',
    options: ['0%', '25%', '50%', '100%'],
    correct: 2,
    explanation: 'Cruce Aa × aa → Aa, Aa, aa, aa. Dos de cuatro son Aa (heterocigotos), es decir, 50%.',
  },
  {
    question: '¿Quién es considerado el padre de la genética?',
    options: ['Charles Darwin', 'Gregor Mendel', 'Louis Pasteur', 'Robert Hooke'],
    correct: 1,
    explanation: 'Gregor Mendel, con sus experimentos con guisantes, descubrió las leyes de la herencia genética.',
  },
  {
    question: 'Si dos individuos homocigotos dominantes (AA × AA) se cruzan, ¿qué genotipo tendrá toda la descendencia?',
    options: ['AA', 'Aa', 'aa', '50% AA, 50% Aa'],
    correct: 0,
    explanation: 'Cruce AA × AA → todos los descendientes reciben un alelo A de cada padre, por lo que son AA.',
  },
];

export function PunnettLab() {
  const [parent1, setParent1] = useState('Aa');
  const [parent2, setParent2] = useState('Aa');

  // État du quiz
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const alleles1 = parent1.split('');
  const alleles2 = parent2.split('');

  const grid = [
    [alleles1[0] + alleles2[0], alleles1[0] + alleles2[1]],
    [alleles1[1] + alleles2[0], alleles1[1] + alleles2[1]],
  ];

  const counts = grid.flat().reduce((acc, val) => {
    const normalized = val.split('').sort().join('');
    acc[normalized] = (acc[normalized] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Genética</h1>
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

  // ===== MODE LAB =====
  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🧬 Genética y Punnett</h1>
        <p className="text-sm text-ink-500 mt-1">Cruza dos individuos y observa las proporciones.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/bio-l2" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Genética →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-ink-500 block mb-1">Padre 1</label>
            <select value={parent1} onChange={(e) => setParent1(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono">
              <option value="AA">AA (Homocigoto Dominante)</option>
              <option value="Aa">Aa (Heterocigoto)</option>
              <option value="aa">aa (Homocigoto Recesivo)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-ink-500 block mb-1">Padre 2</label>
            <select value={parent2} onChange={(e) => setParent2(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono">
              <option value="AA">AA (Homocigoto Dominante)</option>
              <option value="Aa">Aa (Heterocigoto)</option>
              <option value="aa">aa (Homocigoto Recesivo)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <div className="grid grid-cols-3 gap-1 w-full max-w-[280px]">
            <div className="aspect-square flex items-center justify-center bg-slate-100 rounded-lg font-bold text-ink-500 text-sm">P1 \ P2</div>
            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">{alleles2[0]}</div>
            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">{alleles2[1]}</div>

            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">{alleles1[0]}</div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">{grid[0][0]}</div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">{grid[0][1]}</div>

            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">{alleles1[1]}</div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">{grid[1][0]}</div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">{grid[1][1]}</div>
          </div>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Proporciones Genotípicas</h3>
          {Object.entries(counts).map(([genotipo, count]) => (
            <div key={genotipo} className="flex items-center justify-between text-sm">
              <span className="font-mono font-bold text-ink-900">{genotipo}</span>
              <div className="flex items-center gap-2">
                <span className="text-ink-500">{count}/4</span>
                <span className="font-bold text-emerald-600">{(count / 4) * 100}%</span>
              </div>
            </div>
          ))}
        </div>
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