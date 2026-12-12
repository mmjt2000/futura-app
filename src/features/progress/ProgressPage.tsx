import { useProgress } from '../../store/progressStore';
import { SUBJECTS } from '../../data/subjects';
import { ALL_LESSONS } from '../../data/lessons';

export function ProgressPage() {
  const { lessons, errors, reset } = useProgress();
  const completed = Object.values(lessons).filter((l) => l.completed);
  const totalLessons = ALL_LESSONS.length; // Calcul dynamique (90)
  
  // Trouver les concepts avec le plus d'erreurs
  const errorList = Object.values(errors);
  const weakTags = new Map<string, number>();
  for (const e of errorList) {
    for (const t of e.tags) {
      weakTags.set(t, (weakTags.get(t) ?? 0) + e.count);
    }
  }
  const topWeak = [...weakTags.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

  function handleReset() {
    if (confirm('¿Seguro que quieres borrar todo tu progreso? Esta acción no se puede deshacer.')) {
      reset();
      alert('Progreso borrado.');
    }
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <h1 className="text-2xl font-bold text-ink-900 pt-2">Mi progreso</h1>

      <section className="bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-6 shadow-sm border border-emerald-100 text-center">
        <h2 className="font-semibold text-emerald-900 mb-2">Lecciones completadas</h2>
        <div className="text-5xl font-bold text-emerald-600 mb-1">{completed.length}</div>
        <p className="text-xs text-emerald-700/70 font-medium">de {totalLessons} lecciones totales</p>
      </section>

      <section className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
        <h2 className="font-bold text-ink-900 mb-4 flex items-center gap-2">
          🎯 Conceptos a reforzar
        </h2>
        {topWeak.length === 0 ? (
          <div className="text-center py-6">
            <div className="text-4xl mb-2">🌟</div>
            <p className="text-sm text-ink-500">¡Excelente! No tienes errores registrados todavía.</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {topWeak.map(([tag, count]) => (
              <li key={tag} className="flex justify-between items-center text-sm bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-ink-700 capitalize font-medium">{tag.replace('-', ' ')}</span>
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-xs font-bold">{count} error(es)</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
        <h2 className="font-bold text-ink-900 mb-4 flex items-center gap-2">
          📚 Por materia
        </h2>
        <div className="space-y-3">
          {SUBJECTS.map((s) => {
            const count = completed.filter((l) => l.subjectId === s.id).length;
            // Calcule le nombre total de leçons pour cette matière dynamiquement
            const total = ALL_LESSONS.filter((l) => l.subjectId === s.id).length;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            
            return (
              <div key={s.id} className="space-y-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-ink-700 flex items-center gap-2">
                    <span className="text-lg">{s.icon}</span> {s.name}
                  </span>
                  <span className="text-ink-500 text-xs font-bold">{count} / {total}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full transition-all" 
                    style={{ width: `${pct}%`, backgroundColor: s.color }} 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <button onClick={handleReset} className="w-full text-center text-sm text-red-500 font-medium py-4 active:opacity-50 transition bg-white rounded-2xl border border-red-100">
        Borrar todo mi progreso
      </button>
    </div>
  );
}