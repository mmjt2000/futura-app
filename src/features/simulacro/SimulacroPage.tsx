import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_QUESTIONS } from '../../data/questions/bank';
import { useProgress } from '../../store/progressStore';
import { Button } from '../../design/components/Button';
import type { Question } from '../../data/types';

export function SimulacroPage() {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const registerErrors = useProgress((s) => s.registerErrors);

  // Configuration officielle basée sur ECOEMS 2026
  const config = { 
    questionCount: 128, 
    durationSeconds: 3 * 60 * 60 // 3 heures
  };
  
  const questions = useMemo(() => {
    const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, config.questionCount);
  }, []);

  useEffect(() => {
    if (!startedAt) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [startedAt]);

  const remaining = startedAt ? Math.max(0, config.durationSeconds - Math.floor((now - startedAt) / 1000)) : config.durationSeconds;
  const timeUp = startedAt !== null && remaining <= 0 && !submitted;

  useEffect(() => {
    if (timeUp) finish();
  }, [timeUp]);

  function start() {
    setStartedAt(Date.now());
    setNow(Date.now());
  }

  function finish() {
    const errors = questions
      .filter((q: Question) => answers[q.id] !== q.correctOptionId)
      .map((q: Question) => ({ questionId: q.id, subjectId: q.subjectId, tags: q.tags }));
    
    if (errors.length > 0) registerErrors(errors);
    setSubmitted(true);
  }

  if (startedAt === null) {
    return (
      <div className="p-4 space-y-6">
        <Link to="/" className="text-sm text-emerald-600 font-medium">← Volver</Link>
        <h1 className="text-2xl font-bold text-ink-900">Simulacro de práctica</h1>
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
          <p className="text-sm text-ink-700">Pon a prueba tus conocimientos con este examen de práctica cronometrado.</p>
          <ul className="text-sm text-ink-700 list-disc pl-4 space-y-1">
            <li><strong>{config.questionCount}</strong> preguntas mezcladas de todas las materias.</li>
            <li><strong>{config.durationSeconds / 3600}</strong> horas de tiempo límite.</li>
            <li>Puedes cambiar tus respuestas antes de terminar.</li>
          </ul>
          <div className="bg-amber-50 text-amber-800 text-xs p-3 rounded-lg mt-2">
            ⚠️ Este es un ejercicio de práctica. No reproduce el formato oficial ECOEMS 2027.
          </div>
        </div>
        <Button onClick={start} className="w-full">Comenzar simulacro</Button>
      </div>
    );
  }

  if (submitted) {
    const correctCount = questions.filter((q: Question) => answers[q.id] === q.correctOptionId).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    
    return (
      <div className="p-4 space-y-5 pb-24">
        <h1 className="text-2xl font-bold text-ink-900">Resultados</h1>
        
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <p className="text-4xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-1">{correctCount} de {questions.length} correctas</p>
        </div>

        <div className="space-y-3">
          {questions.map((q: Question, i: number) => {
            const chosen = answers[q.id];
            const ok = chosen === q.correctOptionId;
            return (
              <div key={q.id} className={`p-3 rounded-xl border ${ok ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
                <p className="text-sm font-medium text-ink-900">{i + 1}. {q.prompt}</p>
                <p className="text-xs mt-1 font-medium">
                  {ok ? '✅ Correcto' : `❌ Tu respuesta: ${q.options.find((o: any) => o.id === chosen)?.text ?? '—'} · Correcta: ${q.options.find((o: any) => o.id === q.correctOptionId)?.text}`}
                </p>
                <p className="text-xs text-ink-500 mt-1">{q.explanation}</p>
              </div>
            );
          })}
        </div>
        
        <Button onClick={() => { setStartedAt(null); setSubmitted(false); setAnswers({}); setIndex(0); }} className="w-full bg-ink-700">
          Volver a intentar
        </Button>
        <Link to="/" className="block text-center text-sm text-emerald-600 font-medium mt-2">Volver al inicio</Link>
      </div>
    );
  }

  const q = questions[index];
  const chosen = answers[q.id];
  
  // Formatage du temps : HH:MM:SS
  const hours = String(Math.floor(remaining / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex justify-between items-center">
        <span className="text-sm text-ink-500">Pregunta {index + 1}/{questions.length}</span>
        <span className={`text-sm font-mono font-bold ${remaining < 300 ? 'text-red-600' : 'text-ink-700'}`}>⏱ {hours}:{minutes}:{seconds}</span>
      </div>
      
      <h2 className="text-lg font-semibold text-ink-900">{q.prompt}</h2>
      
      <div className="space-y-2">
        {q.options.map((o: any) => (
          <button
            key={o.id}
            onClick={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))}
            className={`w-full text-left min-h-[44px] p-3 rounded-xl border transition ${chosen === o.id ? 'border-emerald-500 bg-emerald-50' : 'border-ink-300 bg-white'}`}
          >
            {o.text}
          </button>
        ))}
      </div>
      
      <div className="flex gap-2 pt-2">
        <Button disabled={index === 0} onClick={() => setIndex((i) => i - 1)} className="flex-1 bg-ink-500">Anterior</Button>
        {index < questions.length - 1 ? (
          <Button onClick={() => setIndex((i) => i + 1)} className="flex-1">Siguiente</Button>
        ) : (
          <Button onClick={finish} className="flex-1 bg-amber-600">Terminar ahora</Button>
        )}
      </div>
    </div>
  );
}