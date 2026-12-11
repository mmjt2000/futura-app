import { useState } from 'react';
import { Link } from 'react-router-dom';

export function OhmLab() {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(4);

  const current = voltage / resistance;

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">⚡ Ley de Ohm</h1>
        <p className="text-sm text-ink-500 mt-1">Explora la relación entre V, I y R.</p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        
        {/* Circuit visuel */}
        <div className="relative h-48 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden">
          <svg width="100%" height="100%" viewBox="0 0 300 150">
            {/* Fil du circuit */}
            <rect x="50" y="30" width="200" height="90" fill="none" stroke="#94a3b8" strokeWidth="4" rx="10" />
            
            {/* Batterie (gauche) */}
            <line x1="50" y1="60" x2="50" y2="90" stroke="#ef4444" strokeWidth="6" />
            <line x1="45" y1="65" x2="55" y2="65" stroke="#ef4444" strokeWidth="2" />
            <line x1="45" y1="85" x2="55" y2="85" stroke="#ef4444" strokeWidth="2" />
            <text x="30" y="80" fontSize="12" fill="#ef4444" fontWeight="bold">V</text>

            {/* Résistance (haut) */}
            <rect x="120" y="20" width="60" height="20" fill="#fbbf24" stroke="#d97706" strokeWidth="2" rx="4" />
            <text x="150" y="34" fontSize="10" fill="#78350f" fontWeight="bold" textAnchor="middle">R</text>
            
            {/* Ampèremètre (bas) */}
            <circle cx="150" cy="120" r="15" fill="#fff" stroke="#3b82f6" strokeWidth="2" />
            <text x="150" y="124" fontSize="10" fill="#3b82f6" fontWeight="bold" textAnchor="middle">A</text>
          </svg>
        </div>

        {/* Contrôles */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Voltaje (V)</span>
              <span className="font-bold text-red-600">{voltage} V</span>
            </div>
            <input 
              type="range" min="1" max="24" step="1" 
              value={voltage} 
              onChange={e => setVoltage(Number(e.target.value))} 
              className="w-full accent-red-500" 
            />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Resistencia (R)</span>
              <span className="font-bold text-amber-600">{resistance} Ω</span>
            </div>
            <input 
              type="range" min="1" max="20" step="1" 
              value={resistance} 
              onChange={e => setResistance(Number(e.target.value))} 
              className="w-full accent-amber-500" 
            />
          </div>
        </div>

        {/* Résultat */}
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
          <p className="text-xs font-bold text-blue-700 uppercase">Corriente (I)</p>
          <p className="text-3xl font-black text-blue-900">{current.toFixed(2)} A</p>
        </div>

        {/* Carnet de calcul */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <div className="space-y-3 text-sm text-ink-700 font-mono">
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Fórmula de la Ley de Ohm</p>
              <p>I = V / R</p>
            </div>
            <div>
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Sustituimos los valores</p>
              <p>I = {voltage} V / {resistance} Ω</p>
              <p className="font-bold text-emerald-700">I = {current.toFixed(2)} A</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-100 mt-2">
              <p className="text-xs text-ink-500">
                💡 Si aumentas el voltaje, la corriente sube. Si aumentas la resistencia, la corriente baja. ¡Son inversamente proporcionales!
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}