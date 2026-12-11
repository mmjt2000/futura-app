import { useState } from 'react';
import { Link } from 'react-router-dom';

export function BalanceLab() {
  const [coefs, setCoefs] = useState({ a: '', b: '', c: '' });

  // Équation : a H₂ + b O₂ → c H₂O
  const h_left = (parseInt(coefs.a) || 0) * 2;
  const o_left = (parseInt(coefs.b) || 0) * 2;
  const h_right = (parseInt(coefs.c) || 0) * 2;
  const o_right = (parseInt(coefs.c) || 0) * 1;

  const isBalanced = h_left === h_right && o_left === o_right && h_left > 0;
  const isSimplified = isBalanced && coefs.a === '2' && coefs.b === '1' && coefs.c === '2';

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">⚖️ Balanceo de Ecuaciones</h1>
        <p className="text-sm text-ink-500 mt-1">Ajusta los coeficientes para igualar los átomos.</p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        
        {/* Équation visuelle */}
        <div className="flex items-center justify-center gap-2 text-xl font-bold font-mono">
          <input 
            type="number" 
            value={coefs.a} 
            onChange={e => setCoefs({...coefs, a: e.target.value})} 
            className="w-12 text-center p-2 rounded-lg border-2 border-slate-200 focus:border-emerald-500 bg-slate-50" 
            min="1" max="9" placeholder="?"
          />
          <span className="text-ink-700">H₂</span>
          <span className="text-ink-400">+</span>
          <input 
            type="number" 
            value={coefs.b} 
            onChange={e => setCoefs({...coefs, b: e.target.value})} 
            className="w-12 text-center p-2 rounded-lg border-2 border-slate-200 focus:border-emerald-500 bg-slate-50" 
            min="1" max="9" placeholder="?"
          />
          <span className="text-ink-700">O₂</span>
          <span className="text-emerald-500">→</span>
          <input 
            type="number" 
            value={coefs.c} 
            onChange={e => setCoefs({...coefs, c: e.target.value})} 
            className="w-12 text-center p-2 rounded-lg border-2 border-slate-200 focus:border-emerald-500 bg-slate-50" 
            min="1" max="9" placeholder="?"
          />
          <span className="text-ink-700">H₂O</span>
        </div>

        {/* Tableau de comptage */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Conteo de Átomos</h3>
          
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-ink-700">Hidrógeno (H)</span>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-lg ${h_left === h_right && h_left > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                Izq: {h_left}
              </span>
              <span className={`px-3 py-1 rounded-lg ${h_left === h_right && h_left > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                Der: {h_right}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-ink-700">Oxígeno (O)</span>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-lg ${o_left === o_right && o_left > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                Izq: {o_left}
              </span>
              <span className={`px-3 py-1 rounded-lg ${o_left === o_right && o_left > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                Der: {o_right}
              </span>
            </div>
          </div>
        </div>

        {/* Message de succès */}
        {isBalanced && (
          <div className={`p-4 rounded-xl text-center font-bold ${isSimplified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
            {isSimplified ? (
              <p>🎉 ¡Excelente! La ecuación está balanceada y simplificada.</p>
            ) : (
              <p>👍 ¡Está balanceada! Pero se puede simplificar dividiendo entre {parseInt(coefs.a)}.</p>
            )}
          </div>
        )}

        {/* Carnet de calcul */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3 mt-4">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <p className="text-sm text-ink-600">
            Para balancear, cuenta los átomos en ambos lados. Busca los coeficientes más pequeños (números enteros) que igualen el número de cada elemento.
          </p>
          <div className="font-mono text-sm bg-slate-50 p-3 rounded-lg border border-slate-200">
            <p>2 H₂ + 1 O₂ → 2 H₂O</p>
            <p className="text-xs text-ink-500 mt-2">Comprobación: 4 H (2×2) = 4 H (2×2). 2 O (1×2) = 2 O (2×1).</p>
          </div>
        </div>

      </div>
    </div>
  );
}