import { useState } from 'react';
import { Link } from 'react-router-dom';

interface HistoricalEvent {
  id: number;
  name: string;
  year: string;
  period: string;
  description: string;
}

const initialEvents: HistoricalEvent[] = [
  { id: 1, name: 'Cultura Olmeca', year: '1500 a.C.', period: 'Prehispánico', description: 'Considerada la cultura madre de Mesoamérica. Desarrollaron la escritura y la escultura monumental (cabezas colosales).' },
  { id: 2, name: 'Caída de Tenochtitlan', year: '1521', period: 'Conquista', description: 'Fin del Imperio Mexica tras el sitio de la ciudad por Hernán Cortés y sus aliados indígenas.' },
  { id: 3, name: 'Inicio de la Independencia (Grito de Dolores)', year: '1810', period: 'Independencia', description: 'Miguel Hidalgo da el Grito de Dolores, llamando al pueblo a levantarse en armas.' },
  { id: 4, name: 'Consumación de la Independencia', year: '1821', period: 'Independencia', description: 'El Ejército Trigarante, liderado por Iturbide y Guerrero, entra triunfalmente a la Ciudad de México.' },
  { id: 5, name: 'Revolución Mexicana', year: '1910', period: 'Revolución', description: 'Movimiento armado que buscaba terminar con la dictadura de Porfirio Díaz y lograr justicia social.' },
  { id: 6, name: 'Promulgación de la Constitución de 1917', year: '1917', period: 'Revolución', description: 'Se promulga la Constitución que establece derechos sociales como la educación y el trabajo.' },
  { id: 7, name: 'Primera Guerra Mundial', year: '1914-1918', period: 'Guerras Mundiales', description: 'Conflicto que enfrentó a las Potencias Centrales contra los Aliados.' },
  { id: 8, name: 'Segunda Guerra Mundial', year: '1939-1945', period: 'Guerras Mundiales', description: 'El conflicto más mortífero de la historia. Enfrentó a los Aliados contra las Potencias del Eje.' },
  { id: 9, name: 'Matanza de Tlatelolco', year: '1968', period: 'México Contemporáneo', description: 'Represión del movimiento estudiantil en la Plaza de las Tres Culturas, bajo el gobierno de Díaz Ordaz.' },
  { id: 10, name: 'Caída del Muro de Berlín', year: '1989', period: 'Guerra Fría', description: 'Símbolo del fin de la Guerra Fría y de la división de Europa.' },
];

const QUIZ = [
  {
    question: '¿En qué año cayó Tenochtitlan, marcando el fin del Imperio Mexica?',
    options: ['1492', '1521', '1810', '1821'],
    correct: 1,
    explanation: 'La caída de Tenochtitlan ocurrió en 1521, tras el sitio de la ciudad por los españoles y sus aliados indígenas.',
  },
  {
    question: '¿Quién inició la lucha de Independencia de México con el "Grito de Dolores" en 1810?',
    options: ['Vicente Guerrero', 'Miguel Hidalgo', 'José María Morelos', 'Agustín de Iturbide'],
    correct: 1,
    explanation: 'El cura Miguel Hidalgo dio el Grito de Dolores el 16 de septiembre de 1810, iniciando la lucha independentista.',
  },
  {
    question: '¿En qué año se consumó la Independencia de México?',
    options: ['1810', '1821', '1815', '1521'],
    correct: 1,
    explanation: 'La Independencia se consumó en 1821 con la entrada del Ejército Trigarante a la Ciudad de México.',
  },
  {
    question: '¿Qué documento estableció la no reelección y fue el lema de la Revolución Mexicana?',
    options: ['Plan de Ayala', 'Plan de San Luis', 'Constitución de 1917', 'Plan de Iguala'],
    correct: 1,
    explanation: 'El Plan de San Luis, proclamado por Francisco I. Madero en 1910, estableció el principio de "Sufragio efectivo, no reelección".',
  },
  {
    question: '¿Qué evento trágico ocurrió el 2 de octubre de 1968 en la Plaza de las Tres Culturas?',
    options: ['La firma del TLCAN', 'La matanza de Tlatelolco', 'El terremoto de 1985', 'La expropiación petrolera'],
    correct: 1,
    explanation: 'El 2 de octubre de 1968, el gobierno de Díaz Ordaz reprimió violentamente una manifestación estudiantil en Tlatelolco.',
  },
  {
    question: '¿Qué símbolo representó la división de Europa durante la Guerra Fría?',
    options: ['El Muro de Berlín', 'La Torre Eiffel', 'El Coliseo Romano', 'El Big Ben'],
    correct: 0,
    explanation: 'El Muro de Berlín (1961-1989) dividió la ciudad y simbolizó la división entre el bloque occidental y el oriental.',
  },
  {
    question: '¿En qué año cayó el Muro de Berlín, marcando el fin simbólico de la Guerra Fría?',
    options: ['1985', '1989', '1991', '1995'],
    correct: 1,
    explanation: 'El Muro de Berlín cayó el 9 de noviembre de 1989, anticipando la disolución de la URSS en 1991.',
  },
];

export function TimelineLab() {
  const [events, setEvents] = useState<HistoricalEvent[]>(initialEvents);
  const [feedback, setFeedback] = useState<string>('');
  const [isChecked, setIsChecked] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<HistoricalEvent | null>(null);

  // État du quiz
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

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
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Historia</h1>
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
            <div className="flex-1 cursor-pointer" onClick={() => setSelectedEvent(event)}>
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

      {/* MODAL DÉTAIL ÉVÉNEMENT */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-bold text-ink-900">{selectedEvent.name}</h2>
                <p className="text-sm text-ink-500">{selectedEvent.year} · {selectedEvent.period}</p>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="bg-slate-100 hover:bg-slate-200 p-2 rounded-full text-ink-500 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-sm text-ink-700 leading-relaxed">{selectedEvent.description}</p>
            </div>
          </div>
        </div>
      )}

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