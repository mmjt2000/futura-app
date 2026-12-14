import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_QUESTIONS } from '../../data/questions/bank';
import { EXAMEN_OFICIAL_2026 } from '../../data/questions/examen-oficial-2026';
import { useProgress } from '../../store/progressStore';
import { Button } from '../../design/components/Button';
import type { Question, SubjectId } from '../../data/types';

// Nettoie le prompt : retire les descriptions d'images entre () ou []
function cleanPrompt(prompt: string): string {
  return prompt
    .replace(/\s*\[IMAGEN[^\]]*\]\s*/gi, '')
    .replace(/\s*\([^)]*(?:figura|imagen|gráfica|tabla|serie|paralelogramo|caja|dado|coordenadas|cubo|circulo)[^)]*\)\s*/gi, '')
    .trim();
}

const DISTRIBUTION: { subjectId: SubjectId; count: number; name: string }[] = [
  { subjectId: 'habilidad-verbal', count: 16, name: 'Habilidad Verbal' },
  { subjectId: 'habilidad-matematica', count: 16, name: 'Habilidad Matemática' },
  { subjectId: 'espanol', count: 12, name: 'Español' },
  { subjectId: 'matematicas', count: 12, name: 'Matemáticas' },
  { subjectId: 'biologia', count: 12, name: 'Biología' },
  { subjectId: 'fisica', count: 12, name: 'Física' },
  { subjectId: 'quimica', count: 12, name: 'Química' },
  { subjectId: 'historia', count: 12, name: 'Historia' },
  { subjectId: 'geografia', count: 12, name: 'Geografía' },
  { subjectId: 'formacion-civica', count: 12, name: 'Formación Cívica' },
];

