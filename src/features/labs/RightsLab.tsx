import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Card {
  id: number;
  text: string;
  type: 'derecho' | 'obligacion';
}

const cards: Card[] = [
  // DERECHOS
  { id: 1, text: 'Recibir educación gratuita y laica', type: 'derecho' },
  { id: 2, text: 'Tener acceso a la salud', type: 'derecho' },
  { id: 3, text: 'Expresar libremente tus opiniones', type: 'derecho' },
  { id: 4, text: 'Ser tratado con dignidad y respeto', type: 'derecho' },
  { id: 5, text: 'Tener una nacionalidad', type: 'derecho' },
  { id: 6, text: 'Votar en elecciones (al ser mayor de edad)', type: 'derecho' },
  { id: 7, text: 'Tener una vivienda digna', type: 'derecho' },
  { id: 8, text: 'Acceder a la justicia', type: 'derecho' },
  { id: 9, text: 'Participar en la vida cultural', type: 'derecho' },
  { id: 10, text: 'Tener libertad de religión', type: 'derecho' },
  { id: 11, text: 'Recibir protección contra el maltrato', type: 'derecho' },
  { id: 12, text: 'Tener un nombre y una identidad', type: 'derecho' },
  
  // OBLIGACIONES
  { id: 13, text: 'Respetar las leyes y normas', type: 'obligacion' },
  { id: 14, text: 'Cuidar el medio ambiente', type: 'obligacion' },
  { id: 15, text: 'Pagar impuestos', type: 'obligacion' },
  { id: 16, text: 'Participar en la comunidad', type: 'obligacion' },
  { id: 17, text: 'Cuidar los recursos públicos', type: 'obligacion' },
  { id: 18, text: 'Respetar los derechos de los demás', type: 'obligacion' },
  { id: 19, text: 'Asistir a la escuela', type: 'obligacion' },
  { id: 20, text: 'Respetar las señales de tránsito', type: 'obligacion' },
  { id: 21, text: 'Cuidar el patrimonio cultural', type: 'obligacion' },
  { id: 22, text: 'Denunciar actos de corrupción', type: 'obligacion' },
  { id: 23, text: 'Respetar la diversidad cultural', type: 'obligacion' },
  { id: 24, text: 'Cumplir con las tareas escolares', type: 'obligacion' },
  { id: 25, text: 'Ser solidario con los demás', type: 'obligacion' },
];

export function RightsLab() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const card = cards[current];

  function handleSelect(choice: 'derecho' | 'obligacion') {
    if (selected) return;
    setSelected(choice);
    if (choice === card.type) setScore(score + 1);
  }

  function next() {
    if (current < cards.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function reset() {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / cards.length) * 100);
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">⚖️ Derechos y Obligaciones</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-2">{score} de {cards.length} correctas</p>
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
        <h1 className="text-2xl font-bold text-ink-900">⚖️ Derechos y Obligaciones</h1>
        <p className="text-sm text-ink-500 mt-1">Tarjeta {current + 1} de {cards.length}</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6 min-h-[200px] flex flex-col justify-center items-center">
        <p className="text-lg font-semibold text-ink-900 text-center">{card.text}</p>
        
        <div className="flex gap-4 w-full">
          <button
            onClick={() => handleSelect('derecho')}
            disabled={!!selected}
            className={`flex-1 py-4 rounded-xl font-bold text-lg transition ${
              selected === 'derecho'
                ? card.type === 'derecho'
                  ? 'bg-emerald-100 border-2 border-emerald-500 text-emerald-800'
                  : 'bg-red-100 border-2 border-red-500 text-red-800'
                : selected
                  ? 'bg-slate-50 opacity-50'
                  : 'bg-blue-50 text-blue-700 border-2 border-blue-100 active:scale-95'
            }`}
          >
            Derecho
          </button>
          <button
            onClick={() => handleSelect('obligacion')}
            disabled={!!selected}
            className={`flex-1 py-4 rounded-xl font-bold text-lg transition ${
              selected === 'obligacion'
                ? card.type === 'obligacion'
                  ? 'bg-emerald-100 border-2 border-emerald-500 text-emerald-800'
                  : 'bg-red-100 border-2 border-red-500 text-red-800'
                : selected
                  ? 'bg-slate-50 opacity-50'
                  : 'bg-amber-50 text-amber-700 border-2 border-amber-100 active:scale-95'
            }`}
          >
            Obligación
          </button>
        </div>
      </div>

      {selected && (
        <div className={`p-4 rounded-xl text-center font-bold ${selected === card.type ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
          {selected === card.type ? '✅ ¡Correcto!' : `❌ Incorrecto. Era una ${card.type}.`}
        </div>
      )}

      {selected && (
        <button onClick={next} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
          {current < cards.length - 1 ? 'Siguiente tarjeta →' : 'Ver resultados'}
        </button>
      )}
    </div>
  );
}