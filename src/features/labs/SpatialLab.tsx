import { useState } from 'react';
import { Link } from 'react-router-dom';

interface SpatialSeries {
  id: number;
  sequence: string[];
  options: string[];
  correct: string;
  hint: string;
}

const series: SpatialSeries[] = [
  // Rotations de flèches
  { id: 1, sequence: ['⬆️', '➡️', '⬇️'], options: ['⬅️', '⬆️', '➡️', '⬇️'], correct: '⬅️', hint: 'La flecha gira 90° en sentido horario.' },
  { id: 2, sequence: ['⬅️', '⬆️', '➡️'], options: ['⬇️', '⬅️', '⬆️', '➡️'], correct: '⬇️', hint: 'La flecha gira 90° en sentido horario.' },
  { id: 3, sequence: ['⬆️', '⬇️', '⬆️'], options: ['⬇️', '⬆️', '➡️', '⬅️'], correct: '⬇️', hint: 'La flecha alterna arriba/abajo.' },
  
  // Alternances de couleurs
  { id: 4, sequence: ['🔴', '🔵', '🔴'], options: ['🔵', '🔴', '🟢', '🟡'], correct: '🔵', hint: 'Los colores alternan: rojo, azul, rojo, azul...' },
  { id: 5, sequence: ['🟢', '🟡', '🟢'], options: ['🟡', '🟢', '🔴', '🔵'], correct: '🟡', hint: 'Los colores alternan: verde, amarillo, verde, amarillo...' },
  
  // Alternances de formes
  { id: 6, sequence: ['⬛', '⬜', '⬛'], options: ['⬜', '⬛', '🟥', '🟦'], correct: '⬜', hint: 'Los cuadros alternan: negro, blanco, negro, blanco...' },
  { id: 7, sequence: ['🔺', '🔻', '🔺'], options: ['🔻', '🔺', '⭕', '⭐'], correct: '🔻', hint: 'Los triángulos alternan: arriba, abajo, arriba, abajo...' },
  { id: 8, sequence: ['⭕', '🔺', '⭕'], options: ['🔺', '⭕', '⬛', '⭐'], correct: '🔺', hint: 'Las formas alternan: círculo, triángulo, círculo, triángulo...' },
  
  // Suites numériques
  { id: 9, sequence: ['1️⃣', '2️⃣', '3️⃣'], options: ['4️⃣', '5️⃣', '1️⃣', '2️⃣'], correct: '4️⃣', hint: 'Secuencia numérica: 1, 2, 3, 4...' },
  { id: 10, sequence: ['2️⃣', '4️⃣', '6️⃣'], options: ['8️⃣', '7️⃣', '9️⃣', '1️⃣'], correct: '8️⃣', hint: 'Números pares: 2, 4, 6, 8...' },
  { id: 11, sequence: ['1️⃣', '3️⃣', '5️⃣'], options: ['7️⃣', '6️⃣', '8️⃣', '9️⃣'], correct: '7️⃣', hint: 'Números impares: 1, 3, 5, 7...' },
  
  // Phases de la lune
  { id: 12, sequence: ['🌑', '🌓', '🌕'], options: ['🌗', '🌑', '🌕', '🌓'], correct: '🌗', hint: 'La luna crece: nueva, cuarto creciente, llena, cuarto menguante...' },
  { id: 13, sequence: ['🌕', '🌗', '🌑'], options: ['🌓', '🌕', '🌑', '🌗'], correct: '🌓', hint: 'La luna decrece: llena, cuarto menguante, nueva, cuarto creciente...' },
  
  // Rotations de figures complexes
  { id: 14, sequence: ['🔼', '▶️', '🔽'], options: ['◀️', '🔼', '▶️', '🔽'], correct: '◀️', hint: 'El triángulo gira 90° en sentido horario.' },
  { id: 15, sequence: ['◀️', '🔼', '▶️'], options: ['🔽', '◀️', '🔼', '▶️'], correct: '🔽', hint: 'La flèche tourne de 90° dans le sens horaire.' },
];

export function SpatialLab() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const item = series[current];

  function handleSelect(option: string) {
    if (selected) return;
    setSelected(option);
    if (option === item.correct) setScore(score + 1);
  }

  function next() {
    if (current < series.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
      setShowHint(false);
    } else {
      setFinished(true);
    }
  }

  function reset() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setShowHint(false);
  }

  if (finished) {
    const pct = Math.round((score / series.length) * 100);
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🧠 Series Espaciales</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-2">{score} de {series.length} correctas</p>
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
        <p className="text-sm text-ink-500 mt-1">Pregunta {current + 1} de {series.length}</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/habmat-l5" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Series Espaciales →
        </Link>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        
        <div className="text-center">
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-4">¿Qué figura sigue?</p>
          <div className="flex justify-center items-center gap-3 flex-wrap">
            {item.sequence.map((fig, i) => (
              <div key={i} className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center text-3xl border border-slate-200">
                {fig}
              </div>
            ))}
            <div className="text-xl text-ink-300">→</div>
            <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center text-3xl border-2 border-dashed border-emerald-400">
              {selected ? selected : '?'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {item.options.map(option => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={!!selected}
              className={`aspect-square rounded-xl text-3xl transition flex items-center justify-center ${
                selected === option
                  ? option === item.correct
                    ? 'bg-emerald-100 border-2 border-emerald-500'
                    : 'bg-red-100 border-2 border-red-500'
                  : selected
                    ? 'bg-slate-50 opacity-40'
                    : 'bg-slate-50 border border-slate-200 active:scale-95'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {selected && (
          <div className={`p-4 rounded-xl text-center font-bold ${selected === item.correct ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
            {selected === item.correct ? '✅ ¡Correcto!' : `❌ Incorrecto. La respuesta era ${item.correct}`}
          </div>
        )}

        <div className="flex gap-2">
          <button 
            onClick={() => setShowHint(!showHint)}
            className="flex-1 py-3 bg-amber-100 text-amber-800 font-bold rounded-xl text-sm"
          >
            💡 Pista
          </button>
          {selected && (
            <button 
              onClick={next} 
              className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-xl text-sm"
            >
              {current < series.length - 1 ? 'Siguiente →' : 'Ver resultados'}
            </button>
          )}
        </div>

        {showHint && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
            <p className="font-bold mb-1">Pista:</p>
            <p>{item.hint}</p>
          </div>
        )}

      </div>
    </div>
  );
}