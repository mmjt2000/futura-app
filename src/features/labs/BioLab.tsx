import { useState } from 'react';
import { Link } from 'react-router-dom';

export function BioLab() {
  const [parent1, setParent1] = useState('Aa');
  const [parent2, setParent2] = useState('Aa');
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Génère les combinaisons du tableau de Punnett
  const alleles1 = parent1.split('');
  const alleles2 = parent2.split('');
  const grid = [
    [alleles1[0] + alleles2[0], alleles1[0] + alleles2[1]],
    [alleles1[1] + alleles2[0], alleles1[1] + alleles2[1]]
  ];

  // Compte les génotypes
  const counts = grid.flat().reduce((acc, val) => {
    const normalized = val.split('').sort().join('');
    acc[normalized] = (acc[normalized] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Quiz questions
  const quizQuestions = [
    {
      question: 'Si cruzas AA × aa, ¿qué porcentaje de descendencia será Aa?',
      options: ['0%', '50%', '100%', '25%'],
      correct: 2, // 100%
      explanation: 'Todos los descendientes reciben A de un padre y a del otro → 100% Aa.'
    },
    {
      question: 'Si cruzas Aa × Aa, ¿qué porcentaje mostrará el fenotipo recesivo?',
      options: ['0%', '25%', '50%', '75%'],
      correct: 1, // 25%
      explanation: 'Solo aa muestra el fenotipo recesivo → 1/4 = 25%.'
    },
    {
      question: '¿Qué genotipo es homocigoto dominante?',
      options: ['Aa', 'aa', 'AA', 'aA'],
      correct: 2, // AA
      explanation: 'Homocigoto = dos alelos iguales. Dominante = A. Entonces AA.'
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  function handleAnswer(index: number) {
    setSelectedAnswer(index);
    if (index === quizQuestions[currentQuestion].correct) {
      setQuizScore(quizScore + 1);
    }
  }

  function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowQuiz(false);
      alert(`¡Quiz completado! Puntuación: ${quizScore}/${quizQuestions.length}`);
    }
  }

  if (showQuiz) {
    const q = quizQuestions[currentQuestion];
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">
          ← Volver a laboratorios
        </Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🧬 Quiz de Genética</h1>
          <p className="text-sm text-ink-500 mt-1">
            Pregunta {currentQuestion + 1} de {quizQuestions.length}
          </p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
          <h2 className="font-bold text-ink-900">{q.question}</h2>
          <div className="space-y-3">
            {q.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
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
            <div className={`p-4 rounded-xl ${
              selectedAnswer === q.correct ? 'bg-emerald-50' : 'bg-red-50'
            }`}>
              <p className="font-bold mb-1">
                {selectedAnswer === q.correct ? '✅ Correcto' : '❌ Incorrecto'}
              </p>
              <p className="text-sm">{q.explanation}</p>
              <button
                onClick={nextQuestion}
                className="mt-3 w-full py-3 bg-emerald-500 text-white font-bold rounded-xl"
              >
                {currentQuestion < quizQuestions.length - 1 ? 'Siguiente pregunta' : 'Ver resultado'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">
        ← Volver a laboratorios
      </Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🧬 Genética y Punnett</h1>
        <p className="text-sm text-ink-500 mt-1">
          Cruza dos individuos y observa las proporciones.
        </p>
      </div>

      {/* Lien vers la leçon */}
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
        <p className="text-sm text-blue-900 font-medium mb-1">
          💡 ¿No recuerdas las leyes de Mendel?
        </p>
        <Link to="/leccion/bio-l2" className="text-sm font-bold text-blue-700 underline">
          Repasa la teoría aquí →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-ink-500 block mb-1">Padre 1</label>
            <select
              value={parent1}
              onChange={e => setParent1(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono"
            >
              <option value="AA">AA (Homocigoto Dominante)</option>
              <option value="Aa">Aa (Heterocigoto)</option>
              <option value="aa">aa (Homocigoto Recesivo)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-ink-500 block mb-1">Padre 2</label>
            <select
              value={parent2}
              onChange={e => setParent2(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono"
            >
              <option value="AA">AA (Homocigoto Dominante)</option>
              <option value="Aa">Aa (Heterocigoto)</option>
              <option value="aa">aa (Homocigoto Recesivo)</option>
            </select>
          </div>
        </div>

        {/* Tableau de Punnett */}
        <div className="flex justify-center pt-2">
          <div className="grid grid-cols-3 gap-1 w-full max-w-[280px]">
            <div className="aspect-square flex items-center justify-center bg-slate-100 rounded-lg font-bold text-ink-500 text-sm">
              P1 \ P2
            </div>
            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">
              {alleles2[0]}
            </div>
            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">
              {alleles2[1]}
            </div>
            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">
              {alleles1[0]}
            </div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">
              {grid[0][0]}
            </div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">
              {grid[0][1]}
            </div>
            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">
              {alleles1[1]}
            </div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">
              {grid[1][0]}
            </div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">
              {grid[1][1]}
            </div>
          </div>
        </div>

        {/* Résultats */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">
            Proporciones Genotípicas
          </h3>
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

        {/* Bouton Quiz */}
        <button
          onClick={() => setShowQuiz(true)}
          className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition"
        >
          🎯 Hacer quiz de genética
        </button>
      </div>

      {/* Lien vers questions */}
      <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 text-center">
        <p className="text-sm text-emerald-900 font-medium mb-1">
          🎯 ¿Listo para practicar?
        </p>
        <Link to="/simulacro" className="text-sm font-bold text-emerald-700 underline">
          Haz preguntas de genética →
        </Link>
      </div>
    </div>
  );
}