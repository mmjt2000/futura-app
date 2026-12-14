import { useState } from 'react';
import { Link } from 'react-router-dom';

interface City {
  name: string;
  utc: number;
}

const cities: City[] = [
  { name: 'Ciudad de México', utc: -6 },
  { name: 'Nueva York', utc: -5 },
  { name: 'Londres (Greenwich)', utc: 0 },
  { name: 'París', utc: 1 },
  { name: 'Moscú', utc: 3 },
  { name: 'Tokio', utc: 9 },
  { name: 'Sídney', utc: 10 },
];

const QUIZ = [
  {
    question: '¿Qué línea imaginaria divide a la Tierra en los hemisferios Norte y Sur?',
    options: ['Meridiano de Greenwich', 'Ecuador', 'Trópico de Cáncer', 'Eje terrestre'],
    correct: 1,
    explanation: 'El Ecuador (latitud 0°) divide la Tierra en hemisferio norte y sur.',
  },
  {
    question: '¿Cuántos husos horarios hay en la Tierra?',
    options: ['12', '24', '36', '48'],
    correct: 1,
    explanation: 'La Tierra se divide en 24 husos horarios, uno por cada hora del día.',
  },
  {
    question: '¿Cuál es el meridiano de referencia para los husos horarios?',
    options: ['El ecuador', 'El Trópico de Cáncer', 'El meridiano de Greenwich', 'El meridiano de París'],
    correct: 2,
    explanation: 'El meridiano de Greenwich (0° de longitud) es la referencia para calcular los husos horarios.',
  },
  {
    question: 'Si en México (UTC-6) son las 12:00, ¿qué hora es en España (UTC+1)?',
    options: ['5:00', '18:00', '19:00', '7:00'],
    correct: 2,
    explanation: 'Diferencia: 1 - (-6) = 7 horas. Como España está al este, se suma: 12 + 7 = 19:00.',
  },
  {
    question: 'Si en Tokio (UTC+9) son las 20:00, ¿qué hora es en México (UTC-6)?',
    options: ['5:00 del mismo día', '5:00 del día siguiente', '11:00', '23:00'],
    correct: 0,
    explanation: 'Diferencia: -6 - 9 = -15 horas. 20:00 - 15 = 5:00. Como México está al oeste, es el mismo día.',
  },
  {
    question: 'Si en Greenwich (UTC+0) son las 15:00, ¿qué hora es en una ciudad en UTC-3?',
    options: ['12:00', '18:00', '15:00', '9:00'],
    correct: 0,
    explanation: 'Diferencia: -3 - 0 = -3 horas. 15:00 - 3 = 12:00. La ciudad está al oeste, por lo que tiene 3 horas menos.',
  },
  {
    question: '¿Cuál es la principal utilidad de los husos horarios?',
    options: [
      'Organizar las estaciones del año',
      'Coordinar la hora en diferentes partes del mundo',
      'Medir la distancia entre países',
      'Predecir el clima',
    ],
    correct: 1,
    explanation: 'Los husos horarios permiten coordinar la hora en diferentes partes del mundo, basándose en la rotación de la Tierra.',
  },
];

export function GeoLab() {
  const [selectedCity, setSelectedCity] = useState<City>(cities[0]);
  const [baseHour, setBaseHour] = useState(12);
  const [baseMinute, setBaseMinute] = useState(0);

  // État du quiz
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const utcHour = baseHour - cities[0].utc;
  const targetHourRaw = utcHour + selectedCity.utc;
  const targetHour = ((targetHourRaw % 24) + 24) % 24;
  const dayChange = targetHourRaw >= 24 ? '+1 jour' : targetHourRaw < 0 ? '-1 jour' : '';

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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Husos Horarios</h1>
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
        <h1 className="text-2xl font-bold text-ink-900">🗺️ Husos Horarios</h1>
        <p className="text-sm text-ink-500 mt-1">Calcula la hora en diferentes ciudades del mundo.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/geo-l5" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Husos Horarios →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-1">Ciudad base</p>
          <p className="text-lg font-bold text-ink-900">Ciudad de México (UTC-6)</p>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Hora</span>
              <span className="font-bold text-emerald-600">{baseHour}:{String(baseMinute).padStart(2, '0')}</span>
            </div>
            <input type="range" min="0" max="23" value={baseHour} onChange={(e) => setBaseHour(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Minutos</span>
              <span className="font-bold text-emerald-600">{baseMinute}</span>
            </div>
            <input type="range" min="0" max="59" step="15" value={baseMinute} onChange={(e) => setBaseMinute(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        <div>
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Selecciona una ciudad destino</p>
          <div className="grid grid-cols-2 gap-2">
            {cities.slice(1).map((city) => (
              <button
                key={city.name}
                onClick={() => setSelectedCity(city)}
                className={`p-3 rounded-xl border-2 text-sm font-medium transition ${
                  selectedCity.name === city.name
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'bg-white border-slate-200 text-ink-700 active:scale-[0.98]'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-200 text-center space-y-2">
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Hora en {selectedCity.name}</p>
          <p className="text-5xl font-black text-emerald-900">
            {String(targetHour).padStart(2, '0')}:{String(baseMinute).padStart(2, '0')}
          </p>
          {dayChange && <p className="text-xs font-bold text-amber-600">{dayChange}</p>}
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <div className="text-sm text-ink-700 font-mono space-y-1">
            <p>Hora destino = Hora base + (Huso destino - Huso base)</p>
            <p>Hora destino = {baseHour}:{String(baseMinute).padStart(2, '0')} + ({selectedCity.utc} - (-6))</p>
            <p>Hora destino = {baseHour}:{String(baseMinute).padStart(2, '0')} + ({selectedCity.utc + 6})</p>
            <p className="font-bold text-emerald-700">Hora destino = {String(targetHour).padStart(2, '0')}:{String(baseMinute).padStart(2, '0')} {dayChange}</p>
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