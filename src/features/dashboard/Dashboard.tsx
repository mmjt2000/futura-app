import { SUBJECTS } from '../../data/subjects';
import { ECOEMS_2026 } from '../../data/ecoems2026';
import { useProgress } from '../../store/progressStore';
import { Link } from 'react-router-dom';

function ProgressBar({ value }: { value: number }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden">
      <div className="h-full bg-emerald-500 transition-all" style={{ width: `${v}%` }} />
    </div>
  );
}

export function Dashboard() {
  const { studentName, dailyGoalMinutes, lessons } = useProgress();
  const completed = Object.values(lessons).filter((l) => l.completed).length;
  const totalLessons = 46; // On a maintenant 46 leçons au total
  const globalPct = Math.round((completed / totalLessons) * 100);

  return (
    <div className="p-4 space-y-5 pb-6">
      <header>
        <p className="text-emerald-700 text-sm">Hola,</p>
        <h1 className="text-2xl font-bold text-ink-900">{studentName} 👋</h1>
        <p className="text-ink-500 text-sm mt-1">Mi objetivo: ingresar a la UNAM.</p>
      </header>

      <section className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-ink-700">Progreso general</span>
          <span className="font-semibold text-emerald-700">{globalPct}%</span>
        </div>
        <ProgressBar value={globalPct} />
        <p className="text-xs text-ink-500 mt-2">
          Meta diaria: {dailyGoalMinutes} min · {completed} lecciones completadas de {totalLessons}
        </p>
      </section>

      <Link to="/simulacro" className="block bg-emerald-600 text-white rounded-2xl p-4 shadow-sm active:scale-95 transition">
        <h2 className="font-bold text-lg">📝 Simulacro de práctica</h2>
        <p className="text-emerald-100 text-sm mt-1">
          Examen cronometrado de {ECOEMS_2026.totalQuestions} preguntas.
        </p>
      </Link>

      <section>
        <h2 className="font-semibold text-ink-900 mb-2">Materias</h2>
        <div className="grid grid-cols-2 gap-3">
          {SUBJECTS.map((s) => (
            <Link
              key={s.id}
              to={`/materia/${s.id}`}
              className="bg-white rounded-xl p-3 shadow-sm active:scale-95 transition"
            >
              <div className="text-2xl">{s.icon}</div>
              <div className="text-sm font-medium text-ink-900 mt-1">{s.name}</div>
            </Link>
          ))}
        </div>
      </section>

      <p className="text-[11px] text-ink-500 leading-snug pb-4">
        {ECOEMS_2026.disclaimer}
      </p>
    </div>
  );
}