import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Planètes avec leur gravité
const PLANETS = [
  { name: 'Lune', g: 1.6, icon: '🌙', color: 'bg-gray-200' },
  { name: 'Mars', g: 3.7, icon: '🔴', color: 'bg-red-200' },
  { name: 'Terre', g: 9.8, icon: '🌍', color: 'bg-blue-200' },
  { name: 'Jupiter', g: 24.8, icon: '🟤', color: 'bg-amber-200' },
];

// Quiz sur la chute libre
const QUIZ_QUESTIONS = [
  {
    question: 'Si on laisse tomber un objet de 2 kg et un objet de 10 kg du même hauteur (sans frottement), lequel touche le sol en premier ?',
    options: ['Le plus lourd (10 kg)', 'Le plus léger (2 kg)', 'Les deux en même temps', 'Ça dépend de la hauteur'],
    correct: 2,
    explanation: 'Sans frottement, tous les objets tombent à la même vitesse quelle que soit leur masse (principe de Galilée).'
  },
  {
    question: 'Sur la Lune (g = 1.6 m/s²), un objet tombe-t-il plus vite ou plus lentement que sur Terre ?',
    options: ['Plus vite', 'Plus lentement', 'À la même vitesse', 'Il ne tombe pas'],
    correct: 1,
    explanation: 'La gravité lunaire est 6 fois plus faible que sur Terre, donc les objets tombent plus lentement.'
  },
  {
    question: 'Quelle est la formule de la hauteur en chute libre (sans vitesse initiale) ?',
    options: ['h = g × t', 'h = ½ × g × t²', 'h = g × t²', 'h = ½ × g × t'],
    correct: 1,
    explanation: 'La formule correcte est h = ½ × g × t², dérivée de l\'intégration de l\'accélération.'
  },
  {
    question: 'Après 2 secondes de chute libre sur Terre (g = 9.8 m/s²), quelle est la vitesse de l\'objet ?',
    options: ['9.8 m/s', '19.6 m/s', '4.9 m/s', '29.4 m/s'],
    correct: 1,
    explanation: 'v = g × t = 9.8 × 2 = 19.6 m/s.'
  },
  {
    question: 'Si on double la hauteur de chute, le temps de chute est multiplié par...',
    options: ['2', '√2 ≈ 1.41', '4', '1.5'],
    correct: 1,
    explanation: 't = √(2h/g). Si h double, t est multiplié par √2 ≈ 1.41.'
  },
];

export function PhysicsLab() {
  const [scenario, setScenario] = useState<'chute' | 'plan'>('chute');
  const [gravity, setGravity] = useState(9.8);
  const [isFalling, setIsFalling] = useState(false);
  const [time, setTime] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [heightHistory, setHeightHistory] = useState<{ t: number; h: number }[]>([]);
  
  const initialHeight = 100;
  const height = Math.max(0, initialHeight - (0.5 * gravity * time * time) * 5);
  const velocity = gravity * time;

  useEffect(() => {
    if (!isFalling || height <= 0) return;
    const interval = setInterval(() => {
      setTime((t) => {
        const newT = t + 0.1;
        const newH = Math.max(0, initialHeight - (0.5 * gravity * newT * newT) * 5);
        setHeightHistory((prev) => [...prev, { t: newT, h: newH }]);
        return newT;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isFalling, height, gravity]);

  function reset() {
    setTime(0);
    setIsFalling(false);
    setHeightHistory([]);
  }

  function start() {
    reset();
    setIsFalling(true);
  }

  function selectPlanet(g: number) {
    setGravity(g);
    reset();
  }

  function handleQuizAnswer(index: number) {
    setSelectedAnswer(index);
    if (index === QUIZ_QUESTIONS[quizIndex].correct) {
      setQuizScore(quizScore + 1);
    }
  }

  function nextQuizQuestion() {
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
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
    const q = QUIZ_QUESTIONS[quizIndex];
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Caída Libre</h1>
          <p className="text-sm text-ink-500 mt-1">Pregunta {quizIndex + 1} de {QUIZ_QUESTIONS.length}</p>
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
                {quizIndex < QUIZ_QUESTIONS.length - 1 ? 'Siguiente pregunta →' : 'Ver resultado final'}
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
        <h1 className="text-2xl font-bold text-ink-900">🍎 Física: Caída Libre</h1>
        <p className="text-sm text-ink-500 mt-1">Observa cómo cae un objeto según la gravedad.</p>
      </div>

      {/* Lien vers la leçon */}
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
        <p className="text-sm text-blue-900 font-medium mb-1">💡 ¿No recuerdas las fórmulas?</p>
        <Link to="/leccion/fis-l5" className="text-sm font-bold text-blue-700 underline">
          Repasa la teoría aquí →
        </Link>
      </div>

      {/* Sélecteur de planète */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <h2 className="font-bold text-ink-900 text-sm">🌍 Elige un planeta</h2>
        <div className="grid grid-cols-4 gap-2">
          {PLANETS.map((planet) => (
            <button
              key={planet.name}
              onClick={() => selectPlanet(planet.g)}
              className={`p-3 rounded-xl border-2 transition-all ${
                Math.abs(gravity - planet.g) < 0.1
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <div className="text-2xl text-center">{planet.icon}</div>
              <div className="text-xs font-bold text-center mt-1">{planet.name}</div>
              <div className="text-xs text-center text-ink-500">{planet.g} m/s²</div>
            </button>
          ))}
        </div>
      </div>

      {/* Animation de chute */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="relative h-64 bg-slate-50 rounded-xl overflow-hidden border border-slate-200 flex justify-center">
          {/* Graduation */}
          <div className="absolute inset-0 flex flex-col justify-between p-2 opacity-50 text-xs text-slate-400">
            <div className="border-t border-slate-300 w-full text-right pr-2">100 m</div>
            <div className="border-t border-slate-300 w-full text-right pr-2">50 m</div>
            <div className="border-t border-slate-300 w-full text-right pr-2">0 m</div>
          </div>
          {/* Objet qui tombe */}
          <div
            className="absolute text-4xl transition-all duration-100 ease-linear"
            style={{ top: `${100 - height}%`, left: '50%', transform: 'translateX(-50%)' }}
          >
            🍎
          </div>
        </div>

        {/* Slider gravité personnalisé */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-ink-700">Gravedad personalizada:</span>
            <span className="font-bold text-emerald-600">{gravity} m/s²</span>
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="0.1"
            value={gravity}
            onChange={(e) => { setGravity(Number(e.target.value)); reset(); }}
            className="w-full accent-emerald-500"
          />
        </div>

        {/* Carnet de calcul */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider">📓 Carnet de cálculo</h3>
          <div className="space-y-3 text-sm text-ink-700 font-mono">
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Tiempo (t)</p>
              <p className="font-bold text-emerald-700">{time.toFixed(1)} s</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Altura (h)</p>
              <p>h = 100 - ½·g·t²</p>
              <p>h = 100 - ½ × {gravity} × ({time.toFixed(1)})²</p>
              <p className="font-bold text-emerald-700">h = {height.toFixed(1)} m</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Velocidad (v)</p>
              <p>v = g · t</p>
              <p>v = {gravity} × {time.toFixed(1)}</p>
              <p className="font-bold text-emerald-700">v = {velocity.toFixed(1)} m/s</p>
            </div>
          </div>
        </div>

        <button
          onClick={start}
          className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition"
        >
          {isFalling ? '🔄 Reiniciar' : '🍎 Soltar objeto'}
        </button>
      </div>

      {/* Boutons d'action */}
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