import { useState } from 'react';
import { Link } from 'react-router-dom';

interface HistoricalEvent {
  id: number;
  name: string;
  year: string;
  period: string;
}

const initialEvents: HistoricalEvent[] = [
  { id: 1, name: 'Cultura Olmeca', year: '1500 a.C.', period: 'Prehispánico' },
  { id: 2, name: 'Caída de Tenochtitlan', year: '1521', period: 'Conquista' },
  { id: 3, name: 'Inicio de la Independencia (Grito de Dolores)', year: '1810', period: 'Independencia' },
  { id: 4, name: 'Consumación de la Independencia', year: '1821', period: 'Independencia' },
  { id: 5, name: 'Revolución Mexicana', year: '1910', period: 'Revolución' },
  { id: 6, name: 'Promulgación de la Constitución de 1917', year: '1917', period: 'Revolución' },
  { id: 7, name: 'Primera Guerra Mundial', year: '1914-1918', period: 'Guerras Mundiales' },
  { id: 8, name: 'Segunda Guerra Mundial', year: '1939-1945', period: 'Guerras Mundiales' },
  { id: 9, name: 'Matanza de Tlatelolco', year: '1968', period: 'México Contemporáneo' },
  { id: 10, name: 'Caída del Muro de Berlín', year: '1989', period: 'Guerra Fría' },
];

export function TimelineLab() {
  const [events, setEvents] = useState<HistoricalEvent[]>(initialEvents);
  const [feedback, setFeedback] = useState<string>('');
  const [isChecked, setIsChecked] = useState(false);

  function moveEvent(index: number, direction: 'up' | 'down') {
    if (isChecked) return;
    const newEvents = [...events];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newEvents.length) return;
    
    [newEvents[index], newEvents[targetIndex]] = [newEvents[targetIndex], newEvents[index]];
    setEvents(newEvents);
    setFeedback('');
  }

  function checkOrder() {
    let correct = true;
    for (let i = 0; i < events.length - 1; i++) {
      const currentYear = parseInt(events[i].year.split('-')[0].replace(' a.C.', '')) * (events[i].year.includes('a.C.') ? -1 : 1);
      const nextYear = parseInt(events[i + 1].year.split('-')[0].replace(' a.C.', '')) * (events[i + 1].year.includes('a.C.') ? -1 : 1);
      if (currentYear > nextYear) {
        correct = false;
        break;
      }
    }
    setIsChecked(true);
    setFeedback(correct ? '🎉 ¡Excelente! Has ordenado los eventos correctamente.' : '❌ Casi... Revisa el orden cronológico y vuelve a intentarlo.');
  }

  function reset() {
    setEvents(initialEvents);
    setFeedback('');
    setIsChecked(false);
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">📜 Línea del Tiempo</h1>
        <p className="text-sm text-ink-500 mt-1">Ordena los eventos históricos del más antiguo al más reciente.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/hist-l1" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Historia →
        </Link>
      </div>

      <div className="space-y-2">
        {events.map((event, index) => (
          <div key={event.id} className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="flex flex-col gap-1">
              <button 
                onClick={() => moveEvent(index, 'up')} 
                disabled={index === 0 || isChecked}
                className="text-xs bg-slate-100 px-2 py-1 rounded active:bg-slate-200 disabled:opacity-30"
              >
                ▲
              </button>
              <button 
                onClick={() => moveEvent(index, 'down')} 
                disabled={index === events.length - 1 || isChecked}
                className="text-xs bg-slate-100 px-2 py-1 rounded active:bg-slate-200 disabled:opacity-30"
              >
                ▼
              </button>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-ink-900">{event.name}</p>
              <p className="text-xs text-ink-500">{event.year} · {event.period}</p>
            </div>
            <div className="text-lg font-black text-slate-200">{index + 1}</div>
          </div>
        ))}
      </div>

      {!isChecked ? (
        <button onClick={checkOrder} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
          ✓ Verificar orden
        </button>
      ) : (
        <button onClick={reset} className="w-full py-3 bg-slate-500 text-white font-bold rounded-xl active:bg-slate-600 transition">
          🔄 Intentar de nuevo
        </button>
      )}

      {feedback && (
        <div className={`p-4 rounded-xl text-center font-bold ${feedback.includes('🎉') ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
          {feedback}
        </div>
      )}
    </div>
  );
}