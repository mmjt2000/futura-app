import { useState } from 'react';
import { Link } from 'react-router-dom';

export function PunnettLab() {
  const [parent1, setParent1] = useState('Aa');
  const [parent2, setParent2] = useState('Aa');

  const alleles1 = parent1.split('');
  const alleles2 = parent2.split('');
  
  const grid = [
    [alleles1[0] + alleles2[0], alleles1[0] + alleles2[1]],
    [alleles1[1] + alleles2[0], alleles1[1] + alleles2[1]]
  ];

  const counts = grid.flat().reduce((acc, val) => {
    // Normaliza el orden para que "aA" cuente como "Aa"
    const normalized = val.split('').sort().join('');
    acc[normalized] = (acc[normalized] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🧬 Genética y Punnett</h1>
        <p className="text-sm text-ink-500 mt-1">Cruza dos individuos y observa las proporciones.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/bio-l2" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Genética →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        
        {/* Contrôles */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-ink-500 block mb-1">Padre 1</label>
            <select value={parent1} onChange={e => setParent1(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono">
              <option value="AA">AA (Homocigoto Dominante)</option>
              <option value="Aa">Aa (Heterocigoto)</option>
              <option value="aa">aa (Homocigoto Recesivo)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-ink-500 block mb-1">Padre 2</label>
            <select value={parent2} onChange={e => setParent2(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono">
              <option value="AA">AA (Homocigoto Dominante)</option>
              <option value="Aa">Aa (Heterocigoto)</option>
              <option value="aa">aa (Homocigoto Recesivo)</option>
            </select>
          </div>
        </div>

        {/* Tableau de Punnett */}
        <div className="flex justify-center pt-2">
          <div className="grid grid-cols-3 gap-1 w-full max-w-[280px]">
            <div className="aspect-square flex items-center justify-center bg-slate-100 rounded-lg font-bold text-ink-500 text-sm">P1 \ P2</div>
            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">{alleles2[0]}</div>
            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">{alleles2[1]}</div>

            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">{alleles1[0]}</div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">{grid[0][0]}</div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">{grid[0][1]}</div>

            <div className="aspect-square flex items-center justify-center bg-emerald-50 rounded-lg font-bold text-emerald-700">{alleles1[1]}</div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">{grid[1][0]}</div>
            <div className="aspect-square flex items-center justify-center bg-white border-2 border-slate-100 rounded-lg font-black text-ink-900">{grid[1][1]}</div>
          </div>
        </div>

        {/* Résultats */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Proporciones Genotípicas</h3>
          {Object.entries(counts).map(([genotipo, count]) => (
            <div key={genotipo} className="flex items-center justify-between text-sm">
              <span className="font-mono font-bold text-ink-900">{genotipo}</span>
              <div className="flex items-center gap-2">
                <span className="text-ink-500">{count}/4</span>
                <span className="font-bold text-emerald-600">{(count / 4) * 100}%</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}