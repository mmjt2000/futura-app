import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

interface Question {
  refran: string;
  options: string[];
  correct: string;
}

const allQuestions: Question[] = [
  { refran: 'A quien madruga, Dios le ayuda', options: ['Hay que dormir temprano', 'Ser puntual trae beneficios', 'Dios ayuda a los religiosos', 'Madrugar es peligroso'], correct: 'Ser puntual trae beneficios' },
  { refran: 'Más vale pájaro en mano que ciento volando', options: ['Es mejor asegurar lo seguro', 'Hay que cazar pájaros', 'Los pájaros son valiosos', 'Volar es mejor que estar en mano'], correct: 'Es mejor asegurar lo seguro' },
  { refran: 'En boca cerrada no entran moscas', options: ['Hay que cerrar la boca', 'Es mejor callar que decir algo inconveniente', 'Las moscas son peligrosas', 'Hay que comer rápido'], correct: 'Es mejor callar que decir algo inconveniente' },
  { refran: 'Del dicho al hecho hay mucho trecho', options: ['Hay que hablar mucho', 'Gran diferencia entre prometer y cumplir', 'Hay que caminar mucho', 'Los dichos son largos'], correct: 'Gran diferencia entre prometer y cumplir' },
  { refran: 'No hay mal que por bien no venga', options: ['Todo mal es bueno', 'De lo malo se puede aprender algo positivo', 'El bien no existe', 'Hay que buscar el mal'], correct: 'De lo malo se puede aprender algo positivo' },
  { refran: 'Costar un ojo de la cara', options: ['Ser muy barato', 'Ser muy caro', 'Tener un problema visual', 'Ser gratis'], correct: 'Ser muy caro' },
  { refran: 'Tirar la toalla', options: ['Hacer ejercicio', 'Rendirse o abandonar', 'Limpiar', 'Secarse el sudor'], correct: 'Rendirse o abandonar' },
  { refran: 'Ponerse las pilas', options: ['Comprar baterías', 'Activarse y esforzarse', 'Descansar', 'Enfermarse'], correct: 'Activarse y esforzarse' },
  { refran: 'Dar en el clavo', options: ['Usar un martillo', 'Acertar o decir algo correcto', 'Lastimarse', 'Construir algo'], correct: 'Acertar o decir algo correcto' },
  { refran: 'Estar en la luna', options: ['Ser astronauta', 'Estar distraído o absorto', 'Estar feliz', 'Estar enojado'], correct: 'Estar distraído o absorto' },
  { refran: 'Tener la mosca detrás de la oreja', options: ['Tener un insecto', 'Estar desconfiado o sospechar algo', 'Tener picazón', 'Estar feliz'], correct: 'Estar desconfiado o sospechar algo' },
  { refran: 'No ver más allá de sus narices', options: ['Tener problemas de visión', 'Ser corto de miras o no entender situaciones amplias', 'Tener la nariz grande', 'Ser muy observador'], correct: 'Ser corto de miras o no entender situaciones amplias' },
  { refran: 'A caballo regalado no se le miran los dientes', options: ['Hay que revisar los regalos', 'No se debe criticar lo que se recibe gratis', 'Los caballos tienen dientes', 'Hay que regalar caballos'], correct: 'No se debe criticar lo que se recibe gratis' },
  { refran: 'El que ríe al último, ríe mejor', options: ['Hay que reírse mucho', 'El que gana al final es el que realmente triunfa', 'Reírse es malo', 'El último siempre gana'], correct: 'El que gana al final es el que realmente triunfa' },
  { refran: 'Camarón que se duerme, se lo lleva la corriente', options: ['Los camarones duermen mucho', 'Si te descuidas, pierdes oportunidades', 'La corriente es peligrosa', 'Hay que nadar rápido'], correct: 'Si te descuidas, pierdes oportunidades' },
  { refran: 'Ojo por ojo, diente por diente', options: ['Hay que cuidar los ojos', 'La venganza es la respuesta', 'Los dientes son importantes', 'Hay que ir al dentista'], correct: 'La venganza es la respuesta' },
  { refran: 'Al mal tiempo, buena cara', options: ['Hay que usar protector solar', 'Hay que mantener una actitud positiva ante las dificultades', 'El clima es impredecible', 'Hay que quedarse en casa'], correct: 'Hay que mantener una actitud positiva ante las dificultades' },
  { refran: 'Cada quien habla de la fiesta según le fue en ella', options: ['Las fiestas son divertidas', 'Cada persona opina según su experiencia', 'Hay que ir a muchas fiestas', 'Las fiestas son aburridas'], correct: 'Cada persona opina según su experiencia' },
  { refran: 'El hábito no hace al monje', options: ['Hay que usar hábitos', 'Las apariencias engañan', 'Los monjes son sabios', 'La ropa es importante'], correct: 'Las apariencias engañan' },
  { refran: 'A palabras necias, oídos sordos', options: ['Hay que escuchar todo', 'No se debe prestar atención a comentarios ignorantes', 'Las palabras son ruidosas', 'Hay que usar tapones'], correct: 'No se debe prestar atención a comentarios ignorantes' },
];

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function RefranesLab() {
  const [mode, setMode] = useState<'menu' | 'quiz' | 'match'>('menu');

  // État du quiz
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // État du match
  const [matchQuestions, setMatchQuestions] = useState<Question[]>([]);
  const [matchIndex, setMatchIndex] = useState(0);
  const [matchSelected, setMatchSelected] = useState<string | null>(null);
  const [matchScore, setMatchScore] = useState(0);
  const [matchFinished, setMatchFinished] = useState(false);

  const questions = useMemo(() => {
    const shuffled = shuffleArray(allQuestions).slice(0, 10);
    return shuffled.map((q) => ({
      ...q,
      options: shuffleArray(q.options),
    }));
  }, []);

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

  // Mode Match (empareja)
  function startMatch() {
    const shuffled = shuffleArray(allQuestions).slice(0, 5);
    setMatchQuestions(shuffled);
    setMatchIndex(0);
    setMatchSelected(null);
    setMatchScore(0);
    setMatchFinished(false);
    setMode('match');
  }

  function handleMatchSelect(opt: string) {
    if (matchSelected) return;
    setMatchSelected(opt);
    if (opt === matchQuestions[matchIndex].correct) setMatchScore(matchScore + 1);
  }

  function nextMatch() {
    if (matchIndex < matchQuestions.length - 1) {
      setMatchIndex(matchIndex + 1);
      setMatchSelected(null);
    } else {
      setMatchFinished(true);
    }
  }

  function resetMatch() {
    startMatch();
  }

  // ===== MODE MENU =====
  if (mode === 'menu') {
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🗣️ Refranes y Modismos</h1>
          <p className="text-sm text-ink-500 mt-1">Elige el modo de práctica</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => { reset(); setMode('quiz'); }}
            className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 text-left active:scale-95 transition"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">🎯</div>
              <div>
                <h2 className="font-bold text-ink-900 text-lg">Quiz de Significados</h2>
                <p className="text-xs text-ink-500">10 preguntas para adivinar el significado de refranes y modismos.</p>
              </div>
            </div>
          </button>

          <button
            onClick={startMatch}
            className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 text-left active:scale-95 transition"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">🔗</div>
              <div>
                <h2 className="font-bold text-ink-900 text-lg">Empareja Refranes</h2>
                <p className="text-xs text-ink-500">5 refranes para relacionar con su significado.</p>
              </div>
            </div>
          </button>

          <Link
            to="/simulacro"
            className="w-full block bg-blue-500 text-white p-5 rounded-2xl shadow-sm text-left active:scale-95 transition"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">📝</div>
              <div>
                <h2 className="font-bold text-lg">Practicar</h2>
                <p className="text-blue-100 text-xs">Ir al simulacro oficial</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
          <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
          <Link to="/leccion/habver-l7" className="text-xs font-bold text-blue-700 underline">
            Ver lección de Refranes y Modismos →
          </Link>
        </div>
      </div>
    );
  }

  // ===== MODE MATCH =====
  if (mode === 'match') {
    if (matchFinished) {
      const pct = Math.round((matchScore / matchQuestions.length) * 100);
      return (
        <div className="p-4 space-y-6 pb-24">
          <button onClick={() => setMode('menu')} className="text-sm text-emerald-600 font-medium">← Volver al menú</button>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-ink-900">🔗 Empareja Refranes</h1>
            <p className="text-sm text-ink-500 mt-1">Resultados</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
            <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
            <p className="text-sm text-ink-500 mt-2">{matchScore} de {matchQuestions.length} correctas</p>
          </div>
          <button onClick={resetMatch} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl">
            🔄 Intentar de nuevo
          </button>
          <button onClick={() => setMode('menu')} className="w-full py-3 bg-slate-500 text-white font-bold rounded-xl">
            Volver al menú
          </button>
        </div>
      );
    }

    const mq = matchQuestions[matchIndex];
    return (
      <div className="p-4 space-y-6 pb-24">
        <button onClick={() => setMode('menu')} className="text-sm text-emerald-600 font-medium">← Volver al menú</button>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🔗 Empareja Refranes</h1>
          <p className="text-sm text-ink-500 mt-1">Refrán {matchIndex + 1} de {matchQuestions.length}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="text-xs font-bold text-ink-500 uppercase mb-1">Refrán / Modismo</p>
            <p className="text-lg font-bold text-ink-900">"{mq.refran}"</p>
          </div>

          <div className="space-y-2">
            {mq.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleMatchSelect(opt)}
                disabled={!!matchSelected}
                className={`w-full text-left p-3 rounded-xl border-2 text-sm transition ${
                  matchSelected === opt
                    ? opt === mq.correct
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                      : 'bg-red-100 border-red-500 text-red-800'
                    : matchSelected
                    ? 'bg-slate-50 opacity-50 border-slate-200'
                    : 'bg-white border-slate-200 active:scale-[0.98]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {matchSelected && (
            <div className={`p-4 rounded-xl text-center text-sm font-bold ${matchSelected === mq.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
              {matchSelected === mq.correct ? '✅ ¡Correcto!' : `❌ Incorrecto. La respuesta era: ${mq.correct}`}
            </div>
          )}

          {matchSelected && (
            <button onClick={nextMatch} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl">
              {matchIndex < matchQuestions.length - 1 ? 'Siguiente refrán →' : 'Ver resultados'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // ===== MODE QUIZ =====
  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="p-4 space-y-6 pb-24">
        <button onClick={() => setMode('menu')} className="text-sm text-emerald-600 font-medium">← Volver al menú</button>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Significados</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-2">{score} de {questions.length} correctas</p>
        </div>
        <button onClick={reset} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl">
          🔄 Intentar de nuevo
        </button>
        <button onClick={() => setMode('menu')} className="w-full py-3 bg-slate-500 text-white font-bold rounded-xl">
          Volver al menú
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <button onClick={() => setMode('menu')} className="text-sm text-emerald-600 font-medium">← Volver al menú</button>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🎯 Quiz de Significados</h1>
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