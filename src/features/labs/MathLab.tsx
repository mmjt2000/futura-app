import { useState } from 'react';
import { Link } from 'react-router-dom';

const QUIZ = [
  {
    question: '¿Cuál es la forma general de una función cuadrática?',
    options: ['y = mx + b', 'y = ax² + bx + c', 'y = a/x', 'y = aˣ'],
    correct: 1,
    explanation: 'La forma general de una función cuadrática es y = ax² + bx + c, donde a ≠ 0.',
  },
  {
    question: 'Si a > 0 en la función y = ax² + bx + c, ¿cómo es la parábola?',
    options: ['Abre hacia abajo', 'Abre hacia arriba', 'Es una línea recta', 'Es horizontal'],
    correct: 1,
    explanation: 'Si el coeficiente "a" es positivo, la parábola abre hacia arriba (forma de U).',
  },
  {
    question: 'En la función lineal y = 2x + 3, ¿cuál es el valor de la pendiente?',
    options: ['3', '2', '-2', '5'],
    correct: 1,
    explanation: 'En la forma y = mx + b, "m" representa la pendiente. Aquí, m = 2.',
  },
  {
    question: '¿Cuál es la intersección con el eje Y de la recta y = -4x + 7?',
    options: ['-4', '0', '7', '4'],
    correct: 2,
    explanation: 'La intersección con el eje Y ocurre cuando x = 0. Sustituyendo: y = -4(0) + 7 = 7.',
  },
  {
    question: '¿Cuál es el vértice de la parábola f(x) = x² - 6x + 5?',
    options: ['(3, -4)', '(-3, 4)', '(6, 5)', '(3, 4)'],
    correct: 0,
    explanation: 'x del vértice = -b/(2a) = 6/2 = 3. f(3) = 9 - 18 + 5 = -4. Vértice: (3, -4).',
  },
  {
    question: 'Dada la función f(x) = x² - 4x + 3, ¿cuáles son sus raíces?',
    options: ['x = 1 y x = 3', 'x = -1 y x = -3', 'x = 2 y x = 2', 'x = 4 y x = 3'],
    correct: 0,
    explanation: 'Factorizamos: x² - 4x + 3 = (x - 1)(x - 3) = 0. Las raíces son x = 1 y x = 3.',
  },
  {
    question: '¿Cuántas raíces reales tiene la función f(x) = x² + 4x + 4?',
    options: ['Ninguna', 'Una raíz doble', 'Dos raíces distintas', 'Infinitas'],
    correct: 1,
    explanation: 'Discriminante = 16 - 16 = 0. Tiene una raíz doble: x = -2. La parábola toca el eje X en un solo punto.',
  },
];

interface Challenge {
  id: number;
  description: string;
  hint: string;
}

const CHALLENGES: Challenge[] = [
  { id: 1, description: 'Encuentra una función cuya parábola abra hacia arriba y tenga dos raíces positivas.', hint: 'Necesitas a > 0, y que las raíces sean positivas (x₁ > 0, x₂ > 0).' },
  { id: 2, description: 'Encuentra una función cuya parábola abra hacia abajo y no tenga raíces reales.', hint: 'Necesitas a < 0 y que el discriminante sea negativo (Δ < 0).' },
  { id: 3, description: 'Encuentra una función cuyo vértice esté en el punto (2, -3).', hint: 'El vértice tiene x = -b/(2a) = 2 y f(2) = -3. Prueba con a = 1, b = -4, y ajusta c.' },
  { id: 4, description: 'Encuentra una función que tenga una sola raíz real (raíz doble).', hint: 'El discriminante debe ser igual a 0 (Δ = b² - 4ac = 0).' },
  { id: 5, description: 'Encuentra una función cuya parábola pase por el origen (0, 0).', hint: 'La ordenada al origen "c" debe ser igual a 0.' },
];

