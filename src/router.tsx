import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Dashboard } from './features/dashboard/Dashboard';
import { SubjectsPage } from './features/subjects/SubjectsPage';
import { LessonPage } from './features/lesson/LessonPage';
import { SimulacroPage } from './features/simulacro/SimulacroPage';
import { ProgressPage } from './features/progress/ProgressPage';
import { LabsPage } from './features/labs/LabsPage';
import { MathLab } from './features/labs/MathLab';
import { PhysicsLab } from './features/labs/PhysicsLab';
import { ChemLab } from './features/labs/ChemLab';
import { BioLab } from './features/labs/BioLab';
import { PhysLab } from './features/labs/PhysLab';
import { BalanceLab } from './features/labs/BalanceLab';
import { OhmLab } from './features/labs/OhmLab';
import { DnaLab } from './features/labs/DnaLab';
import { SpatialLab } from './features/labs/SpatialLab';
import { ReadingLab } from './features/labs/ReadingLab';
import { MixtureLab } from './features/labs/MixtureLab';
import { GeoLab } from './features/labs/GeoLab';
import { TimelineLab } from './features/labs/TimelineLab';
import { RightsLab } from './features/labs/RightsLab';
import { GeometryLab } from './features/labs/GeometryLab';
import { PunnettLab } from './features/labs/PunnettLab';
import { RefranesLab } from './features/labs/RefranesLab';

function BottomNav() {
  const { pathname } = useLocation();
  const items = [
    { to: '/', label: 'Inicio', icon: '🏠' },
    { to: '/materias', label: 'Materias', icon: '📚' },
    { to: '/labs', label: 'Labos', icon: '🧪' }, // NOUVEAU
    { to: '/simulacro', label: 'Simulacro', icon: '⏱️' },
    { to: '/progreso', label: 'Progreso', icon: '📈' },
  ];

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 pb-safe">
      <nav className="mx-2 mb-4 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/50 flex justify-around p-1">
        {items.map((it) => {
          const isActive = pathname === it.to || (it.to !== '/' && pathname.startsWith(it.to));
          return (
            <Link
              key={it.to}
              to={it.to}
              className={`flex-1 min-h-[56px] flex flex-col items-center justify-center text-[9px] font-medium rounded-xl transition-all duration-200 ${
                isActive ? 'text-emerald-600 bg-emerald-50' : 'text-ink-500 hover:text-ink-900'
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
          <Route path="/labs" element={<LabsPage />} /> {/* NOUVEAU */}
          <Route path="/labs/math" element={<MathLab />} /> {/* NOUVEAU */}
          <Route path="/labs/physics" element={<PhysicsLab />} /> {/* NOUVEAU */}
          <Route path="/labs/chem" element={<ChemLab />} /> {/* NOUVEAU */}
          <Route path="/labs/bio" element={<BioLab />} />
          <Route path="/labs/phys2" element={<PhysLab />} />
          <Route path="/simulacro" element={<SimulacroPage />} />
          <Route path="/progreso" element={<ProgressPage />} />
          <Route path="/labs/balance" element={<BalanceLab />} />
          <Route path="/labs/ohm" element={<OhmLab />} />
          <Route path="/labs/dna" element={<DnaLab />} />
          <Route path="/labs/spatial" element={<SpatialLab />} />
          <Route path="/labs/reading" element={<ReadingLab />} />
          <Route path="/labs/mixture" element={<MixtureLab />} />
          <Route path="/labs/geo" element={<GeoLab />} />
          <Route path="/labs/timeline" element={<TimelineLab />} />
          <Route path="/labs/rights" element={<RightsLab />} />
          <Route path="/labs/geometry" element={<GeometryLab />} />
          <Route path="/labs/punnett" element={<PunnettLab />} />
          <Route path="/labs/refranes" element={<RefranesLab />} />
        </Routes>
      </main>
      <BottomNav />
    </HashRouter>
  );
}