import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const QUIZ = [
  {
    question: '¿Qué componente del peso actúa a lo largo del plano inclinado?',
    options: ['La fuerza normal', 'La fuerza paralela', 'La fuerza centrípeta', 'La fuerza de rozamiento'],
    correct: 1,
    explanation: 'La fuerza paralela (F∥ = P·senθ) es la componente que actúa a lo largo del plano.',
  },
  {
    question: '¿Cuál es la fórmula de la fuerza normal en un plano inclinado?',
    options: ['N = P · sen(θ)', 'N = P · cos(θ)', 'N = P · tan(θ)', 'N = P + θ'],
    correct: 1,
    explanation: 'La fuerza normal es perpendicular al plano: N = P · cos(θ).',
  },
  {
    question: 'Si el ángulo aumenta, ¿qué pasa con la fuerza normal?',
    options: ['Aumenta', 'Disminuye', 'Se mantiene igual', 'Se vuelve cero'],
    correct: 1,
    explanation: 'N = P·cos(θ). A mayor ángulo, el coseno disminuye, así que la normal disminuye.',
  },
  {
    question: 'Un objeto de 2 kg en un plano de 30°. ¿Cuál es la fuerza paralela? (g = 9.8)',
    options: ['9.8 N', '19.6 N', '4.9 N', '17.0 N'],
    correct: 0,
    explanation: 'P = 2 × 9.8 = 19.6 N. F∥ = 19.6 × sen(30°) = 19.6 × 0.5 = 9.8 N.',
  },
  {
    question: 'Si la masa se duplica (sin fricción), ¿qué pasa con la aceleración?',
    options: ['Se duplica', 'Se reduce a la mitad', 'Se mantiene igual', 'Se cuadruplica'],
    correct: 2,
    explanation: 'a = g·sen(θ). La masa se cancela, así que la aceleración no depende de la masa.',
  },
];