export function MathLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [showChallenge, setShowChallenge] = useState(false);

  // Calculs dynamiques
  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  
  let roots: { x1: number; x2: number } | null = null;
  if (discriminant > 0) {
    const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    roots = { x1: Math.min(x1, x2), x2: Math.max(x1, x2) };
  } else if (discriminant === 0) {
    const x = -b / (2 * a);
    roots = { x1: x, x2: x };
  }

  // Génère le chemin de la courbe
  const generatePath = () => {
    let path = '';
    let firstPoint = true;
    for (let x = -15; x <= 15; x += 0.2) {
      const y = a * x * x + b * x + c;
      if (Math.abs(y) > 15) {
        firstPoint = true;
        continue;
      }
      const svgX = 150 + x * 10;
      const svgY = 150 - y * 10;
      if (firstPoint) {
        path += `M ${svgX} ${svgY} `;
        firstPoint = false;
      } else {
        path += `L ${svgX} ${svgY} `;
      }
    }
    return path;
  };

  const pathData = generatePath();

  // Vérifier si le défi est réussi
  function checkChallenge(): boolean {
    switch (challengeIndex) {
      case 0: return a > 0 && roots !== null && roots.x1 > 0 && roots.x2 > 0;
      case 1: return a < 0 && discriminant < 0;
      case 2: return Math.abs(vertexX - 2) < 0.1 && Math.abs(vertexY + 3) < 0.1;
      case 3: return Math.abs(discriminant) < 0.001;
      case 4: return Math.abs(c) < 0.001;
      default: return false;
    }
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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Funciones</h1>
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
  const isChallengeComplete = showChallenge && checkChallenge();

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">📐 Constructor de Funciones</h1>
        <p className="text-sm text-ink-500 mt-1">Mueve los coeficientes y observa la parábola.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/mate-l12" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Funciones Cuadráticas →
        </Link>
      </div>

      {/* Formule */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="text-center">
          <p className="text-lg font-bold font-mono text-ink-900">
            y = {a}x² {b >= 0 ? '+' : '-'} {Math.abs(b)}x {c >= 0 ? '+' : '-'} {Math.abs(c)}
          </p>
        </div>

        {/* Sliders */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Coeficiente a (abre hacia arriba/abajo)</span>
              <span className="font-bold text-emerald-600">{a}</span>
            </div>
            <input type="range" min="-5" max="5" step="0.5" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Coeficiente b (desplaza la parábola)</span>
              <span className="font-bold text-emerald-600">{b}</span>
            </div>
            <input type="range" min="-10" max="10" step="0.5" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Coeficiente c (corte con el eje Y)</span>
              <span className="font-bold text-emerald-600">{c}</span>
            </div>
            <input type="range" min="-10" max="10" step="0.5" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>
      </div>

      {/* Graphique */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-center bg-slate-50 rounded-xl p-2 border border-slate-200">
          <svg width="300" height="300" className="bg-white rounded-lg shadow-inner">
            <line x1="0" y1="150" x2="300" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="150" y1="0" x2="150" y2="300" stroke="#94a3b8" strokeWidth="1.5" />
            {[...Array(21)].map((_, i) => {
              const pos = i * 15;
              return (
                <g key={i}>
                  <line x1={pos} y1="0" x2={pos} y2="300" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1={pos} x2="300" y2={pos} stroke="#f1f5f9" strokeWidth="1" />
                </g>
              );
            })}
            <text x="285" y="145" fontSize="8" fill="#64748b">10</text>
            <text x="165" y="12" fontSize="8" fill="#64748b">10</text>
            <text x="15" y="145" fontSize="8" fill="#64748b">-10</text>
            <text x="155" y="295" fontSize="8" fill="#64748b">-10</text>
            {pathData && (
              <path d={pathData} fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            )}
            {/* Vértice */}
            <circle cx={150 + vertexX * 10} cy={150 - vertexY * 10} r="4" fill="#f59e0b" />
            {/* Racines */}
            {roots && (
              <>
                <circle cx={150 + roots.x1 * 10} cy={150} r="4" fill="#3b82f6" />
                {Math.abs(roots.x2 - roots.x1) > 0.01 && (
                  <circle cx={150 + roots.x2 * 10} cy={150} r="4" fill="#3b82f6" />
                )}
              </>
            )}
          </svg>
        </div>
        <div className="flex justify-center gap-4 mt-2 text-xs text-ink-500">
          <span>🟠 Vértice ({vertexX.toFixed(1)}, {vertexY.toFixed(1)})</span>
          {roots && (
            <span className="text-blue-600">🔵 Raíces: {roots.x1.toFixed(1)}{Math.abs(roots.x2 - roots.x1) > 0.01 && `, ${roots.x2.toFixed(1)}`}</span>
          )}
        </div>
      </div>

      {/* Carnet de calcul */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3">
        <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
          📓 Carnet de cálculo
        </h3>
        <div className="space-y-2 text-sm text-ink-700 font-mono">
          <div>
            <p className="text-xs font-bold text-ink-500 uppercase">Discriminante (Δ)</p>
            <p>Δ = b² - 4ac = ({b})² - 4({a})({c}) = {discriminant.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-ink-500 uppercase">Vértice</p>
            <p>x = -b/(2a) = -({b})/(2 × {a}) = {vertexX.toFixed(2)}</p>
            <p>y = f({vertexX.toFixed(2)}) = {vertexY.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-ink-500 uppercase">Raíces</p>
            {discriminant > 0 ? (
              <p>x₁ = {roots?.x1.toFixed(2)}, x₂ = {roots?.x2.toFixed(2)}</p>
            ) : discriminant === 0 ? (
              <p>x = {roots?.x1.toFixed(2)} (raíz doble)</p>
            ) : (
              <p className="text-red-600">No tiene raíces reales (Δ &lt; 0)</p>
            )}
          </div>
        </div>
      </div>

            {/* Défis guidés */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-bold text-purple-700 uppercase tracking-wider">🏆 Desafío {challengeIndex + 1} de {CHALLENGES.length}</h3>
          <button
            onClick={() => { setShowChallenge(!showChallenge); }}
            className="text-xs font-bold text-purple-600 underline"
          >
            {showChallenge ? 'Ocultar' : 'Mostrar'}
          </button>
        </div>

        {/* Sélecteur de défis (pastilles cliquables) */}
        <div className="flex gap-2 justify-center flex-wrap">
          {CHALLENGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => { setChallengeIndex(idx); setShowChallenge(true); }}
              className={`w-10 h-10 rounded-full font-bold text-sm transition ${
                idx === challengeIndex
                  ? 'bg-purple-600 text-white'
                  : 'bg-purple-100 text-purple-700 active:bg-purple-200'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        {showChallenge && (
          <>
            <p className="text-sm text-ink-900 font-medium">{CHALLENGES[challengeIndex].description}</p>
            <div className="bg-purple-50 p-3 rounded-xl border border-purple-100">
              <p className="text-xs text-purple-800"><strong>Pista:</strong> {CHALLENGES[challengeIndex].hint}</p>
            </div>
            {isChallengeComplete && (
              <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-center">
                <p className="text-sm font-bold text-emerald-800">🎉 ¡Desafío completado!</p>
              </div>
            )}
          </>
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