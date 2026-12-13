import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_QUESTIONS } from '../../data/questions/bank';
import { EXAMEN_OFICIAL_2026 } from '../../data/questions/examen-oficial-2026';
import { useProgress } from '../../store/progressStore';
import { Button } from '../../design/components/Button';
import type { Question, SubjectId } from '../../data/types';

// ============================================================
// IMAGES DU SIMULACRO OFFICIEL (15 figures extraites des PDFs)
// Clé = id de la question.
// L'URL pointe dans /public/images/examen-oficial/
// (le dossier "public" n'apparaît PAS dans l'URL côté navigateur)
// ============================================================
const SIMULACRO_IMAGES: Record<
  string,
  { url: string; alt: string; desc: string }
> = {
  'oficial-q36': {
    url: '/images/examen-oficial/q36-tabla-frecuencias.png',
    alt: 'Tabla de frecuencias',
    desc: 'Tabla de calificaciones (6–10) con frecuencias relativas. La frecuencia relativa de 8 = 0.25.',
  },
  'oficial-q40': {
    url: '/images/examen-oficial/q40-paralelogramo.png',
    alt: 'Paralelogramo',
    desc: 'Paralelogramo con base 6 m y altura 4 m.',
  },
  'oficial-q45': {
    url: '/images/examen-oficial/q45-serie-triangulos.png',
    alt: 'Serie de triángulos',
    desc: 'Serie de triángulos con rotación. ⚠️ Las figuras de las opciones A–D aún no están integradas.',
  },
  'oficial-q46': {
    url: '/images/examen-oficial/q46-serie-circulos.png',
    alt: 'Serie de círculos',
    desc: 'Serie de círculos con porción sombreada que rota. ⚠️ Figuras de opciones A–D pendientes.',
  },
  'oficial-q47': {
    url: '/images/examen-oficial/q47-serie-puntos.png',
    alt: 'Serie de puntos',
    desc: 'Serie de figuras con puntos conectados en crecimiento.',
  },
  'oficial-q48': {
    url: '/images/examen-oficial/q48-serie-letras.png',
    alt: 'Serie de letras',
    desc: 'Serie de letras J, I, O, ?. ⚠️ Figuras de opciones A–D pendientes.',
  },
  'oficial-q49': {
    url: '/images/examen-oficial/q49-cubo-desarrollo.png',
    alt: 'Desarrollo de cubo',
    desc: 'Desarrollo plano de un cubo con símbolos. ⚠️ Figuras de opciones A–D pendientes.',
  },
  'oficial-q50': {
    url: '/images/examen-oficial/q50-caja-armada.png',
    alt: 'Caja rectangular',
    desc: 'Caja rectangular en desarrollo plano con caras sombreadas. ⚠️ Figuras de opciones A–D pendientes.',
  },
  'oficial-q51': {
    url: '/images/examen-oficial/q51-cubos-apilados.png',
    alt: 'Cubos apilados',
    desc: 'Figura 3D de cubos apilados. ⚠️ Figuras de opciones A–D pendientes.',
  },
  'oficial-q52': {
    url: '/images/examen-oficial/q52-dado-girado.png',
    alt: 'Dado con letras',
    desc: 'Dado con letras U, A, E. ⚠️ Figuras de opciones A–D pendientes.',
  },
  'oficial-q54': {
    url: '/images/examen-oficial/q54-circulo-numeros.png',
    alt: 'Círculo con números',
    desc: 'Círculo en 6 sectores: ?, 4, 10, 5, 12, 30.',
  },
  'oficial-q69': {
    url: '/images/examen-oficial/q69-grafica-velocidad.png',
    alt: 'Gráfica velocidad',
    desc: 'Gráfica velocidad vs. tiempo con distintos intervalos.',
  },
  'oficial-q70': {
    url: '/images/examen-oficial/q70-grafica-viaje.png',
    alt: 'Gráfica del viaje',
    desc: 'Gráfica velocidad vs. tiempo: aceleración, meseta y desaceleración.',
  },
  'oficial-q71': {
    url: '/images/examen-oficial/q71-cajas-fuerza.png',
    alt: 'Cajas A y B',
    desc: 'Dos cajas (A 3 kg, B 2 kg) empujadas con fuerza neta de 15 N.',
  },
  'oficial-q106': {
    url: '/images/examen-oficial/q106-coordenadas.png',
    alt: 'Coordenadas',
    desc: 'Mapa con cuadrícula de coordenadas geográficas, punto II.',
  },
};

