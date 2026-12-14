import { useState } from 'react';
import { Link } from 'react-router-dom';

const QUIZ = [
  {
    question: '¿Cuál es la fórmula de la Ley de Ohm?',
    options: ['I = V / R', 'I = V · R', 'I = R / V', 'I = V + R'],
    correct: 0,
    explanation: 'La Ley de Ohm establece que la corriente es igual al voltaje dividido por la resistencia: I = V / R.',
  },
  {
    question: 'Si el voltaje se duplica y la resistencia se mantiene constante, ¿qué pasa con la corriente?',
    options: ['Se reduce a la mitad', 'Se mantiene igual', 'Se duplica', 'Se cuadruplica'],
    correct: 2,
    explanation: 'I = V / R. Si V se duplica (2V), entonces I = 2V / R = 2I. La corriente se duplica.',
  },
  {
    question: 'Si la resistencia de un circuito se duplica y el voltaje se mantiene constante, ¿qué le sucede a la corriente eléctrica?',
    options: ['Se duplica', 'Se reduce a la mitad', 'Se mantiene igual', 'Se cuadruplica'],
    correct: 1,
    explanation: 'Por la Ley de Ohm (I = V/R), si R se duplica (2R), la corriente se convierte en V/(2R), es decir, se reduce a la mitad.',
  },
  {
    question: 'Un circuito tiene un voltaje de 24 V y una resistencia de 6 Ω. ¿Cuál es la corriente?',
    options: ['4 A', '144 A', '0.25 A', '30 A'],
    correct: 0,
    explanation: 'I = V / R = 24 / 6 = 4 A.',
  },
  {
    question: 'En un circuito en serie, ¿qué magnitud es la misma en todos los componentes?',
    options: ['El voltaje', 'La corriente', 'La resistencia', 'La potencia'],
    correct: 1,
    explanation: 'En un circuito en serie, la corriente es la misma en todos los componentes, porque solo hay un camino para los electrones.',
  },
  {
    question: 'En un circuito en paralelo, ¿qué magnitud es la misma en todas las ramas?',
    options: ['La corriente', 'La resistencia', 'El voltaje', 'La potencia'],
    correct: 2,
    explanation: 'En un circuito en paralelo, el voltaje es el mismo en todas las ramas, porque están conectadas a los mismos puntos de la fuente.',
  },
  {
    question: 'Si en un circuito en serie se funde una bombilla, ¿qué pasa con las demás?',
    options: ['Siguen funcionando normalmente', 'Se apagan todas, porque se interrumpe el circuito', 'Brillan más', 'Se queman también'],
    correct: 1,
    explanation: 'En un circuito en serie, si un componente falla, se interrumpe el único camino de la corriente, por lo que todo el circuito se apaga.',
  },
];

