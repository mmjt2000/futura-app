import { useState } from 'react';
import { Link } from 'react-router-dom';

type Shape = 'cuadrado' | 'rectangulo' | 'triangulo' | 'circulo' | 'cubo' | 'esfera' | 'cilindro' | 'cono';

const QUIZ = [
  {
    question: '¿Cuál es la fórmula del área de un cuadrado?',
    options: ['A = 4 × lado', 'A = lado²', 'A = base × altura', 'A = π × r²'],
    correct: 1,
    explanation: 'El área de un cuadrado es lado × lado = lado².',
  },
  {
    question: '¿Cuál es la fórmula del perímetro de un rectángulo?',
    options: ['P = base × altura', 'P = 2 × (base + altura)', 'P = 4 × lado', 'P = π × r'],
    correct: 1,
    explanation: 'El perímetro de un rectángulo es 2 × (base + altura).',
  },
  {
    question: '¿Cuál es la fórmula del área de un triángulo?',
    options: ['A = base × altura', 'A = (base × altura) / 2', 'A = lado²', 'A = π × r²'],
    correct: 1,
    explanation: 'El área de un triángulo es (base × altura) / 2.',
  },
  {
    question: '¿Cuál es la fórmula de la circunferencia de un círculo?',
    options: ['C = π × r²', 'C = 2 × π × r', 'C = π × d²', 'C = r²'],
    correct: 1,
    explanation: 'La circunferencia de un círculo es 2 × π × r (o π × diámetro).',
  },
  {
    question: '¿Cuál es el volumen de un cubo de lado 3 cm?',
    options: ['9 cm³', '27 cm³', '54 cm³', '18 cm³'],
    correct: 1,
    explanation: 'El volumen de un cubo es lado³ = 3³ = 27 cm³.',
  },
  {
    question: '¿Cuál es la fórmula del volumen de una esfera?',
    options: ['V = (4/3) × π × r³', 'V = 4 × π × r²', 'V = π × r² × h', 'V = (1/3) × π × r² × h'],
    correct: 0,
    explanation: 'El volumen de una esfera es (4/3) × π × r³.',
  },
  {
    question: '¿Qué figura tiene mayor área: un círculo de radio 5 cm o un cuadrado de lado 8 cm? (Usa π ≈ 3.14)',
    options: ['El círculo', 'El cuadrado', 'Son iguales', 'No se puede saber'],
    correct: 1,
    explanation: 'Área del círculo = 3.14 × 5² = 78.5 cm². Área del cuadrado = 8² = 64 cm². El círculo tiene mayor área.',
  },
];

