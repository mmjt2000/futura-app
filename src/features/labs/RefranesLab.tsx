import { useState } from 'react';
import { Link } from 'react-router-dom';

const questions = [
  { refran: 'A quien madruga, Dios le ayuda', options: ['Hay que dormir temprano', 'Ser puntual trae beneficios', 'Dios ayuda a los religiosos'], correct: 'Ser puntual trae beneficios' },
  { refran: 'Más vale pájaro en mano que ciento volando', options: ['Es mejor asegurar lo seguro', 'Hay que cazar pájaros', 'Los pájaros son valiosos'], correct: 'Es mejor asegurar lo seguro' },
  { refran: 'En boca cerrada no entran moscas', options: ['Hay que cerrar la boca', 'Es mejor callar que decir algo inconveniente', 'Las moscas son peligrosas'], correct: 'Es mejor callar que decir algo inconveniente' },
  { refran: 'Del dicho al hecho hay mucho trecho', options: ['Hay que hablar mucho', 'Gran diferencia entre prometer y cumplir', 'Hay que caminar mucho'], correct: 'Gran diferencia entre prometer y cumplir' },
  { refran: 'No hay mal que por bien no venga', options: ['Todo mal es bueno', 'De lo malo se puede aprender algo positivo', 'El bien no existe'], correct: 'De lo malo se puede aprender algo positivo' },
  { refran: 'Costar un ojo de la cara', options: ['Ser muy barato', 'Ser muy caro', 'Tener un problema visual'], correct: 'Ser muy caro' },
  { refran: 'Tirar la toalla', options: ['Hacer ejercicio', 'Rendirse o abandonar', 'Limpiar'], correct: 'Rendirse o abandonar' },
  { refran: 'Ponerse las pilas', options: ['Comprar baterías', 'Activarse y esforzarse', 'Descansar'], correct: 'Activarse y esforzarse' },
];

export function RefranesLab() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[current];

  function handleSelect(opt: string) {
    if (selected) return;
    setSelected(opt);
    if (opt === q.correct) setScore(score + 1);
  }

  function next() {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function reset() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🗣️ Refranes y Modismos</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-2">{score} de {questions.length} correctas</p>
        </div>
        <button onClick={reset} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
          🔄 Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🗣️ Refranes y Modismos</h1>
        <p className="text-sm text-ink-500 mt-1">Pregunta {current + 1} de {questions.length}</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <p className="text-xs font-bold text-ink-500 uppercase mb-1">Refrán / Modismo</p>
          <p className="text-lg font-bold text-ink-900">"{q.refran}"</p>
        </div>

        <div className="space-y-2">
          {q.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              disabled={!!selected}
              className={`w-full text-left p-3 rounded-xl border-2 text-sm transition ${
                selected === opt
                  ? opt === q.correct
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                    : 'bg-red-100 border-red-500 text-red-800'
                  : selected
                    ? 'bg-slate-50 opacity-50 border-slate-200'
                    : 'bg-white border-slate-200 active:scale-[0.98]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {selected && (
          <div className={`p-4 rounded-xl text-center text-sm font-bold ${selected === q.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
            {selected === q.correct ? '✅ ¡Correcto!' : `❌ Incorrecto. La respuesta era: ${q.correct}`}
          </div>
        )}

        {selected && (
          <button onClick={next} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl">
            {current < questions.length - 1 ? 'Siguiente →' : 'Ver resultados'}
          </button>
        )}
      </div>
    </div>
  );
}