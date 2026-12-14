import { useState } from 'react';
import { Link } from 'react-router-dom';
import { elementFamilies, type ChemicalElement } from '../../data/chemistry';

const QUIZ = [
  {
    question: '¿Cuál es el símbolo químico del Oro?',
    options: ['Or', 'Ag', 'Au', 'Fe'],
    correct: 2,
    explanation: 'El símbolo del Oro proviene del latín "Aurum", por lo que su símbolo es Au.',
  },
  {
    question: '¿Cuál es el símbolo químico del Sodio?',
    options: ['So', 'Na', 'Sd', 'Sn'],
    correct: 1,
    explanation: 'El símbolo del Sodio proviene del latín "Natrium", por lo que su símbolo es Na.',
  },
  {
    question: '¿A qué familia pertenecen los elementos del grupo 1 de la tabla periódica?',
    options: ['Gases nobles', 'Metales alcalinos', 'Halógenos', 'Metales de transición'],
    correct: 1,
    explanation: 'Los elementos del grupo 1 (Li, Na, K, etc.) son los metales alcalinos.',
  },
  {
    question: '¿Qué característica tienen los gases nobles?',
    options: [
      'Son muy reactivos',
      'Tienen su capa de valencia completa y son estables',
      'Son metales',
      'Forman iones positivos fácilmente',
    ],
    correct: 1,
    explanation: 'Los gases nobles (He, Ne, Ar, etc.) tienen su capa de valencia completa, por lo que son muy estables y poco reactivos.',
  },
  {
    question: '¿Qué tendencia tienen los metales en las reacciones químicas?',
    options: ['Ganar electrones', 'Donar electrones', 'Compartir electrones', 'No reaccionan'],
    correct: 1,
    explanation: 'Los metales tienden a donar electrones para formar iones positivos (cationes).',
  },
  {
    question: '¿Qué elemento es un metaloide?',
    options: ['Hierro (Fe)', 'Oxígeno (O)', 'Silicio (Si)', 'Helio (He)'],
    correct: 2,
    explanation: 'El Silicio (Si) es un metaloide, con propiedades intermedias entre metales y no metales.',
  },
  {
    question: '¿Cuál es la fórmula del agua?',
    options: ['CO₂', 'H₂O', 'NaCl', 'O₂'],
    correct: 1,
    explanation: 'El agua está formada por dos átomos de hidrógeno y uno de oxígeno: H₂O.',
  },
];

export function ChemLab() {
  const [selected, setSelected] = useState<ChemicalElement | null>(null);

  // État du quiz
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Química</h1>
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
        <h1 className="text-2xl font-bold text-ink-900">⚛️ Familias de Elementos</h1>
        <p className="text-sm text-ink-500 mt-1">Toca un elemento para ver su tendencia.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/qui-l2" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Estructura Atómica →
        </Link>
      </div>

      <div className="space-y-4">
        {elementFamilies.map((family) => (
          <div key={family.id} className={`rounded-2xl p-4 border ${family.bg} ${family.border}`}>
            <h2 className={`text-sm font-bold uppercase tracking-wider mb-3 ${family.color}`}>
              {family.name}
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {family.elements.map((el) => (
                <button
                  key={el.sym}
                  onClick={() => setSelected(el)}
                  className="aspect-square bg-white rounded-xl flex flex-col items-center justify-center shadow-sm border border-white/50 active:scale-90 transition-all"
                >
                  <span className={`text-2xl font-black ${family.color}`}>{el.sym}</span>
                  <span className="text-[10px] font-bold text-ink-500 mt-1">{el.num}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DÉTAIL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-5xl font-black text-ink-900 leading-none">{selected.sym}</h2>
                <p className="text-lg font-bold text-ink-700 mt-1">{selected.name}</p>
                <p className="text-xs text-ink-500 font-mono">Z = {selected.num}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="bg-slate-100 hover:bg-slate-200 p-2 rounded-full text-ink-500 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-ink-500 font-medium">Electrones de valencia:</span>
                <span className="font-bold text-ink-900">{selected.valence}</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${(selected.valence / 8) * 100}%` }}
                />
              </div>
            </div>

            <div
              className={`p-4 rounded-2xl border ${
                selected.type === 'metal'
                  ? 'bg-red-50 border-red-100 text-red-900'
                  : selected.type === 'noble'
                  ? 'bg-purple-50 border-purple-100 text-purple-900'
                  : 'bg-blue-50 border-blue-100 text-blue-900'
              }`}
            >
              <p className="font-bold text-xs uppercase tracking-wider mb-1 opacity-70">Tendencia</p>
              <p className="font-semibold">
                {selected.type === 'metal'
                  ? 'Dona electrones (forma iones positivos).'
                  : selected.type === 'noble'
                  ? 'Es estable, no reacciona.'
                  : 'Recibe electrones (forma iones negativos).'}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-xs text-ink-600 leading-relaxed">{selected.info}</p>
            </div>
          </div>
        </div>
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