import { useState } from 'react';
import { Link } from 'react-router-dom';

const shapes = [
  { id: 1, name: 'Cubo', view: '⬛', options: ['⬛', '🔺', '⭕', '⭐'], correct: '⬛' },
  { id: 2, name: 'Pirámide', view: '🔺', options: ['⬛', '🔺', '⭕', '⭐'], correct: '🔺' },
  { id: 3, name: 'Esfera', view: '⭕', options: ['⬛', '🔺', '⭕', '⭐'], correct: '⭕' },
  { id: 4, name: 'Estrella', view: '⭐', options: ['⬛', '🔺', '⭕', '⭐'], correct: '⭐' },
];

export function SpatialLab() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const shape = shapes[current];

  function handleSelect(option: string) {
    if (selected) return;
    setSelected(option);
    if (option === shape.correct) setScore(score + 1);
  }

  function next() {
    if (current < shapes.length - 1) {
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
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🧠 Series Espaciales</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{score} / {shapes.length}</p>
          <p className="text-sm text-ink-500 mt-2">Respuestas correctas</p>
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
        <h1 className="text-2xl font-bold text-ink-900">🧠 Series Espaciales</h1>
        <p className="text-sm text-ink-500 mt-1">Pregunta {current + 1} de {shapes.length}</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <div className="text-center">
          <p className="text-sm text-ink-500 mb-2">¿Qué figura es esta?</p>
          <div className="text-8xl mb-4">{shape.view}</div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {shape.options.map(option => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={!!selected}
              className={`py-6 rounded-2xl text-4xl transition ${
                selected === option
                  ? option === shape.correct
                    ? 'bg-emerald-100 border-2 border-emerald-500'
                    : 'bg-red-100 border-2 border-red-500'
                  : selected
                    ? 'bg-slate-50 opacity-50'
                    : 'bg-slate-50 active:scale-95'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {selected && (
          <div className={`p-4 rounded-xl text-center font-bold ${selected === shape.correct ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
            {selected === shape.correct ? '✅ ¡Correcto!' : `❌ Incorrecto. La respuesta era ${shape.correct}`}
          </div>
        )}

        {selected && (
          <button onClick={next} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
            {current < shapes.length - 1 ? 'Siguiente →' : 'Ver resultados'}
          </button>
        )}
      </div>
    </div>
  );
}