export function SimulacroPage() {
  const [mode, setMode] = useState<'menu' | 'personalizado' | 'oficial'>('menu');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const registerErrors = useProgress((s) => s.registerErrors);
  const saveSimulacro = useProgress((s) => s.saveSimulacro);
  const config = { durationSeconds: 3 * 60 * 60 };

  const personalQuestions = useMemo(() => {
    if (mode !== 'personalizado' || !startedAt) return [];
    const selected: Question[] = [];
    DISTRIBUTION.forEach(({ subjectId, count }) => {
      const pool = ALL_QUESTIONS.filter((q) => q.subjectId === subjectId);
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      selected.push(...shuffled.slice(0, count));
    });
    return selected.sort(() => Math.random() - 0.5);
  }, [mode, startedAt]);

  const officialQuestions = useMemo(() => {
    if (mode !== 'oficial' || !startedAt) return [];
    return [...EXAMEN_OFICIAL_2026].sort(() => Math.random() - 0.5);
  }, [mode, startedAt]);

  const questions = mode === 'personalizado' ? personalQuestions : officialQuestions;

  useEffect(() => {
    if (!startedAt) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [startedAt]);

  const remaining = startedAt
    ? Math.max(0, config.durationSeconds - Math.floor((now - startedAt) / 1000))
    : config.durationSeconds;

  const timeUp = startedAt !== null && remaining <= 0 && !submitted;

  useEffect(() => {
    if (timeUp) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeUp]);

  function start(modeType: 'personalizado' | 'oficial') {
    setMode(modeType);
    setStartedAt(Date.now());
    setNow(Date.now());
  }

  function finish() {
    const errors = questions
      .filter((q) => answers[q.id] !== q.correctOptionId)
      .map((q) => ({
        questionId: q.id,
        subjectId: q.subjectId,
        tags: q.tags,
      }));
    if (errors.length > 0) registerErrors(errors);

    // Calcul et sauvegarde du résultat
    const correctCount = questions.filter((q) => answers[q.id] === q.correctOptionId).length;
    const percentage = Math.round((correctCount / questions.length) * 100);
    const durationSeconds = startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0;

    saveSimulacro({
      type: mode as 'personalizado' | 'oficial',
      correctCount,
      totalQuestions: questions.length,
      percentage,
      durationSeconds,
      takenAt: new Date().toISOString(),
    });

    setSubmitted(true);
  }

  function resetSimulacro() {
    setMode('menu');
    setStartedAt(null);
    setSubmitted(false);
    setAnswers({});
    setIndex(0);
  }

  // ===== MENU =====
  if (mode === 'menu') {
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/" className="text-sm text-emerald-600 font-medium flex items-center gap-1">
          ← Volver
        </Link>
        <div className="text-center mt-6">
          <div className="text-5xl mb-4">📝</div>
          <h1 className="text-3xl font-bold text-ink-900">Simulacros</h1>
          <p className="text-sm text-ink-500 mt-2">Elige el tipo de examen que quieres practicar</p>
        </div>

        {/* TABLEAU DE DISTRIBUTION DES MATIÈRES */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-sm font-bold text-ink-900 mb-3">Distribución de preguntas:</h2>
          <div className="space-y-2 text-sm text-ink-700">
            {DISTRIBUTION.map((d) => (
              <div key={d.subjectId} className="flex justify-between">
                <span>{d.name}</span>
                <span className="font-bold">{d.count}</span>
              </div>
            ))}
            <div className="border-t border-slate-200 pt-2 flex justify-between font-bold">
              <span>Total</span>
              <span>128</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => start('personalizado')}
            className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 text-left active:scale-95 transition"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">🎯</div>
              <div>
                <h2 className="font-bold text-ink-900 text-lg">Simulacro Personalizado</h2>
                <p className="text-xs text-ink-500">128 preguntas de nuestro banco personalizado (530+ preguntas).</p>
              </div>
            </div>
          </button>
          <button
            onClick={() => start('oficial')}
            className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 text-left active:scale-95 transition"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">🏛️</div>
              <div>
                <h2 className="font-bold text-ink-900 text-lg">Examen Oficial Muestra 2026</h2>
                <p className="text-xs text-ink-500">128 preguntas oficiales del examen muestra de la UNAM/IPN.</p>
              </div>
            </div>
          </button>
        </div>
        <div className="bg-amber-50 text-amber-800 text-xs p-4 rounded-xl border border-amber-200">
          ⚠️ Estos son ejercicios de práctica. No reproducen el formato oficial ECOEMS 2027.
        </div>
      </div>
    );
  }

  // ===== RÉSULTATS =====
  if (submitted) {
    const correctCount = questions.filter((q) => answers[q.id] === q.correctOptionId).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    const isGood = pct >= 80;
    const isAverage = pct >= 50 && pct < 80;

    return (
      <div className="p-4 space-y-6 pb-24">
        <h1 className="text-2xl font-bold text-ink-900 text-center">Resultados</h1>
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center">
          <div className={`text-6xl font-bold mb-2 ${isGood ? 'text-emerald-500' : isAverage ? 'text-amber-500' : 'text-red-500'}`}>
            {pct}%
          </div>
          <p className="text-sm font-medium text-ink-700">{correctCount} de {questions.length} correctas</p>
          <p className="text-xs text-ink-500 mt-2">
            {isGood ? '¡Excelente trabajo! Estás lista.' : isAverage ? '¡Buen intento! Sigue practicando.' : 'No te rindas, repasa los errores.'}
          </p>
        </div>
        <div className="space-y-3">
          {questions.map((q, i) => {
            const chosen = answers[q.id];
            const ok = chosen === q.correctOptionId;
            return (
              <div key={q.id} className={`p-4 rounded-2xl border-2 ${ok ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
                <p className="text-sm font-semibold text-ink-900 mb-2">{i + 1}. {cleanPrompt(q.prompt)}</p>
                {q.image && (
                  <img src={q.image.url} alt={q.image.alt} className="max-h-40 w-auto mx-auto rounded-lg border border-slate-200 mb-2" />
                )}
                <p className="text-xs mt-1 font-medium">
                  {ok ? (
                    <span className="text-emerald-700">✅ Correcto</span>
                  ) : (
                    <span className="text-red-700">
                      ❌ Tu respuesta: {q.options.find((o) => o.id === chosen)?.text ?? '—'}
                      <br />
                      ✅ Correcta: {q.options.find((o) => o.id === q.correctOptionId)?.text}
                    </span>
                  )}
                </p>
                <p className="text-xs text-ink-600 mt-2 bg-white/50 p-2 rounded-lg">{q.explanation}</p>
              </div>
            );
          })}
        </div>
        <Button onClick={resetSimulacro} className="w-full py-4 bg-ink-700">Hacer otro simulacro</Button>
        <Link to="/" className="block text-center text-sm text-emerald-600 font-medium mt-2">Volver al inicio</Link>
      </div>
    );
  }

  // ===== CHARGEMENT =====
  if (questions.length === 0) {
    return <div className="p-4">Cargando preguntas...</div>;
  }

  // ===== EXAMEN =====
  const q = questions[index];
  const chosen = answers[q.id];
  const hours = String(Math.floor(remaining / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex justify-between items-center bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
        <span className="text-sm font-bold text-ink-700">Pregunta {index + 1}/{questions.length}</span>
        <span className={`text-sm font-mono font-bold px-3 py-1 rounded-lg ${remaining < 300 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-emerald-100 text-emerald-700'}`}>
          ⏱ {hours}:{minutes}:{seconds}
        </span>
      </div>

      <h2 className="text-xl font-semibold text-ink-900 leading-snug">{cleanPrompt(q.prompt)}</h2>

      {/* Image du prompt */}
      {q.image && (
        <div className="my-4 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
          <img
            src={q.image.url}
            alt={q.image.alt}
            className="max-h-72 w-auto mx-auto rounded-lg bg-white"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const fb = e.currentTarget.nextElementSibling as HTMLElement | null;
              if (fb) fb.style.display = 'block';
            }}
          />
          {q.image.description && (
            <p className="text-xs text-ink-600 mt-2 italic" style={{ display: 'none' }}>
              📷 {q.image.description}
            </p>
          )}
        </div>
      )}

      {/* Options avec images */}
      <div className="space-y-3">
        {q.options.map((o) => (
          <button
            key={o.id}
            onClick={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))}
            className={`w-full text-left min-h-[50px] p-4 rounded-2xl border-2 transition-all ${
              chosen === o.id ? 'border-emerald-500 bg-emerald-50 shadow-sm' : 'border-slate-200 bg-white'
            }`}
          >
            {o.image && (
              <img
                src={o.image.url}
                alt={o.image.alt}
                className="max-h-32 w-auto mx-auto rounded-lg bg-white mb-2"
              />
            )}
            {(o.text || !o.image) && (
              <span className="font-medium text-ink-900">
                {o.text || `Opción ${o.id.toUpperCase()}`}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="flex gap-3 pt-4">
        <Button disabled={index === 0} onClick={() => setIndex((i) => i - 1)} className="flex-1 bg-slate-200 text-slate-700 hover:bg-slate-300">
          Anterior
        </Button>
        {index < questions.length - 1 ? (
          <Button onClick={() => setIndex((i) => i + 1)} className="flex-1">Siguiente</Button>
        ) : (
          <Button onClick={finish} className="flex-1 bg-amber-500 hover:bg-amber-600 text-white">Terminar</Button>
        )}
      </div>
    </div>
  );
}