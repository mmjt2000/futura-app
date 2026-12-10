import { useProgress } from '../../store/progressStore';
import { SUBJECTS } from '../../data/subjects';

export function ProgressPage() {
  const { lessons, errors, reset } = useProgress();
  const completed = Object.values(lessons).filter((l) => l.completed);
  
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
    <div className="p-4 space-y-5 pb-24">
      <h1 className="text-2xl font-bold text-ink-900">Mi progreso</h1>

      <section className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-semibold text-ink-900 mb-2">Lecciones completadas</h2>
        <p className="text-3xl font-bold text-emerald-700">{completed.length}</p>
        <p className="text-xs text-ink-500 mt-1">Total: 10 lecciones disponibles.</p>
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-semibold text-ink-900 mb-2">Conceptos a reforzar</h2>
        {topWeak.length === 0 ? (
          <p className="text-sm text-ink-500">¡Excelente! No tienes errores registrados todavía.</p>
        ) : (
          <ul className="space-y-2">
            {topWeak.map(([tag, count]) => (
              <li key={tag} className="flex justify-between items-center text-sm">
                <span className="text-ink-700 capitalize">{tag.replace('-', ' ')}</span>
                <span className="bg-red-100 text-red-700 px-2 py-1 rounded-md text-xs font-bold">{count} error(es)</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-semibold text-ink-900 mb-2">Materias</h2>
        <div className="space-y-2">
          {SUBJECTS.map((s) => {
            const count = completed.filter((l) => l.subjectId === s.id).length;
            return (
              <div key={s.id} className="flex justify-between items-center text-sm border-b border-ink-100 pb-2 last:border-0">
                <span>{s.icon} {s.name}</span>
                <span className="text-ink-500 font-medium">{count} / 1</span>
              </div>
            );
          })}
        </div>
      </section>

      <button onClick={handleReset} className="w-full text-center text-sm text-red-500 font-medium py-4 active:opacity-50 transition">
        Borrar todo mi progreso
      </button>
    </div>
  );
}