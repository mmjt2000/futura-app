import { useParams, Link } from 'react-router-dom';
import { SUBJECTS } from '../../data/subjects';
import { getLessonsBySubject } from '../../data/lessons';
import { useProgress } from '../../store/progressStore';

export function SubjectsPage() {
  const { subjectId } = useParams();
  const { lessons: progress } = useProgress();

  // Si une matière est sélectionnée, on affiche ses leçons
  if (subjectId) {
    const subject = SUBJECTS.find((s) => s.id === subjectId);
    const lessons = getLessonsBySubject(subjectId);

    if (!subject) return <div className="p-4">Materia no encontrada</div>;

    return (
      <div className="p-4 space-y-4">
        <Link to="/materias" className="text-sm text-emerald-600 font-medium">← Volver a materias</Link>
        <header className="flex items-center gap-3 mt-2">
          <span className="text-3xl">{subject.icon}</span>
          <div>
            <h1 className="text-xl font-bold text-ink-900">{subject.name}</h1>
            <p className="text-xs text-ink-500">{subject.description}</p>
          </div>
        </header>

        <div className="space-y-3 mt-4">
          {lessons.length === 0 ? (
            <p className="text-sm text-ink-500">Próximamente más lecciones...</p>
          ) : (
            lessons.map((lesson) => {
              const isDone = progress[lesson.id]?.completed;
              return (
                <Link key={lesson.id} to={`/leccion/${lesson.id}`} className="block bg-white rounded-xl p-4 shadow-sm border border-transparent active:border-emerald-500 transition">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-ink-900">{lesson.title}</h3>
                    {isDone && <span className="text-emerald-500 text-sm">✓</span>}
                  </div>
                  <p className="text-xs text-ink-500 mt-1 line-clamp-2">{lesson.objective}</p>
                </Link>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // Sinon, on affiche la liste des 10 matières
  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold text-ink-900">Materias</h1>
      <div className="grid grid-cols-2 gap-3">
        {SUBJECTS.map((s) => (
          <Link key={s.id} to={`/materia/${s.id}`} className="bg-white rounded-xl p-3 shadow-sm active:scale-95 transition">
            <div className="text-2xl">{s.icon}</div>
            <div className="text-sm font-medium text-ink-900 mt-1">{s.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}