export function OhmLab() {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(4);
  const [circuitType, setCircuitType] = useState<'serie' | 'paralelo'>('serie');
  const [bulb1On, setBulb1On] = useState(true);
  const [bulb2On, setBulb2On] = useState(true);

  // État du quiz
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const current = voltage / resistance;
  const isCircuitOn = circuitType === 'serie' ? (bulb1On && bulb2On) : (bulb1On || bulb2On);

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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Electricidad</h1>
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
        <h1 className="text-2xl font-bold text-ink-900">⚡ Electricidad</h1>
        <p className="text-sm text-ink-500 mt-1">Ley de Ohm y tipos de circuitos.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/fis-l7" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Ley de Ohm →
        </Link>
      </div>

      {/* SECTION 1 : Ley de Ohm */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <h2 className="font-bold text-ink-900 text-sm flex items-center gap-2">🔋 Ley de Ohm</h2>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Voltaje (V)</span>
              <span className="font-bold text-red-600">{voltage} V</span>
            </div>
            <input type="range" min="1" max="24" value={voltage} onChange={e => setVoltage(Number(e.target.value))} className="w-full accent-red-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Resistencia (R)</span>
              <span className="font-bold text-amber-600">{resistance} Ω</span>
            </div>
            <input type="range" min="1" max="20" value={resistance} onChange={e => setResistance(Number(e.target.value))} className="w-full accent-amber-500" />
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
          <p className="text-xs font-bold text-blue-700 uppercase">Corriente (I)</p>
          <p className="text-3xl font-black text-blue-900">{current.toFixed(2)} A</p>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <div className="text-sm text-ink-700 font-mono">
            <p>I = V / R</p>
            <p>I = {voltage} V / {resistance} Ω</p>
            <p className="font-bold text-emerald-700">I = {current.toFixed(2)} A</p>
          </div>
        </div>
      </div>

      {/* SECTION 2 : Série vs Parallèle */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <h2 className="font-bold text-ink-900 text-sm flex items-center gap-2">🔌 Circuitos: Serie vs Paralelo</h2>
        <p className="text-xs text-ink-500">Toca las bombillas para simular que se funden.</p>

        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
          <button 
            onClick={() => setCircuitType('serie')} 
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${circuitType === 'serie' ? 'bg-white shadow-sm text-emerald-600' : 'text-ink-500'}`}
          >
            En Serie
          </button>
          <button 
            onClick={() => setCircuitType('paralelo')} 
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${circuitType === 'paralelo' ? 'bg-white shadow-sm text-emerald-600' : 'text-ink-500'}`}
          >
            En Paralelo
          </button>
        </div>

        <div className="relative h-40 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <svg width="100%" height="100%" viewBox="0 0 300 150">
            <line x1="30" y1="50" x2="30" y2="100" stroke="#ef4444" strokeWidth="4" />
            <text x="10" y="80" fontSize="12" fill="#ef4444" fontWeight="bold">V</text>

            {circuitType === 'serie' ? (
              <g>
                <polyline points="30,50 120,50 120,40 150,40 150,50 270,50 270,100 30,100" fill="none" stroke="#94a3b8" strokeWidth="3" />
                <circle cx="110" cy="50" r="12" fill={bulb1On && isCircuitOn ? '#fbbf24' : '#e2e8f0'} stroke="#d97706" strokeWidth="2" onClick={() => setBulb1On(!bulb1On)} className="cursor-pointer" />
                <text x="110" y="54" fontSize="10" fill="#000" fontWeight="bold" textAnchor="middle">1</text>
                <circle cx="190" cy="50" r="12" fill={bulb2On && isCircuitOn ? '#fbbf24' : '#e2e8f0'} stroke="#d97706" strokeWidth="2" onClick={() => setBulb2On(!bulb2On)} className="cursor-pointer" />
                <text x="190" y="54" fontSize="10" fill="#000" fontWeight="bold" textAnchor="middle">2</text>
              </g>
            ) : (
              <g>
                <polyline points="30,50 100,50 100,30 200,30 200,50 270,50 270,100 200,100 200,70 100,70 100,100 30,100" fill="none" stroke="#94a3b8" strokeWidth="3" />
                <circle cx="150" cy="30" r="12" fill={bulb1On && isCircuitOn ? '#fbbf24' : '#e2e8f0'} stroke="#d97706" strokeWidth="2" onClick={() => setBulb1On(!bulb1On)} className="cursor-pointer" />
                <text x="150" y="34" fontSize="10" fill="#000" fontWeight="bold" textAnchor="middle">1</text>
                <circle cx="150" cy="70" r="12" fill={bulb2On && isCircuitOn ? '#fbbf24' : '#e2e8f0'} stroke="#d97706" strokeWidth="2" onClick={() => setBulb2On(!bulb2On)} className="cursor-pointer" />
                <text x="150" y="74" fontSize="10" fill="#000" fontWeight="bold" textAnchor="middle">2</text>
              </g>
            )}
          </svg>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm">
          <p className="font-bold text-ink-900 mb-1">
            {circuitType === 'serie' ? 'Circuito en serie' : 'Circuito en paralelo'}
          </p>
          <p className="text-ink-600">
            {circuitType === 'serie' 
              ? 'Si una sola bombilla se funde, todo el circuito se apaga, porque la corriente no puede pasar. La corriente es la misma en todo el circuito.'
              : 'Si una bombilla se funde, la otra sigue encendida, porque la corriente puede pasar por la otra rama. El voltaje es el mismo en cada rama.'
            }
          </p>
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