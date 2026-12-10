import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLessonById } from '../../data/lessons';
import { getQuestionsForLesson } from '../../data/questions/bank';
import { useProgress } from '../../store/progressStore';
import { Button } from '../../design/components/Button';

export function LessonPage() {
  const { lessonId } = useParams();
  const lesson = getLessonById(lessonId!);
  const { completeLesson, registerErrors, lessons: progress } = useProgress();
  
  const [mode, setMode] = useState<'read' | 'quiz'>('read');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  if (!lesson) return <div className="p-4">Lección no encontrada</div>;

  const isCompleted = progress[lesson.id]?.completed;
  const questions = getQuestionsForLesson(lesson.id);

  if (mode === 'read') {
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to={`/materia/${lesson.subjectId}`} className="text-sm text-emerald-600 font-medium">← Volver</Link>
        
        <header>
          <h1 className="text-xl font-bold text-ink-900">{lesson.title}</h1>
          <p className="text-sm text-emerald-700 mt-1 font-medium">Objetivo: {lesson.objective}</p>
        </header>

        <section className="space-y-3 text-sm text-ink-700 leading-relaxed">
          {lesson.explanation.map((p: string, i: number) => <p key={i}>{p}</p>)}
        </section>

        <section className="bg-emerald-50 rounded-xl p-4">
          <h2 className="font-semibold text-emerald-900 text-sm mb-2">Conceptos clave</h2>
          <ul className="space-y-2">
            {lesson.keyConcepts.map((c: any, i: number) => (
              <li key={i} className="text-sm">
                <span className="font-medium text-emerald-800">{c.term}:</span> <span className="text-ink-700">{c.definition}</span>
              </li>
            ))}
          </ul>
        </section>

        {lesson.workedExample && (
          <section className="bg-white border border-ink-300 rounded-xl p-4">
            <h2 className="font-semibold text-ink-900 text-sm mb-2">Ejemplo resuelto</h2>
            <p className="text-sm font-medium mb-2">{lesson.workedExample.statement}</p>
            <ol className="list-decimal pl-4 space-y-1 text-sm text-ink-700">
              {lesson.workedExample.steps.map((s: string, i: number) => <li key={i}>{s}</li>)}
            </ol>
            <p className="mt-3 text-sm font-bold text-emerald-700">Resultado: {lesson.workedExample.result}</p>
          </section>
        )}

        <Button onClick={() => setMode('quiz')} className="w-full">
          {isCompleted ? 'Repasar ejercicios' : 'Hacer ejercicios'}
        </Button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="p-4 space-y-4 pb-24">
        <p className="text-sm text-ink-500">Aún no hay ejercicios para esta lección.</p>
        <Button onClick={() => setMode('read')} className="w-full">Volver al texto</Button>
      </div>
    );
  }

  const q = questions[currentQ];
  const selected = answers[q.id];
  const isCorrect = selected === q.correctOptionId;

  function handleValidate() {
    if (!selected) return;
    setShowResult(true);
    if (!isCorrect) {
      registerErrors([{ questionId: q.id, subjectId: lesson!.subjectId, tags: q.tags }]);
    }
  }

  function handleNext() {
    if (currentQ < questions.length - 1) {
      setCurrentQ((i) => i + 1);
      setShowResult(false);
    } else {
      completeLesson(lesson!.id, lesson!.subjectId);
      setMode('read');
      alert('¡Lección completada!');
    }
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex justify-between items-center">
        <span className="text-sm text-ink-500">Ejercicio {currentQ + 1} de {questions.length}</span>
        <button onClick={() => setMode('read')} className="text-sm text-ink-500 underline">Volver al texto</button>
      </div>

      <h2 className="text-lg font-semibold text-ink-900">{q.prompt}</h2>

      <div className="space-y-2">
        {q.options.map((opt: any) => (
          <button
            key={opt.id}
            disabled={showResult}
            onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt.id }))}
            className={`w-full text-left min-h-[44px] p-3 rounded-xl border transition ${
              selected === opt.id ? 'border-emerald-500 bg-emerald-50' : 'border-ink-300 bg-white'
            } ${showResult && opt.id === q.correctOptionId ? 'border-emerald-600 bg-emerald-100' : ''}
            ${showResult && selected === opt.id && !isCorrect ? 'border-red-500 bg-red-50' : ''}`}
          >
            {opt.text}
          </button>
        ))}
      </div>

      {showResult && (
        <div className={`p-4 rounded-xl text-sm ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-red-50 text-red-900'}`}>
          <p className="font-bold mb-1">{isCorrect ? '✅ Correcto' : '❌ Incorrecto'}</p>
          <p>{q.explanation}</p>
        </div>
      )}

      {!showResult ? (
        <Button onClick={handleValidate} disabled={!selected} className="w-full">Validar respuesta</Button>
      ) : (
        <Button onClick={handleNext} className="w-full">
          {currentQ < questions.length - 1 ? 'Siguiente pregunta' : 'Terminar lección'}
        </Button>
      )}
    </div>
  );
}