import { useState } from 'react';
import { SUBJECTS } from '../../data/subjects';
import { ECOEMS_2026 } from '../../data/ecoems2026';
import { useProgress } from '../../store/progressStore';
import { Link } from 'react-router-dom';
import { motivationalPhrases } from '../../data/motivation';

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
  const totalLessons = 95;
  const globalPct = Math.round((completed / totalLessons) * 100);
  const [showGuide, setShowGuide] = useState(false);

  // Message de bienvenue dynamique (change selon l'heure)
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '¡Buenos días';
    if (hour < 19) return '¡Buenas tardes';
    return '¡Buenas noches';
  };

  // Phrase du jour (change chaque jour à minuit)
  const getPhraseOfTheDay = () => {
    const dayOfYear = Math.floor(
      (new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    return motivationalPhrases[dayOfYear % motivationalPhrases.length];
  };

  return (
    <div className="p-4 space-y-6 pb-6">
      {/* En-tête avec photo et message motivant */}
      <header className="pt-2 flex items-center gap-4">
        <img 
          src="/maryse.jpg" 
          alt="Maryse" 
          className="w-20 h-20 rounded-full object-cover border-4 border-emerald-200 shadow-md"
        />
        <div>
          <p className="text-emerald-700 text-sm font-medium">{getGreeting()}, {studentName}!</p>
          <h1 className="text-2xl font-bold text-ink-900 leading-tight">
            Tu futuro empieza hoy ✨
          </h1>
          <p className="text-ink-500 text-xs mt-1">
            Mi objetivo: ingresar a la UNAM. ¡Vamos por ello!
          </p>
        </div>
      </header>

      {/* 🌟 PHRASE DU JOUR */}
      <section className="bg-gradient-to-br from-purple-50 to-white p-4 rounded-2xl border border-purple-100 shadow-sm">
        <p className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-1">💡 Frase del día</p>
        <p className="text-sm text-ink-800 font-medium italic">
          "{getPhraseOfTheDay()}"
        </p>
      </section>

      {/* Bouton Guide */}
      <button 
        onClick={() => setShowGuide(!showGuide)}
        className="w-full bg-blue-50 text-blue-700 p-4 rounded-2xl border border-blue-100 flex justify-between items-center active:scale-[0.98] transition"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎓</span>
          <div className="text-left">
            <h2 className="font-bold">¿Cómo usar FUTURAMA?</h2>
            <p className="text-xs text-blue-600">Tu guía para prepararte para el ECOEMS</p>
          </div>
        </div>
        <span className="text-xl">{showGuide ? '▲' : '▼'}</span>
      </button>

      {/* Contenu du guide */}
      {showGuide && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="space-y-2">
            <h3 className="font-bold text-ink-900 text-sm">🎯 El objetivo</h3>
            <p className="text-xs text-ink-600 leading-relaxed">
              FUTURAMA está diseñada para prepararte para el examen de admisión <strong>ECOEMS</strong> (UNAM/IPN). Aquí no solo memorizas: practicas, corriges tus errores y descubres cómo mejorar.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-ink-900 text-sm">🧭 ¿Cómo usar cada sección?</h3>
            
            <div className="flex gap-3 items-start">
              <span className="text-xl">📚</span>
              <div>
                <p className="text-xs font-bold text-ink-800">Materias</p>
                <p className="text-[11px] text-ink-500">Estudia las lecciones a tu ritmo. Cada una tiene un curso corto, ejemplos resueltos y 5 preguntas para practicar.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <span className="text-xl">🧪</span>
              <div>
                <p className="text-xs font-bold text-ink-800">Laboratorios</p>
                <p className="text-[11px] text-ink-500">Experimenta con conceptos difíciles (gráficas, fuerzas, genética). Ideal para entender "el porqué" de las cosas.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <span className="text-xl">⏱️</span>
              <div>
                <p className="text-xs font-bold text-ink-800">Simulacro</p>
                <p className="text-[11px] text-ink-500">Haz exámenes cronometrados con el formato real (128 preguntas, 3 horas). Úsalo para medir tu tiempo y resistencia.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <span className="text-xl">📈</span>
              <div>
                <p className="text-xs font-bold text-ink-800">Progreso</p>
                <p className="text-[11px] text-ink-500">Revisa qué materias dominas y cuáles necesitas reforzar. La app guarda tus errores para que sepas dónde enfocarte.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 mt-2">
            <p className="text-xs text-emerald-800 font-medium text-center">
              💡 Consejo: Estudia 45 minutos al día, 5 días a la semana. ¡La constancia es la clave!
            </p>
          </div>
        </div>
      )}

      {/* Bloc Progression */}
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

      {/* Accès rapide Simulacro */}
      <Link to="/simulacro" className="block bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-3xl p-5 shadow-lg shadow-emerald-200 active:scale-95 transition">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <span>📝</span> Simulacro de práctica
        </h2>
        <p className="text-emerald-50 text-sm mt-1">
          Examen cronometrado de {ECOEMS_2026.totalQuestions} preguntas.
        </p>
      </Link>

      {/* Grille des matières */}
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

      {/* Footer */}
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