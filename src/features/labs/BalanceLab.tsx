import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Equation {
  id: number;
  reactants: { coef: number; formula: string; atoms: Record<string, number> }[];
  products: { coef: number; formula: string; atoms: Record<string, number> }[];
  hint: string;
}

const equations: Equation[] = [
  {
    id: 1,
    reactants: [
      { coef: 2, formula: 'H₂', atoms: { H: 2 } },
      { coef: 1, formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [{ coef: 2, formula: 'H₂O', atoms: { H: 2, O: 1 } }],
    hint: 'Empieza por el oxígeno: necesitas 2 átomos a la derecha, así que pon un 2 delante del H₂O.',
  },
  {
    id: 2,
    reactants: [
      { coef: 1, formula: 'N₂', atoms: { N: 2 } },
      { coef: 3, formula: 'H₂', atoms: { H: 2 } },
    ],
    products: [{ coef: 2, formula: 'NH₃', atoms: { N: 1, H: 3 } }],
    hint: 'El nitrógeno ya está balanceado (2 a cada lado). Ajusta el hidrógeno: necesitas 6 H a la izquierda (3×2) y 6 H a la derecha (2×3).',
  },
  {
    id: 3,
    reactants: [{ coef: 2, formula: 'KClO₃', atoms: { K: 1, Cl: 1, O: 3 } }],
    products: [
      { coef: 2, formula: 'KCl', atoms: { K: 1, Cl: 1 } },
      { coef: 3, formula: 'O₂', atoms: { O: 2 } },
    ],
    hint: 'Empieza por el oxígeno: necesitas un múltiplo de 2 y 3 (mcm = 6). Pon un 2 delante de KClO₃ y un 3 delante de O₂. Luego ajusta el KCl.',
  },
  {
    id: 4,
    reactants: [{ coef: 2, formula: 'H₂O₂', atoms: { H: 2, O: 2 } }],
    products: [
      { coef: 2, formula: 'H₂O', atoms: { H: 2, O: 1 } },
      { coef: 1, formula: 'O₂', atoms: { O: 2 } },
    ],
    hint: 'El hidrógeno ya está equilibrado. Ajusta el oxígeno: a la izquierda tienes 4 O (2×2), a la derecha necesitas 4 O (2 H₂O + 1 O₂).',
  },
  {
    id: 5,
    reactants: [
      { coef: 1, formula: 'Zn', atoms: { Zn: 1 } },
      { coef: 2, formula: 'HCl', atoms: { H: 1, Cl: 1 } },
    ],
    products: [
      { coef: 1, formula: 'ZnCl₂', atoms: { Zn: 1, Cl: 2 } },
      { coef: 1, formula: 'H₂', atoms: { H: 2 } },
    ],
    hint: 'El zinc ya está equilibrado. Ajusta el cloro: necesitas 2 Cl a la izquierda (2 HCl). Luego el hidrógeno queda igualado (2 H a cada lado).',
  },
  {
    id: 6,
    reactants: [
      { coef: 1, formula: 'Fe', atoms: { Fe: 1 } },
      { coef: 1, formula: 'CuSO₄', atoms: { Cu: 1, S: 1, O: 4 } },
    ],
    products: [
      { coef: 1, formula: 'FeSO₄', atoms: { Fe: 1, S: 1, O: 4 } },
      { coef: 1, formula: 'Cu', atoms: { Cu: 1 } },
    ],
    hint: 'Esta ecuación ya está balanceada. Todos los coeficientes son 1. ¡Escribe un 1 en cada casilla!',
  },
  {
    id: 7,
    reactants: [
      { coef: 1, formula: 'AgNO₃', atoms: { Ag: 1, N: 1, O: 3 } },
      { coef: 1, formula: 'NaCl', atoms: { Na: 1, Cl: 1 } },
    ],
    products: [
      { coef: 1, formula: 'AgCl', atoms: { Ag: 1, Cl: 1 } },
      { coef: 1, formula: 'NaNO₃', atoms: { Na: 1, N: 1, O: 3 } },
    ],
    hint: 'Es una doble sustitución. Si cuentas los átomos, verás que ya está balanceada con coeficientes 1.',
  },
  {
    id: 8,
    reactants: [
      { coef: 1, formula: 'CH₄', atoms: { C: 1, H: 4 } },
      { coef: 2, formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [
      { coef: 1, formula: 'CO₂', atoms: { C: 1, O: 2 } },
      { coef: 2, formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    hint: 'El carbono ya está equilibrado. Ajusta el hidrógeno (4 a la izquierda → 2 H₂O) y luego el oxígeno (4 O a la derecha → 2 O₂ a la izquierda).',
  },
  {
    id: 9,
    reactants: [
      { coef: 1, formula: 'C₃H₈', atoms: { C: 3, H: 8 } },
      { coef: 5, formula: 'O₂', atoms: { O: 2 } },
    ],
    products: [
      { coef: 3, formula: 'CO₂', atoms: { C: 1, O: 2 } },
      { coef: 4, formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    hint: 'Combustión del propano. Empieza por el carbono (3 CO₂), luego el hidrógeno (4 H₂O) y finalmente el oxígeno (10 O a la derecha → 5 O₂).',
  },
  {
    id: 10,
    reactants: [
      { coef: 1, formula: 'HCl', atoms: { H: 1, Cl: 1 } },
      { coef: 1, formula: 'NaOH', atoms: { Na: 1, O: 1, H: 1 } },
    ],
    products: [
      { coef: 1, formula: 'NaCl', atoms: { Na: 1, Cl: 1 } },
      { coef: 1, formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    hint: 'Neutralización. Ácido + Base → Sal + Agua. Cuenta los átomos: H (2 a la izquierda, 2 a la derecha), Cl (1 a cada lado), Na (1 a cada lado), O (1 a cada lado). ¡Ya está balanceada!',
  },
];

const QUIZ = [
  {
    question: '¿Qué establece la ley de conservación de la masa?',
    options: [
      'La masa de los reactivos es igual a la masa de los productos.',
      'La masa se destruye en una reacción.',
      'La masa se crea en una reacción.',
      'La masa cambia según la temperatura.',
    ],
    correct: 0,
    explanation: 'La ley de Lavoisier establece que en una reacción química la masa de los reactivos es igual a la masa de los productos.',
  },
  {
    question: 'En la ecuación 2H₂ + O₂ → 2H₂O, ¿cuántos átomos de hidrógeno hay en los reactivos?',
    options: ['2', '4', '6', '8'],
    correct: 1,
    explanation: '2H₂ significa 2 moléculas de H₂, cada una con 2 átomos de H. Total: 2 × 2 = 4 átomos de hidrógeno.',
  },
  {
    question: '¿Por qué es necesario balancear una ecuación química?',
    options: [
      'Para que se vea más bonita.',
      'Para cumplir con la ley de conservación de la masa.',
      'Para que la reacción sea más rápida.',
      'Para reducir los costos.',
    ],
    correct: 1,
    explanation: 'Balancear una ecuación garantiza que se cumpla la ley de conservación de la masa: el número de átomos de cada elemento debe ser el mismo en reactivos y productos.',
  },
  {
    question: 'En la ecuación CH₄ + 2O₂ → CO₂ + 2H₂O, ¿cuántos átomos de oxígeno hay en los productos?',
    options: ['2', '3', '4', '6'],
    correct: 2,
    explanation: 'En los productos: CO₂ tiene 2 O, y 2H₂O tiene 2 O (2 × 1). Total: 2 + 2 = 4 átomos de oxígeno.',
  },
  {
    question: '¿Qué tipo de reacción es 2H₂ + O₂ → 2H₂O?',
    options: ['Descomposición', 'Síntesis', 'Sustitución simple', 'Combustión'],
    correct: 1,
    explanation: 'Dos reactivos (H₂ y O₂) se combinan para formar un solo producto (H₂O). Es una reacción de síntesis o combinación.',
  },
  {
    question: 'Si en una ecuación química tienes 4 átomos de un elemento en los reactivos y solo 2 en los productos, ¿qué debes hacer?',
    options: [
      'Cambiar los subíndices de la fórmula.',
      'Ajustar los coeficientes para igualar los átomos.',
      'Eliminar el elemento.',
      'No se puede balancear.',
    ],
    correct: 1,
    explanation: 'Se deben ajustar los coeficientes (los números delante de las fórmulas) para igualar el número de átomos en ambos lados. Nunca se cambian los subíndices.',
  },
  {
    question: 'La ecuación 2KClO₃ → 2KCl + 3O₂ es un ejemplo de:',
    options: ['Síntesis', 'Descomposición', 'Combustión', 'Doble sustitución'],
    correct: 1,
    explanation: 'Un solo reactivo (KClO₃) se descompone en dos productos (KCl y O₂). Es una reacción de descomposición.',
  },
];

export function BalanceLab() {
  const [currentEqIndex, setCurrentEqIndex] = useState(0);
  const [userCoefs, setUserCoefs] = useState<string[]>(['', '', '', '']);
  const [showHint, setShowHint] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const eq = equations[currentEqIndex];
  const totalReactants = eq.reactants.length;
  const totalProducts = eq.products.length;

  // Comptage des atomes
  const leftAtoms: Record<string, number> = {};
  eq.reactants.forEach((r, i) => {
    const c = parseInt(userCoefs[i]) || 0;
    Object.entries(r.atoms).forEach(([atom, count]) => {
      leftAtoms[atom] = (leftAtoms[atom] || 0) + c * count;
    });
  });

  const rightAtoms: Record<string, number> = {};
  eq.products.forEach((p, i) => {
    const c = parseInt(userCoefs[totalReactants + i]) || 0;
    Object.entries(p.atoms).forEach(([atom, count]) => {
      rightAtoms[atom] = (rightAtoms[atom] || 0) + c * count;
    });
  });

  const allAtoms = [...new Set([...Object.keys(leftAtoms), ...Object.keys(rightAtoms)])].sort();
  const isBalanced =
    allAtoms.every((atom) => leftAtoms[atom] === rightAtoms[atom]) &&
    userCoefs.every((c) => parseInt(c) > 0);

  function handleNext() {
    if (currentEqIndex < equations.length - 1) {
      setCurrentEqIndex(currentEqIndex + 1);
      setUserCoefs(['', '', '', '']);
      setShowHint(false);
    } else {
      alert('¡Has completado todas las ecuaciones! 🎉');
    }
  }

  function reset() {
    setUserCoefs(['', '', '', '']);
    setShowHint(false);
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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Balanceo</h1>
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
        <h1 className="text-2xl font-bold text-ink-900">⚖️ Balanceo de Ecuaciones</h1>
        <p className="text-sm text-ink-500 mt-1">Ecuación {currentEqIndex + 1} de {equations.length}</p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <div className="flex items-center justify-center gap-2 text-lg font-bold font-mono flex-wrap">
          {eq.reactants.map((r, i) => (
            <div key={`r-${i}`} className="flex items-center gap-1">
              <input
                type="number"
                value={userCoefs[i]}
                onChange={(e) => {
                  const newCoefs = [...userCoefs];
                  newCoefs[i] = e.target.value;
                  setUserCoefs(newCoefs);
                }}
                className="w-10 text-center p-1 rounded-lg border-2 border-slate-200 focus:border-emerald-500 bg-slate-50"
                min="1"
                max="9"
                placeholder="?"
              />
              <span className="text-ink-700">{r.formula}</span>
              {i < eq.reactants.length - 1 && <span className="text-ink-400 mx-1">+</span>}
            </div>
          ))}

          <span className="text-emerald-500 mx-2">→</span>

          {eq.products.map((p, i) => (
            <div key={`p-${i}`} className="flex items-center gap-1">
              <input
                type="number"
                value={userCoefs[totalReactants + i]}
                onChange={(e) => {
                  const newCoefs = [...userCoefs];
                  newCoefs[totalReactants + i] = e.target.value;
                  setUserCoefs(newCoefs);
                }}
                className="w-10 text-center p-1 rounded-lg border-2 border-slate-200 focus:border-emerald-500 bg-slate-50"
                min="1"
                max="9"
                placeholder="?"
              />
              <span className="text-ink-700">{p.formula}</span>
              {i < eq.products.length - 1 && <span className="text-ink-400 mx-1">+</span>}
            </div>
          ))}
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Conteo de Átomos</h3>
          {allAtoms.map((atom) => {
            const l = leftAtoms[atom] || 0;
            const r = rightAtoms[atom] || 0;
            const ok = l === r && l > 0;
            return (
              <div key={atom} className="flex justify-between items-center text-sm">
                <span className="font-bold text-ink-700">{atom}</span>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${ok ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    Izq: {l}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${ok ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    Der: {r}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex-1 py-3 bg-amber-100 text-amber-800 font-bold rounded-xl text-sm"
          >
            💡 Pista
          </button>
          <button
            onClick={reset}
            className="flex-1 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm"
          >
            🔄 Reiniciar
          </button>
        </div>

        {showHint && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
            <p className="font-bold mb-1">Pista:</p>
            <p>{eq.hint}</p>
          </div>
        )}

        <div className="flex gap-2 pt-2 border-t border-slate-100">
          <button
            onClick={handleNext}
            className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl text-sm"
          >
            {currentEqIndex < equations.length - 1 ? 'Siguiente ecuación →' : '¡Terminar!'}
          </button>
        </div>

        {isBalanced && (
          <div className="p-4 rounded-xl text-center bg-emerald-100 text-emerald-800 text-sm font-bold">
            🎉 ¡Excelente! La ecuación está balanceada.
          </div>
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