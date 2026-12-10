import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Dashboard } from './features/dashboard/Dashboard';
import { SubjectsPage } from './features/subjects/SubjectsPage';
import { LessonPage } from './features/lesson/LessonPage';
import { SimulacroPage } from './features/simulacro/SimulacroPage';
import { ProgressPage } from './features/progress/ProgressPage';

function BottomNav() {
  const { pathname } = useLocation();
  const items = [
    { to: '/', label: 'Inicio', icon: '🏠' },
    { to: '/materias', label: 'Materias', icon: '📚' },
    { to: '/simulacro', label: 'Simulacro', icon: '⏱️' },
    { to: '/progreso', label: 'Progreso', icon: '📈' },
  ];

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 pb-safe">
      <nav className="mx-4 mb-4 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/50 flex justify-around p-1">
        {items.map((it) => {
          const isActive = pathname === it.to || (it.to !== '/' && pathname.startsWith(it.to));
          return (
            <Link
              key={it.to}
              to={it.to}
              className={`flex-1 min-h-[56px] flex flex-col items-center justify-center text-[10px] font-medium rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'text-emerald-600 bg-emerald-50' 
                  : 'text-ink-500 hover:text-ink-900'
              }`}
            >
              <span className={`text-xl mb-0.5 ${isActive ? 'scale-110' : ''} transition-transform`}>
                {it.icon}
              </span>
              {it.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function AppRouter() {
  return (
    <HashRouter>
      <main className="pb-28 max-w-md mx-auto min-h-screen">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/materias" element={<SubjectsPage />} />
          <Route path="/materia/:subjectId" element={<SubjectsPage />} />
          <Route path="/leccion/:lessonId" element={<LessonPage />} />
          <Route path="/simulacro" element={<SimulacroPage />} />
          <Route path="/progreso" element={<ProgressPage />} />
        </Routes>
      </main>
      <BottomNav />
    </HashRouter>
  );
}