export function PhysLab() {
  const [angle, setAngle] = useState(30);
  const [mass, setMass] = useState(2);
  const [progress, setProgress] = useState(0); // 0 = sommet, 100 = bas
  const [isRolling, setIsRolling] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const g = 9.8;
  const weight = mass * g;
  const angleRad = (angle * Math.PI) / 180;
  const parallelForce = weight * Math.sin(angleRad);
  const normalForce = weight * Math.cos(angleRad);
  const acceleration = g * Math.sin(angleRad);

  useEffect(() => {
    if (!isRolling) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setIsRolling(false);
          return 100;
        }
        return p + acceleration * 0.6;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isRolling, acceleration]);

  function startRoll() {
    setProgress(0);
    setIsRolling(true);
  }
  function reset() {
    setProgress(0);
    setIsRolling(false);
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

  // ===== GÉOMÉTRIE : l'hypoténuse tourne autour du sommet de l'angle (bas-gauche) =====
  const P = { x: 60, y: 170 };   // sommet de l'angle θ (bas-gauche)
  const L = 180;                 // longueur fixe de l'hypoténuse
  const apex = {                 // sommet haut-droite (départ de la bille)
    x: P.x + L * Math.cos(angleRad),
    y: P.y - L * Math.sin(angleRad),
  };
  const right = { x: apex.x, y: P.y }; // angle droit (bas-droite)

  // Bille sur l'hypoténuse : part du sommet (apex) → va vers P
  const t = progress / 100;
  const ballX = apex.x + (P.x - apex.x) * t;
  const ballY = apex.y + (P.y - apex.y) * t;

  // Arc de l'angle
  const r = 35;
  const arcStart = { x: P.x + r, y: P.y };
  const arcEnd = { x: P.x + r * Math.cos(angleRad), y: P.y - r * Math.sin(angleRad) };

  // ===== MODE QUIZ =====
  if (showQuiz) {
    const q = QUIZ[quizIndex];
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Plano Inclinado</h1>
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
        <h1 className="text-2xl font-bold text-ink-900">📐 Plano Inclinado</h1>
        <p className="text-sm text-ink-500 mt-1">Observa las fuerzas y la aceleración.</p>
      </div>

      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
        <p className="text-sm text-blue-900 font-medium mb-1">💡 ¿No recuerdas las fórmulas?</p>
        <Link to="/leccion/fis-l6" className="text-sm font-bold text-blue-700 underline">
          Repasa la teoría aquí →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        {/* VISUEL : triangle + bille sur l'hypoténuse */}
        <div className="relative h-56 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet">
            {/* Sol */}
            <line x1="20" y1={P.y} x2="300" y2={P.y} stroke="#94a3b8" strokeWidth="2" />
            {/* Triangle dynamique */}
            <polygon
              points={`${P.x},${P.y} ${right.x},${right.y} ${apex.x},${apex.y}`}
              fill="#e2e8f0"
              stroke="#64748b"
              strokeWidth="2"
            />
            {/* Arc de l'angle */}
            <path
              d={`M ${arcStart.x} ${arcStart.y} A ${r} ${r} 0 0 0 ${arcEnd.x} ${arcEnd.y}`}
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
            />
            <text x={P.x + r + 6} y={P.y - 10} fontSize="14" fill="#10b981" fontWeight="bold">{angle}°</text>
            {/* Bille sur l'hypoténuse */}
            <circle cx={ballX} cy={ballY} r="12" fill="#10b981" stroke="#fff" strokeWidth="3" />
            <text x={ballX} y={ballY + 4} textAnchor="middle" fontSize="10" fill="#fff" fontWeight="bold">m</text>
          </svg>
        </div>

        {/* CONTRÔLES */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Ángulo de inclinación</span>
              <span className="font-bold text-emerald-600">{angle}°</span>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              value={angle}
              onChange={(e) => { setAngle(Number(e.target.value)); reset(); }}
              className="w-full accent-emerald-500"
            />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Masa del objeto</span>
              <span className="font-bold text-emerald-600">{mass} kg</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={mass}
              onChange={(e) => { setMass(Number(e.target.value)); reset(); }}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        {/* BOUTONS */}
        <div className="flex gap-2">
          <button
            onClick={startRoll}
            disabled={isRolling}
            className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-xl text-sm active:bg-emerald-600 transition disabled:opacity-50"
          >
            {isRolling ? '🎱 Rodando...' : '🎱 Soltar objeto'}
          </button>
          <button
            onClick={reset}
            className="flex-1 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm active:bg-slate-200 transition"
          >
            🔄 Reiniciar
          </button>
        </div>

        {/* CARNET DE CALCUL (4 étapes) */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider">📓 Carnet de cálculo</h3>
          <div className="space-y-3 text-sm text-ink-700 font-mono">
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">1. Peso (P)</p>
              <p>P = m · g = {mass} × 9.8</p>
              <p className="font-bold text-emerald-700">P = {weight.toFixed(1)} N</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">2. Fuerza paralela (F∥)</p>
              <p>F∥ = P · sen({angle}°) = {weight.toFixed(1)} × {Math.sin(angleRad).toFixed(3)}</p>
              <p className="font-bold text-emerald-700">F∥ = {parallelForce.toFixed(1)} N</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">3. Fuerza normal (N)</p>
              <p>N = P · cos({angle}°) = {weight.toFixed(1)} × {Math.cos(angleRad).toFixed(3)}</p>
              <p className="font-bold text-emerald-700">N = {normalForce.toFixed(1)} N</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">4. Aceleración (a)</p>
              <p>a = g · sen({angle}°) = 9.8 × {Math.sin(angleRad).toFixed(3)}</p>
              <p className="font-bold text-emerald-700">a = {acceleration.toFixed(2)} m/s²</p>
            </div>
          </div>
        </div>

        {/* RÉSULTATS */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
            <p className="text-[10px] text-ink-500 font-bold uppercase">Fuerza normal</p>
            <p className="text-lg font-black text-ink-900">{normalForce.toFixed(1)} N</p>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
            <p className="text-[10px] text-ink-500 font-bold uppercase">Fuerza paralela</p>
            <p className="text-lg font-black text-emerald-600">{parallelForce.toFixed(1)} N</p>
          </div>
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