export function GeometryLab() {
  const [shape, setShape] = useState<Shape>('cuadrado');
  const [dim1, setDim1] = useState(5);
  const [dim2, setDim2] = useState(3);
  const [dim3, setDim3] = useState(4);

  // État du quiz
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  // Calculs
  let result = { name: '', value: '', formula: '', steps: [] as string[], svg: null as JSX.Element | null };

  // SVG dynamique pour chaque figure
  const svgCuadrado = (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <rect x="20" y="20" width="80" height="80" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <text x="60" y="115" fontSize="10" textAnchor="middle" fill="#64748b">{dim1} cm</text>
    </svg>
  );

  const svgRectangulo = (
    <svg width="140" height="100" viewBox="0 0 140 100">
      <rect x="20" y="20" width="100" height="60" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <text x="70" y="95" fontSize="10" textAnchor="middle" fill="#64748b">{dim1} cm</text>
      <text x="135" y="55" fontSize="10" textAnchor="end" fill="#64748b">{dim2} cm</text>
    </svg>
  );

  const svgTriangulo = (
    <svg width="140" height="120" viewBox="0 0 140 120">
      <polygon points="70,20 20,100 120,100" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <text x="70" y="115" fontSize="10" textAnchor="middle" fill="#64748b">{dim1} cm</text>
      <text x="15" y="65" fontSize="10" fill="#64748b">{dim2} cm</text>
    </svg>
  );

  const svgCirculo = (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="40" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <line x1="60" y1="60" x2="100" y2="60" stroke="#059669" strokeWidth="1" />
      <text x="80" y="55" fontSize="10" textAnchor="middle" fill="#059669">r</text>
    </svg>
  );

  const svgCubo = (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <rect x="30" y="30" width="80" height="80" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <polygon points="30,30 50,10 130,10 110,30" fill="#6ee7b7" stroke="#059669" strokeWidth="2" />
      <polygon points="110,30 130,10 130,90 110,110" fill="#34d399" stroke="#059669" strokeWidth="2" />
    </svg>
  );

  const svgEsfera = (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="45" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <ellipse cx="60" cy="60" rx="45" ry="15" fill="none" stroke="#059669" strokeWidth="1" />
      <line x1="60" y1="60" x2="105" y2="60" stroke="#059669" strokeWidth="1" />
      <text x="85" y="55" fontSize="10" textAnchor="middle" fill="#059669">r</text>
    </svg>
  );

  const svgCilindro = (
    <svg width="120" height="140" viewBox="0 0 120 140">
      <ellipse cx="60" cy="25" rx="35" ry="10" fill="#6ee7b7" stroke="#059669" strokeWidth="2" />
      <rect x="25" y="25" width="70" height="90" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <ellipse cx="60" cy="115" rx="35" ry="10" fill="#34d399" stroke="#059669" strokeWidth="2" />
    </svg>
  );

  const svgCono = (
    <svg width="120" height="140" viewBox="0 0 120 140">
      <polygon points="60,20 25,115 95,115" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <ellipse cx="60" cy="115" rx="35" ry="10" fill="#34d399" stroke="#059669" strokeWidth="2" />
    </svg>
  );

  if (shape === 'cuadrado') {
    const area = dim1 * dim1;
    const perimeter = 4 * dim1;
    result = {
      name: 'Cuadrado',
      value: `Área = ${area} cm² | Perímetro = ${perimeter} cm`,
      formula: 'Área = lado² | Perímetro = 4 × lado',
      steps: [
        `Datos: lado = ${dim1} cm`,
        `Área = ${dim1}² = ${area} cm²`,
        `Perímetro = 4 × ${dim1} = ${perimeter} cm`,
      ],
      svg: svgCuadrado,
    };
  } else if (shape === 'rectangulo') {
    const area = dim1 * dim2;
    const perimeter = 2 * (dim1 + dim2);
    result = {
      name: 'Rectángulo',
      value: `Área = ${area} cm² | Perímetro = ${perimeter} cm`,
      formula: 'Área = base × altura | Perímetro = 2 × (base + altura)',
      steps: [
        `Datos: base = ${dim1} cm, altura = ${dim2} cm`,
        `Área = ${dim1} × ${dim2} = ${area} cm²`,
        `Perímetro = 2 × (${dim1} + ${dim2}) = ${perimeter} cm`,
      ],
      svg: svgRectangulo,
    };
  } else if (shape === 'triangulo') {
    const area = (dim1 * dim2) / 2;
    const perimeter = dim1 + dim2 + dim3;
    result = {
      name: 'Triángulo',
      value: `Área = ${area} cm² | Perímetro = ${perimeter} cm`,
      formula: 'Área = (base × altura) / 2 | Perímetro = suma de los 3 lados',
      steps: [
        `Datos: base = ${dim1} cm, altura = ${dim2} cm, lado 3 = ${dim3} cm`,
        `Área = (${dim1} × ${dim2}) / 2 = ${area} cm²`,
        `Perímetro = ${dim1} + ${dim2} + ${dim3} = ${perimeter} cm`,
      ],
      svg: svgTriangulo,
    };
  } else if (shape === 'circulo') {
    const area = (3.1416 * dim1 * dim1).toFixed(2);
    const perimeter = (2 * 3.1416 * dim1).toFixed(2);
    result = {
      name: 'Círculo',
      value: `Área = ${area} cm² | Circunferencia = ${perimeter} cm`,
      formula: 'Área = π × r² | Circunferencia = 2 × π × r (π ≈ 3.1416)',
      steps: [
        `Datos: radio = ${dim1} cm`,
        `Área = 3.1416 × ${dim1}² = ${area} cm²`,
        `Circunferencia = 2 × 3.1416 × ${dim1} = ${perimeter} cm`,
      ],
      svg: svgCirculo,
    };
  } else if (shape === 'cubo') {
    const volume = dim1 * dim1 * dim1;
    const areaTotal = 6 * dim1 * dim1;
    result = {
      name: 'Cubo',
      value: `Volumen = ${volume} cm³ | Área total = ${areaTotal} cm²`,
      formula: 'Volumen = lado³ | Área total = 6 × lado²',
      steps: [
        `Datos: lado = ${dim1} cm`,
        `Volumen = ${dim1}³ = ${volume} cm³`,
        `Área total = 6 × ${dim1}² = ${areaTotal} cm²`,
      ],
      svg: svgCubo,
    };
  } else if (shape === 'esfera') {
    const volume = ((4 / 3) * 3.1416 * dim1 * dim1 * dim1).toFixed(2);
    const area = (4 * 3.1416 * dim1 * dim1).toFixed(2);
    result = {
      name: 'Esfera',
      value: `Volumen = ${volume} cm³ | Área = ${area} cm²`,
      formula: 'Volumen = (4/3) × π × r³ | Área = 4 × π × r²',
      steps: [
        `Datos: radio = ${dim1} cm`,
        `Volumen = (4/3) × 3.1416 × ${dim1}³ = ${volume} cm³`,
        `Área = 4 × 3.1416 × ${dim1}² = ${area} cm²`,
      ],
      svg: svgEsfera,
    };
  } else if (shape === 'cilindro') {
    const volume = (3.1416 * dim1 * dim1 * dim2).toFixed(2);
    const areaTotal = (2 * 3.1416 * dim1 * (dim1 + dim2)).toFixed(2);
    result = {
      name: 'Cilindro',
      value: `Volumen = ${volume} cm³ | Área total = ${areaTotal} cm²`,
      formula: 'Volumen = π × r² × h | Área total = 2πr(r + h)',
      steps: [
        `Datos: radio = ${dim1} cm, altura = ${dim2} cm`,
        `Volumen = 3.1416 × ${dim1}² × ${dim2} = ${volume} cm³`,
        `Área total = 2 × 3.1416 × ${dim1} × (${dim1} + ${dim2}) = ${areaTotal} cm²`,
      ],
      svg: svgCilindro,
    };
  } else if (shape === 'cono') {
    const volume = ((1 / 3) * 3.1416 * dim1 * dim1 * dim2).toFixed(2);
    const areaTotal = (3.1416 * dim1 * (dim1 + Math.sqrt(dim1 * dim1 + dim2 * dim2))).toFixed(2);
    result = {
      name: 'Cono',
      value: `Volumen = ${volume} cm³ | Área total = ${areaTotal} cm²`,
      formula: 'Volumen = (1/3) × π × r² × h | Área total = πr(r + g)',
      steps: [
        `Datos: radio = ${dim1} cm, altura = ${dim2} cm`,
        `Volumen = (1/3) × 3.1416 × ${dim1}² × ${dim2} = ${volume} cm³`,
        `Área total ≈ ${areaTotal} cm²`,
      ],
      svg: svgCono,
    };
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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Geometría</h1>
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
        <h1 className="text-2xl font-bold text-ink-900">📐 Calculadora de Geometría</h1>
        <p className="text-sm text-ink-500 mt-1">Calcula áreas, perímetros y volúmenes con el detalle paso a paso.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/mate-l3" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Geometría →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        {/* Sélecteur de figure */}
        <div>
          <label className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2 block">Selecciona la figura</label>
          <select
            value={shape}
            onChange={(e) => setShape(e.target.value as Shape)}
            className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-medium text-ink-900"
          >
            <option value="cuadrado">Cuadrado (2D)</option>
            <option value="rectangulo">Rectángulo (2D)</option>
            <option value="triangulo">Triángulo (2D)</option>
            <option value="circulo">Círculo (2D)</option>
            <option value="cubo">Cubo (3D)</option>
            <option value="esfera">Esfera (3D)</option>
            <option value="cilindro">Cilindro (3D)</option>
            <option value="cono">Cono (3D)</option>
          </select>
        </div>

        {/* Champs de dimension */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-1 block">
              {shape === 'rectangulo' ? 'Base (cm)' : shape === 'triangulo' ? 'Base (cm)' : shape === 'circulo' || shape === 'esfera' || shape === 'cilindro' || shape === 'cono' ? 'Radio (cm)' : 'Lado (cm)'}
            </label>
            <input
              type="number"
              value={dim1}
              onChange={(e) => setDim1(Number(e.target.value))}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-ink-900"
              min="1"
            />
          </div>
          {(shape === 'rectangulo' || shape === 'triangulo' || shape === 'cilindro' || shape === 'cono') && (
            <div>
              <label className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-1 block">
                {shape === 'cilindro' || shape === 'cono' ? 'Altura (cm)' : 'Altura (cm)'}
              </label>
              <input
                type="number"
                value={dim2}
                onChange={(e) => setDim2(Number(e.target.value))}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-ink-900"
                min="1"
              />
            </div>
          )}
          {shape === 'triangulo' && (
            <div className="col-span-2">
              <label className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-1 block">Tercer lado (cm)</label>
              <input
                type="number"
                value={dim3}
                onChange={(e) => setDim3(Number(e.target.value))}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-ink-900"
                min="1"
              />
            </div>
          )}
        </div>

        {/* Visualisation SVG */}
        <div className="flex justify-center bg-slate-50 rounded-xl p-4 border border-slate-200">
          {result.svg}
        </div>

        {/* Résultat */}
        <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-200 text-center">
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">{result.name}</p>
          <p className="text-xl font-black text-emerald-900">{result.value}</p>
        </div>

        {/* Carnet de calcul */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <p className="text-xs font-bold text-ink-500">Fórmula: {result.formula}</p>
          <div className="font-mono text-xs text-ink-700 space-y-1 bg-white p-3 rounded-lg border border-slate-200">
            {result.steps.map((step, i) => (
              <p key={i}>{step}</p>
            ))}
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