// Questions spatiales dont les 4 options A/B/C/D sont des images
// (non intégrées pour l'instant) → on les filtre du mode officiel
// pour que l'élève ne soit pas bloqué sur des boutons vides.
const SPATIAL_NO_OPTIONS = new Set([
  'oficial-q45',
  'oficial-q46',
  'oficial-q48',
  'oficial-q49',
  'oficial-q50',
  'oficial-q51',
  'oficial-q52',
]);

const DISTRIBUTION: { subjectId: SubjectId; count: number }[] = [
  { subjectId: 'habilidad-verbal', count: 16 },
  { subjectId: 'habilidad-matematica', count: 16 },
  { subjectId: 'espanol', count: 12 },
  { subjectId: 'matematicas', count: 12 },
  { subjectId: 'biologia', count: 12 },
  { subjectId: 'fisica', count: 12 },
  { subjectId: 'quimica', count: 12 },
  { subjectId: 'historia', count: 12 },
  { subjectId: 'geografia', count: 12 },
  { subjectId: 'formacion-civica', count: 12 },
];

export function SimulacroPage() {
  const [mode, setMode] = useState<'menu' | 'personalizado' | 'oficial'>('menu');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const registerErrors = useProgress((s) => s.registerErrors);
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
    // On filtre les questions spatiales dont les options sont des images
    // (sinon l'élève voit "Opción A/B/C/D" vides et ne peut pas répondre)
    return EXAMEN_OFICIAL_2026
      .filter((q) => !SPATIAL_NO_OPTIONS.has(q.id))
      .sort(() => Math.random() - 0.5);
  }, [mode, startedAt]);

  const questions =
    mode === 'personalizado' ? personalQuestions : officialQuestions;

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
    setSubmitted(true);
  }

  function resetSimulacro() {
    setMode('menu');
    setStartedAt(null);
    setSubmitted(false);
    setAnswers({});
    setIndex(0);
  }

  // ============================================================
  // MENU
  // ============================================================
  if (mode === 'menu') {
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link
          to="/"
          className="text-sm text-emerald-600 font-medium flex items-center gap-1"
        >
          ← Volver
        </Link>

        <div className="text-center mt-6">
          <div className="text-5xl mb-4">📝</div>
          <h1 className="text-3xl font-bold text-ink-900">Simulacros</h1>
          <p className="text-sm text-ink-500 mt-2">
            Elige el tipo de examen que quieres practicar
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => start('personalizado')}
            className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 text-left active:scale-95 transition"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">🎯</div>
              <div>
                <h2 className="font-bold text-ink-900 text-lg">
                  Simulacro Personalizado
                </h2>
                <p className="text-xs text-ink-500">
                  128 preguntas de nuestro banco personalizado (530+ preguntas).
                </p>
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
                <h2 className="font-bold text-ink-900 text-lg">
                  Examen Oficial Muestra 2026
                </h2>
                <p className="text-xs text-ink-500">
                  121 preguntas oficiales (7 preguntas espaciales excluidas: sus
                  opciones son imágenes aún no integradas).
                </p>
              </div>
            </div>
          </button>
        </div>

        <div className="bg-amber-50 text-amber-800 text-xs p-4 rounded-xl border border-amber-200">
          ⚠️ Estos son ejercicios de práctica. No reproducen el formato oficial
          ECOEMS 2027.
        </div>
      </div>
    );
  }

  // ============================================================
  // RÉSULTATS
  // ============================================================
  if (submitted) {
    const correctCount = questions.filter(
      (q) => answers[q.id] === q.correctOptionId
    ).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    const isGood = pct >= 80;
    const isAverage = pct >= 50 && pct < 80;

    return (
      <div className="p-4 space-y-6 pb-24">
        <h1 className="text-2xl font-bold text-ink-900 text-center">
          Resultados
        </h1>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center">
          <div
            className={`text-6xl font-bold mb-2 ${
              isGood
                ? 'text-emerald-500'
                : isAverage
                ? 'text-amber-500'
                : 'text-red-500'
            }`}
          >
            {pct}%
          </div>
          <p className="text-sm font-medium text-ink-700">
            {correctCount} de {questions.length} correctas
          </p>
          <p className="text-xs text-ink-500 mt-2">
            {isGood
              ? '¡Excelente trabajo! Estás lista.'
              : isAverage
              ? '¡Buen intento! Sigue practicando.'
              : 'No te rindas, repasa los errores.'}
          </p>
        </div>

        <div className="space-y-3">
          {questions.map((q, i) => {
            const chosen = answers[q.id];
            const ok = chosen === q.correctOptionId;
            const img = SIMULACRO_IMAGES[q.id];
            // Retire la description "(...)" du prompt si on a l'image
            const promptClean = img
              ? q.prompt.replace(/\s*\([^)]*\)\s*$/, '')
              : q.prompt;

            return (
              <div
                key={q.id}
                className={`p-4 rounded-2xl border-2 ${
                  ok
                    ? 'bg-emerald-50 border-emerald-100'
                    : 'bg-red-50 border-red-100'
                }`}
              >
                <p className="text-sm font-semibold text-ink-900 mb-2">
                  {i + 1}. {promptClean}
                </p>

                {img && (
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="max-h-40 w-auto mx-auto rounded-lg border border-slate-200 mb-2"
                  />
                )}

                <p className="text-xs mt-1 font-medium">
                  {ok ? (
                    <span className="text-emerald-700">✅ Correcto</span>
                  ) : (
                    <span className="text-red-700">
                      ❌ Tu respuesta:{' '}
                      {q.options.find((o: any) => o.id === chosen)?.text ?? '—'}
                      <br />
                      ✅ Correcta:{' '}
                      {q.options.find((o: any) => o.id === q.correctOptionId)
                        ?.text}
                    </span>
                  )}
                </p>
                <p className="text-xs text-ink-600 mt-2 bg-white/50 p-2 rounded-lg">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>

        <Button onClick={resetSimulacro} className="w-full py-4 bg-ink-700">
          Hacer otro simulacro
        </Button>
        <Link
          to="/"
          className="block text-center text-sm text-emerald-600 font-medium mt-2"
        >
          Volver al inicio
        </Link>
      </div>
    );
  }

  // ============================================================
  // CHARGEMENT
  // ============================================================
  if (questions.length === 0) {
    return <div className="p-4">Cargando preguntas...</div>;
  }

  // ============================================================
  // EXAMEN
  // ============================================================
  const q = questions[index];
  const chosen = answers[q.id];
  const hours = String(Math.floor(remaining / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');

  const img = SIMULACRO_IMAGES[q.id];
  // Retire la description "(...)" du prompt si on a l'image (évite le doublon)
  const promptClean = img ? q.prompt.replace(/\s*\([^)]*\)\s*$/, '') : q.prompt;

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex justify-between items-center bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
        <span className="text-sm font-bold text-ink-700">
          Pregunta {index + 1}/{questions.length}
        </span>
        <span
          className={`text-sm font-mono font-bold px-3 py-1 rounded-lg ${
            remaining < 300
              ? 'bg-red-100 text-red-600 animate-pulse'
              : 'bg-emerald-100 text-emerald-700'
          }`}
        >
          ⏱ {hours}:{minutes}:{seconds}
        </span>
      </div>

      <h2 className="text-xl font-semibold text-ink-900 leading-snug">
        {promptClean}
      </h2>

      {/* Image du prompt (si elle existe pour cette question) */}
      {img && (
        <div className="my-4 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
          <img
            src={img.url}
            alt={img.alt}
            className="max-h-72 w-auto mx-auto rounded-lg bg-white"
            onError={(e) => {
              // Fallback : si l'image 404 (nom mal orthographié, etc.),
              // on cache l'image et on affiche la description textuelle
              e.currentTarget.style.display = 'none';
              const fb = e.currentTarget.nextElementSibling as HTMLElement | null;
              if (fb) fb.style.display = 'block';
            }}
          />
          <p
            className="text-xs text-ink-600 mt-2 italic"
            style={{ display: 'none' }}
          >
            📷 {img.desc}
          </p>
        </div>
      )}

      <div className="space-y-3">
        {q.options.map((o: any) => (
          <button
            key={o.id}
            onClick={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))}
            className={`w-full text-left min-h-[50px] p-4 rounded-2xl border-2 transition-all ${
              chosen === o.id
                ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                : 'border-slate-200 bg-white'
            }`}
          >
            <span className="font-medium text-ink-900">{o.text}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          disabled={index === 0}
          onClick={() => setIndex((i) => i - 1)}
          className="flex-1 bg-slate-200 text-slate-700 hover:bg-slate-300"
        >
          Anterior
        </Button>
        {index < questions.length - 1 ? (
          <Button onClick={() => setIndex((i) => i + 1)} className="flex-1">
            Siguiente
          </Button>
        ) : (
          <Button
            onClick={finish}
            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white"
          >
            Terminar
          </Button>
        )}
      </div>
    </div>
  );
}