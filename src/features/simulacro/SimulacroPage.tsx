import { Link } from 'react-router-dom';

export function SimulacroPage() {
  return (
    <div className="p-4 space-y-6">
      <Link to="/" className="text-sm text-emerald-600 font-medium">← Volver</Link>
      <h1 className="text-2xl font-bold text-ink-900">Simulacros</h1>
      <p className="text-sm text-ink-500">Esta es una prueba de que la página funciona.</p>
    </div>
  );
}