import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export function PhysicsLab() {
  const [gravity, setGravity] = useState(9.8);
  const [isFalling, setIsFalling] = useState(false);
  const [time, setTime] = useState(0);
  
  // Calculs de la chute
  const height = 100 - (0.5 * gravity * (time * time) * 5); 
  const currentHeight = Math.max(0, height);
  const velocity = gravity * time;

  useEffect(() => {
    if (!isFalling || currentHeight <= 0) return;
    const interval = setInterval(() => setTime((t) => t + 0.1), 100);
    return () => clearInterval(interval);
  }, [isFalling, currentHeight]);

  function reset() { setTime(0); setIsFalling(false); }
  function start() { reset(); setIsFalling(true); }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🍎 Caída Libre</h1>
        <p className="text-sm text-ink-500 mt-1">Observa cómo cae un objeto según la gravedad.</p>
      </div>

      {/* LIEN VERS LA LEÇON */}
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center mb-4">
        <p className="text-sm text-blue-900 font-medium mb-1">
          💡 ¿No recuerdas las fórmulas?
        </p>
        <Link to="/leccion/fis-l5" className="text-sm font-bold text-blue-700 underline">
          Repasa la teoría aquí →
        </Link>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="relative h-64 bg-slate-50 rounded-xl overflow-hidden border border-slate-200 flex justify-center">
          <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-50 text-xs text-slate-400">
            <div className="border-t border-slate-300 w-full">100m</div>
            <div className="border-t border-slate-300 w-full">50m</div>
            <div className="border-t border-slate-300 w-full">0m</div>
          </div>
          <div className="absolute text-4xl transition-all duration-100 ease-linear" style={{ top: `${100 - currentHeight}%`, left: '50%', transform: 'translateX(-50%)' }}>
            🍎
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-ink-700">Gravedad:</span>
            <span className="font-bold text-emerald-600">{gravity} m/s²</span>
          </div>
          <input type="range" min="1.6" max="20" step="0.1" value={gravity} onChange={(e) => setGravity(Number(e.target.value))} className="w-full accent-emerald-500" />
        </div>

        {/* Carnet de calcul */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <div className="space-y-3 text-sm text-ink-700 font-mono">
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Tiempo (t)</p>
              <p className="font-bold text-emerald-700">{time.toFixed(1)} s</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Altura (h)</p>
              <p>h = 100 - ½·g·t²</p>
              <p>h = 100 - ½ × {gravity} × ({time.toFixed(1)})²</p>
              <p className="font-bold text-emerald-700">h = {currentHeight.toFixed(1)} m</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Velocidad (v)</p>
              <p>v = g · t</p>
              <p>v = {gravity} × {time.toFixed(1)}</p>
              <p className="font-bold text-emerald-700">v = {velocity.toFixed(1)} m/s</p>
            </div>
          </div>
        </div>

        <button onClick={start} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
          {isFalling ? 'Reiniciar' : 'Soltar objeto'}
        </button>
      </div>
    </div>
  );
}