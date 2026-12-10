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
  const totalLessons = 46;
  const globalPct = Math.round((completed / totalLessons) * 100);

  return (
    <div className="p-4 space-y-6 pb-6">
      <header className="pt-2">
        <p className="text-emerald-700 text-sm font-medium">Hola,</p>
        <h1 className="text-3xl font-bold text-ink-900">{studentName} ✨</h1>
        <p className="text-ink-500 text-sm mt-1">Mi objetivo: ingresar a la UNAM.</p>
      </header>

      <section className="bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-5 shadow-sm border border-emerald-100">
        <div className="flex justify-between text-sm mb-3">
          <span className="text-emerald-900 font-semibold">Progreso general</span>
          <span className="font-bold text-emerald-700">{globalPct}%</span>
        </div>
        <ProgressBar value={globalPct} />
        <p className="text-xs text-emerald-700/70 mt-3 font-medium">
          Meta diaria: {dailyGoalMinutes} min · {completed} de {totalLessons} lecciones
        </p>
      </section>

      <Link to="/simulacro" className="block bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-3xl p-5 shadow-lg shadow-emerald-200 active:scale-95 transition">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <span>📝</span> Simulacro de práctica
        </h2>
        <p className="text-emerald-50 text-sm mt-1">
          Examen cronometrado de {ECOEMS_2026.totalQuestions} preguntas.
        </p>
      </Link>

      <section>
        <h2 className="font-bold text-ink-900 mb-3 text-lg">Materias</h2>
        <div className="grid grid-cols-2 gap-3">
          {SUBJECTS.map((s) => (
            <Link
              key={s.id}
              to={`/materia/${s.id}`}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-95 transition flex flex-col items-start gap-2 relative overflow-hidden"
            >
              <div 
                className="absolute left-0 top-0 bottom-0 w-1.5" 
                style={{ backgroundColor: s.color }} 
              />
              <div className="text-3xl">{s.icon}</div>
              <div className="text-sm font-semibold text-ink-900 leading-tight">{s.name}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="bg-slate-100 p-4 rounded-2xl">
        <p className="text-[11px] text-ink-500 leading-snug">
          {ECOEMS_2026.disclaimer}
        </p>
        <p className="text-[10px] text-ink-400 mt-2 font-medium">
          Última verificación: {ECOEMS_2026.lastVerified}.
        </p>
      </div>
    </div>
  );
}