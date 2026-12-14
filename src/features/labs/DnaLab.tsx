import { useState } from 'react';
import { Link } from 'react-router-dom';

const sequences = [
  'ATGCGTAC',
  'GATTACA',
  'CCGTAATG',
  'TACGGATCC',
  'AGCTTAGCGA',
];

const QUIZ = [
  {
    question: '¿Con qué base nitrogenada se une la Adenina (A) en el ADN?',
    options: ['Citosina (C)', 'Guanina (G)', 'Timina (T)', 'Uracilo (U)'],
    correct: 2,
    explanation: 'La Adenina (A) siempre se une con la Timina (T) mediante 2 puentes de hidrógeno.',
  },
  {
    question: '¿Cuál es la cadena complementaria de C-G-A-T?',
    options: ['G-C-T-A', 'A-T-C-G', 'C-G-A-T', 'T-A-G-C'],
    correct: 0,
    explanation: 'C→G, G→C, A→T, T→A. La complementaria es G-C-T-A.',
  },
  {
    question: '¿Qué base reemplaza a la Timina en el ARN?',
    options: ['Adenina (A)', 'Uracilo (U)', 'Guanina (G)', 'Citosina (C)'],
    correct: 1,
    explanation: 'En el ARN, el Uracilo (U) reemplaza a la Timina (T).',
  },
  {
    question: '¿Cuántos puentes de hidrógeno unen a C y G?',
    options: ['1', '2', '3', '4'],
    correct: 2,
    explanation: 'C y G se unen con 3 puentes de hidrógeno (más fuerte que A-T que tiene 2).',
  },
  {
    question: 'Si el ADN tiene la secuencia A-T-G-C, ¿cuál es la del ARN mensajero?',
    options: ['T-A-C-G', 'U-A-C-G', 'A-T-G-C', 'U-A-G-C'],
    correct: 1,
    explanation: 'En la transcripción: A→U, T→A, G→C, C→G. Entonces ATGC → UACG.',
  },
];

export function DnaLab() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userSequence, setUserSequence] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [completed, setCompleted] = useState(0);

  const sequence = sequences[currentIndex];
  const pairs: Record<string, string> = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const correctComplement = sequence.split('').map((base) => pairs[base]).join('');
  const isCorrect = userSequence === correctComplement;

  function handleBaseClick(base: string) {
    if (submitted) return;
    setUserSequence((prev) => prev + base);
  }

  function handleBackspace() {
    setUserSequence((prev) => prev.slice(0, -1));
  }

  function handleSubmit() {
    setSubmitted(true);
    if (isCorrect) setCompleted((c) => c + 1);
  }

  function handleNext() {
    if (currentIndex < sequences.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserSequence('');
      setSubmitted(false);
    } else {
      setShowQuiz(true);
    }
  }

  function reset() {
    setUserSequence('');
    setSubmitted(false);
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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de ADN</h1>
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
        <h1 className="text-2xl font-bold text-ink-900">🧬 Transcripción de ADN</h1>
        <p className="text-sm text-ink-500 mt-1">Secuencia {currentIndex + 1} de {sequences.length}</p>
        <p className="text-xs text-emerald-600 font-bold mt-1">✅ Completadas: {completed}/{sequences.length}</p>
      </div>

      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
        <p className="text-sm text-blue-900 font-medium mb-1">💡 ¿No recuerdas las reglas?</p>
        <Link to="/leccion/bio-l5" className="text-sm font-bold text-blue-700 underline">
          Repasa la teoría aquí →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        {/* Cadena original */}
        <div className="text-center">
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Cadena original</p>
          <div className="flex justify-center gap-2 flex-wrap">
            {sequence.split('').map((base, i) => (
              <div key={i} className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-ink-700">
                {base}
              </div>
            ))}
          </div>
        </div>

        {/* Cadena complementaria */}
        <div className="text-center">
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Tu cadena complementaria</p>
          <div className="flex justify-center gap-2 flex-wrap">
            {sequence.split('').map((_, i) => {
              const userBase = userSequence[i];
              const correctBase = correctComplement[i];
              const isBaseCorrect = submitted && userBase === correctBase;
              const isBaseWrong = submitted && userBase !== correctBase;
              return (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold transition ${
                    isBaseCorrect ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300' :
                    isBaseWrong ? 'bg-red-100 text-red-700 border-2 border-red-300' :
                    userBase ? 'bg-slate-100 text-ink-700' : 'bg-slate-50 border-2 border-dashed border-slate-300'
                  }`}
                >
                  {userBase || ''}
                </div>
              );
            })}
          </div>
        </div>

        {/* Boutons de saisie */}
        {!submitted && (
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-2">
              {['A', 'T', 'C', 'G'].map((base) => (
                <button
                  key={base}
                  onClick={() => handleBaseClick(base)}
                  className="py-3 bg-slate-100 rounded-xl font-bold text-ink-900 active:bg-slate-200 transition"
                >
                  {base}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleBackspace}
                className="flex-1 py-3 bg-red-50 text-red-600 font-bold rounded-xl text-sm active:bg-red-100 transition"
              >
                ⌫ Borrar
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-xl text-sm active:bg-emerald-600 transition"
              >
                ✓ Verificar
              </button>
            </div>
          </div>
        )}

        {/* Message de validation */}
        {submitted && (
          <div className={`p-4 rounded-xl text-center font-bold ${isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
            {isCorrect ? (
              <p>🎉 ¡Excelente! La cadena complementaria es correcta.</p>
            ) : (
              <p>❌ Casi... La cadena correcta es <strong>{correctComplement}</strong>. Recuerda: A-T y C-G.</p>
            )}
            <div className="flex gap-2 mt-3">
              <button
                onClick={reset}
                className="flex-1 py-2 bg-white text-ink-900 font-bold rounded-lg text-sm border border-slate-200"
              >
                🔄 Reintentar
              </button>
              {isCorrect && (
                <button
                  onClick={handleNext}
                  className="flex-1 py-2 bg-emerald-500 text-white font-bold rounded-lg text-sm"
                >
                  {currentIndex < sequences.length - 1 ? 'Siguiente →' : '🎯 Hacer quiz'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Carnet */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider">📓 Reglas de complementariedad</h3>
          <ul className="text-sm text-ink-700 space-y-1 pl-4 list-disc">
            <li><strong>A</strong> (Adenina) se une con <strong>T</strong> (Timina).</li>
            <li><strong>C</strong> (Citosina) se une con <strong>G</strong> (Guanina).</li>
            <li>En el ARN, el <strong>Uracilo (U)</strong> reemplaza a la Timina.</li>
          </ul>
        </div>
      </div>

      {/* Bouton Pratiquer */}
      <Link
        to="/simulacro"
        className="block w-full py-3 bg-blue-500 text-white font-bold rounded-xl text-center active:bg-blue-600 transition"
      >
        📝 Practicar con preguntas
      </Link>
    </div>
  );
}