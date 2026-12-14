import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export function PhysLab() {
  const [angle, setAngle] = useState(30);
  const [mass, setMass] = useState(2);
  const [progress, setProgress] = useState(0); // 0 = en haut, 100 = en bas
  const [isRolling, setIsRolling] = useState(false);

  const g = 9.8;
  const weight = mass * g;
  const angleRad = (angle * Math.PI) / 180;
  const parallelForce = weight * Math.sin(angleRad);
  const normalForce = weight * Math.cos(angleRad);
  const acceleration = parallelForce / mass;

  // ===== GÉOMÉTRIE DYNAMIQUE DU TRIANGLE =====
  // Angle droit en bas-droite, angle θ en bas-gauche, pente qui MONTE vers la droite.
  const baseLeft = 80;   // x du sommet de l'angle θ (bas-gauche)
  const baseRight = 230; // x de l'angle droit (bas-droite)
  const baseY = 170;     // y de la base (sol)
  const width = baseRight - baseLeft; // 150
  const topY = baseY - width * Math.tan(angleRad); // sommet en haut-droite

  // Bille sur l'hypoténuse : part du HAUT-DROIT (baseRight, topY) → BAS-GAUCHE (baseLeft, baseY)
  const t = progress / 100;
  const ballX = baseRight + (baseLeft - baseRight) * t;
  const ballY = topY + (baseY - topY) * t;

  // Arc de l'angle θ (centre = bas-gauche)
  const arcR = 30;
  const arcEndX = baseLeft + arcR * Math.cos(angleRad);
  const arcEndY = baseY - arcR * Math.sin(angleRad);

  useEffect(() => {
    if (!isRolling) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setIsRolling(false);
          return 100;
        }
        return p + acceleration * 0.4;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isRolling, acceleration]);

  function startRoll() {
    setProgress(0);
    setIsRolling(true);
  }

  function reset() {
    setProgress(0);
    setIsRolling(false);
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">
        ← Volver a laboratorios
      </Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">📐 Plano Inclinado</h1>
        <p className="text-sm text-ink-500 mt-1">
          Observa las fuerzas y la aceleración.
        </p>
      </div>

      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
        <p className="text-sm text-blue-900 font-medium mb-1">
          💡 ¿No recuerdas las fórmulas?
        </p>
        <Link
          to="/leccion/fis-l6"
          className="text-sm font-bold text-blue-700 underline"
        >
          Repasa la teoría aquí →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        {/* ===== VISUEL : triangle dynamique + bille sur la pente ===== */}
        <div className="relative h-56 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 320 200"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Sol */}
            <line
              x1="40"
              y1={baseY}
              x2="280"
              y2={baseY}
              stroke="#94a3b8"
              strokeWidth="2"
            />

            {/* Triangle : bas-gauche → bas-droite → haut-droite */}
            <polygon
              points={`${baseLeft},${baseY} ${baseRight},${baseY} ${baseRight},${topY}`}
              fill="#e2e8f0"
              stroke="#64748b"
              strokeWidth="2"
            />

            {/* Arc de l'angle θ en bas-gauche */}
            <path
              d={`M ${baseLeft + arcR} ${baseY} A ${arcR} ${arcR} 0 0 0 ${arcEndX} ${arcEndY}`}
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
            />
            <text
              x={baseLeft + arcR + 8}
              y={baseY - 10}
              fontSize="14"
              fill="#10b981"
              fontWeight="bold"
            >
              {angle}°
            </text>

            {/* Bille qui descend le long de l'hypoténuse */}
            <circle cx={ballX} cy={ballY} r="12" fill="#10b981" stroke="#fff" strokeWidth="3" />
            <text
              x={ballX}
              y={ballY + 4}
              textAnchor="middle"
              fontSize="10"
              fill="#fff"
              fontWeight="bold"
            >
              m
            </text>
          </svg>
        </div>

        {/* ===== CONTRÔLES ===== */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Ángulo de inclinación</span>
              <span className="font-bold text-emerald-600">{angle}°</span>
            </div>
            <input
              type="range"
              min="10"
              max="45"
              value={angle}
              onChange={(e) => {
                setAngle(Number(e.target.value));
                reset();
              }}
              className="w-full accent-emerald-500"
            />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Masa del objeto</span>
              <span className="font-bold text-emerald-600">{mass} kg</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={mass}
              onChange={(e) => {
                setMass(Number(e.target.value));
                reset();
              }}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        {/* ===== BOUTONS ===== */}
        <div className="flex gap-2">
          <button
            onClick={startRoll}
            disabled={isRolling}
            className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-xl text-sm active:bg-emerald-600 transition disabled:opacity-50"
          >
            {isRolling ? '🎱 Rodando...' : '🎱 Soltar objeto'}
          </button>
          <button
            onClick={reset}
            className="flex-1 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm active:bg-slate-200 transition"
          >
            🔄 Reiniciar
          </button>
        </div>

        {/* ===== CARNET DE CALCUL (4 étapes, dont la force normale) ===== */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
            📓 Carnet de cálculo
          </h3>
          <div className="space-y-3 text-sm text-ink-700 font-mono">
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">1. Peso (P)</p>
              <p>P = m · g</p>
              <p>P = {mass} × 9.8</p>
              <p className="font-bold text-emerald-700">P = {weight.toFixed(1)} N</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">2. Fuerza paralela (F∥)</p>
              <p>F∥ = P · sen({angle}°)</p>
              <p>F∥ = {weight.toFixed(1)} × {Math.sin(angleRad).toFixed(3)}</p>
              <p className="font-bold text-emerald-700">F∥ = {parallelForce.toFixed(1)} N</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">3. Fuerza normal (N)</p>
              <p>N = P · cos({angle}°)</p>
              <p>N = {weight.toFixed(1)} × {Math.cos(angleRad).toFixed(3)}</p>
              <p className="font-bold text-emerald-700">N = {normalForce.toFixed(1)} N</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">4. Aceleración (a)</p>
              <p>a = F∥ / m</p>
              <p>a = {parallelForce.toFixed(1)} / {mass}</p>
              <p className="font-bold text-emerald-700">a = {acceleration.toFixed(2)} m/s²</p>
            </div>
          </div>
        </div>

        {/* ===== RÉSULTATS ===== */}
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