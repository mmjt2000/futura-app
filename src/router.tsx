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
    <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-ink-300 flex z-50">
      {items.map((it) => (
        <Link
          key={it.to}
          to={it.to}
          className={`flex-1 min-h-[56px] flex flex-col items-center justify-center text-xs ${
            pathname === it.to ? 'text-emerald-600 font-semibold' : 'text-ink-500'
          }`}
        >
          <span className="text-lg">{it.icon}</span>
          {it.label}
        </Link>
      ))}
    </nav>
  );
}

export function AppRouter() {
  return (
    <HashRouter>
      <main className="pb-20 max-w-md mx-auto min-h-screen">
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