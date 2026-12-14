import { useProgress } from '../../store/progressStore';
import { SUBJECTS } from '../../data/subjects';
import { ALL_LESSONS } from '../../data/lessons';
import { ALL_QUESTIONS } from '../../data/questions/bank';
import { Link } from 'react-router-dom';

export function ProgressPage() {
  const { lessons, errors, simulacros, reset } = useProgress();
  const completed = Object.values(lessons).filter((l) => l.completed);
  const totalLessons = ALL_LESSONS.length;
  
  // Trouver les concepts avec le plus d'erreurs
  const errorList = Object.values(errors);
  const weakTags = new Map<string, number>();
  for (const e of errorList) {
    for (const t of e.tags) {
      weakTags.set(t, (weakTags.get(t) ?? 0) + e.count);
    }
  }
  const topWeak = [...weakTags.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  // Pour chaque tag, trouver la leçon associée
  function findLessonForTag(tag: string) {
    const question = ALL_QUESTIONS.find((q) => q.tags.includes(tag));
    if (!question) return null;
    return ALL_LESSONS.find((l) => l.id === question.lessonId) || null;
  }

  function handleReset() {
    if (confirm('¿Seguro que quieres borrar todo tu progreso? Esta acción no se puede deshacer.')) {
      reset();
      alert('Progreso borrado.');
    }
  }

  // Formatage de la durée en mm:ss
  function formatDuration(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  // Séparer les simulacres par type
  const personalizados = simulacros.filter(s => s.type === 'personalizado').slice().reverse();
  const oficiales = simulacros.filter(s => s.type === 'oficial').slice().reverse();

  return (
    <div className="p-4 space-y-6 pb-24">
      <h1 className="text-2xl font-bold text-ink-900 pt-2">Mi progreso</h1>

      <section className="bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-6 shadow-sm border border-emerald-100 text-center">
        <h2 className="font-semibold text-emerald-900 mb-2">Lecciones completadas</h2>
        <div className="text-5xl font-bold text-emerald-600 mb-1">{completed.length}</div>
        <p className="text-xs text-emerald-700/70 font-medium">de {totalLessons} lecciones totales</p>
      </section>

      {/* ===== NOUVELLE SECTION : SIMULACROS ===== */}
      <section className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
        <h2 className="font-bold text-ink-900 mb-4 flex items-center gap-2">
          📝 Historial de Simulacros
        </h2>
        
        {simulacros.length === 0 ? (
          <div className="text-center py-6">
            <div className="text-4xl mb-2">📝</div>
            <p className="text-sm text-ink-500">Aún no has hecho ningún simulacro.</p>
            <Link to="/simulacro" className="inline-block mt-3 text-sm font-bold text-emerald-600 underline">
              Ir a Simulacros →
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Simulacros Personalizados */}
            {personalizados.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                  🎯 Simulacro Personalizado ({personalizados.length})
                </h3>
                <div className="space-y-2">
                  {personalizados.slice(0, 5).map((s, i) => (
                    <div key={i} className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex justify-between items-center">
                      <div>
                        <p className="text-xs text-ink-500">
                          {new Date(s.takenAt).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className="text-sm font-bold text-ink-900">
                          {s.correctCount}/{s.totalQuestions} correctas
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`text-2xl font-bold ${s.percentage >= 80 ? 'text-emerald-600' : s.percentage >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                          {s.percentage}%
                        </p>
                        <p className="text-xs text-ink-500">⏱ {formatDuration(s.durationSeconds)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Simulacros Oficiales */}
            {oficiales.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                  🏛️ Examen Oficial Muestra 2026 ({oficiales.length})
                </h3>
                <div className="space-y-2">
                  {oficiales.slice(0, 5).map((s, i) => (
                    <div key={i} className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex justify-between items-center">
                      <div>
                        <p className="text-xs text-ink-500">
                          {new Date(s.takenAt).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className="text-sm font-bold text-ink-900">
                          {s.correctCount}/{s.totalQuestions} correctas
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`text-2xl font-bold ${s.percentage >= 80 ? 'text-emerald-600' : s.percentage >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                          {s.percentage}%
                        </p>
                        <p className="text-xs text-ink-500">⏱ {formatDuration(s.durationSeconds)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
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
          <div className="space-y-3">
            {topWeak.map(([tag, count]) => {
              const lesson = findLessonForTag(tag);
              return (
                <div key={tag} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-ink-700 capitalize font-medium text-sm">{tag.replace(/-/g, ' ')}</span>
                    <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-md text-xs font-bold">{count} error(es)</span>
                  </div>
                  {lesson ? (
                    <Link 
                      to={`/leccion/${lesson.id}`}
                      className="flex items-center justify-between w-full bg-white p-2 rounded-lg border border-emerald-200 active:bg-emerald-50 transition"
                    >
                      <span className="text-xs text-ink-600 text-left pr-2">
                        <strong>Repasar:</strong> {lesson.title}
                      </span>
                      <span className="text-emerald-600 font-bold text-xs whitespace-nowrap">Ir →</span>
                    </Link>
                  ) : (
                    <p className="text-xs text-ink-400 italic">No se encontró una lección específica para este concepto.</p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
        <h2 className="font-bold text-ink-900 mb-4 flex items-center gap-2">
          📚 Por materia
        </h2>
        <div className="space-y-3">
          {SUBJECTS.map((s) => {
            const count = completed.filter((l) => l.subjectId === s.id).length;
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