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
      <div className="p-4 space-y-5 pb-24">
        <Link to="/materias" className="text-sm text-emerald-600 font-medium flex items-center gap-1">
          ← Volver a materias
        </Link>
        
        <header className="flex items-center gap-4 mt-2">
          <div 
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-sm"
            style={{ backgroundColor: `${subject.color}20` }} // 20% d'opacité
          >
            {subject.icon}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-ink-900">{subject.name}</h1>
            <p className="text-xs text-ink-500 mt-1">{subject.description}</p>
          </div>
        </header>

        <div className="space-y-3 mt-6">
          {lessons.length === 0 ? (
            <p className="text-sm text-ink-500 bg-white p-4 rounded-xl">Próximamente más lecciones...</p>
          ) : (
            lessons.map((lesson) => {
              const isDone = progress[lesson.id]?.completed;
              return (
                <Link 
                  key={lesson.id} 
                  to={`/leccion/${lesson.id}`} 
                  className="block bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-[0.98] transition relative overflow-hidden"
                >
                  {/* Indicateur de couleur de la matière */}
                  <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: subject.color }} />
                  
                  <div className="flex justify-between items-start pl-2">
                    <div className="pr-4">
                      <h3 className="font-semibold text-ink-900 text-[15px] leading-tight">{lesson.title}</h3>
                      <p className="text-xs text-ink-500 mt-1 line-clamp-2">{lesson.objective}</p>
                    </div>
                    {isDone ? (
                      <div className="bg-emerald-100 text-emerald-600 p-1.5 rounded-full flex-shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                    ) : (
                      <div className="bg-slate-100 text-slate-400 p-1.5 rounded-full flex-shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                      </div>
                    )}
                  </div>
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
    <div className="p-4 space-y-5 pb-24">
      <h1 className="text-2xl font-bold text-ink-900 pt-2">Materias</h1>
      <div className="grid grid-cols-2 gap-3">
        {SUBJECTS.map((s) => (
          <Link 
            key={s.id} 
            to={`/materia/${s.id}`} 
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-95 transition flex flex-col items-start gap-2 relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: s.color }} />
            <div className="text-3xl">{s.icon}</div>
            <div className="text-sm font-semibold text-ink-900 leading-tight">{s.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}