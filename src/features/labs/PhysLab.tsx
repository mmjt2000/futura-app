import { useState } from 'react';
import { Link } from 'react-router-dom';

export function PhysLab() {
  const [angle, setAngle] = useState(30);
  const [mass, setMass] = useState(2);
  
  // Calculs physiques
  const g = 9.8;
  const weight = mass * g;
  const angleRad = angle * Math.PI / 180;
  const parallelForce = weight * Math.sin(angleRad);
  const normalForce = weight * Math.cos(angleRad);
  const acceleration = parallelForce / mass;

  // Position de la bille
  const ballX = 50 + (100 - angle) * 0.3;
  const ballY = 50 - (100 - angle) * 0.3;

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">📐 Plano Inclinado</h1>
        <p className="text-sm text-ink-500 mt-1">Observa las fuerzas que actúan sobre un objeto.</p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">

    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center mb-4">
  <p className="text-sm text-blue-900 font-medium mb-1">
    💡 ¿No recuerdas las fórmulas?
  </p>
  <Link to="/leccion/fis-l6" className="text-sm font-bold text-blue-700 underline">
    Repasa la teoría aquí →
  </Link>
</div>
        
        {/* Visuel */}
        <div className="relative h-56 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <svg width="100%" height="100%" viewBox="0 0 300 200" preserveAspectRatio="none">
            <polygon points="0,200 300,200 300,0" fill="#e2e8f0" />
            <path d={`M 30 200 A 30 30 0 0 1 ${30 + 30 * Math.cos(angleRad)} ${200 - 30 * Math.sin(angleRad)}`} fill="none" stroke="#10b981" strokeWidth="3" />
            <text x="60" y="195" fontSize="14" fill="#10b981" fontWeight="bold">{angle}°</text>
            <g transform={`translate(${ballX * 3}, ${ballY * 2})`}>
              <circle cx="0" cy="0" r="12" fill="#10b981" stroke="#fff" strokeWidth="3" />
              <text x="0" y="4" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="bold">m</text>
            </g>
          </svg>
        </div>

        {/* Contrôles */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Ángulo de inclinación</span>
              <span className="font-bold text-emerald-600">{angle}°</span>
            </div>
            <input type="range" min="5" max="80" value={angle} onChange={e => setAngle(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Masa del objeto</span>
              <span className="font-bold text-emerald-600">{mass} kg</span>
            </div>
            <input type="range" min="1" max="10" value={mass} onChange={e => setMass(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        {/* Carnet de calcul */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          
          <div className="space-y-3 text-sm text-ink-700 font-mono">
            {/* Étape 1 : Poids */}
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">1. Peso (P)</p>
              <p>P = m · g</p>
              <p>P = {mass} kg × 9.8 m/s²</p>
              <p className="font-bold text-emerald-700">P = {weight.toFixed(1)} N</p>
            </div>

            {/* Étape 2 : Force parallèle */}
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">2. Fuerza paralela (F∥)</p>
              <p>F∥ = P · sen({angle}°)</p>
              <p>F∥ = {weight.toFixed(1)} N × {Math.sin(angleRad).toFixed(3)}</p>
              <p className="font-bold text-emerald-700">F∥ = {parallelForce.toFixed(1)} N</p>
            </div>

            {/* Étape 3 : Accélération */}
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">3. Aceleración (a)</p>
              <p>a = F∥ / m</p>
              <p>a = {parallelForce.toFixed(1)} N / {mass} kg</p>
              <p className="font-bold text-emerald-700">a = {acceleration.toFixed(2)} m/s²</p>
            </div>
          </div>
        </div>

        {/* Résultats finaux */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
            <p className="text-[10px] text-ink-500 font-bold uppercase">Fuerza normal</p>
            <p className="text-lg font-black text-ink-900">{normalForce.toFixed(1)} N</p>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
            <p className="text-[10px] text-ink-500 font-bold uppercase">Fuerza paralela</p>
            <p className="text-lg font-black text-emerald-600">{parallelForce.toFixed(1)} N</p>
          </div>
        </div>
      </div>
    </div>
  );
}