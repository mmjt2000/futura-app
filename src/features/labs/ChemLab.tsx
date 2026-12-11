import { useState } from 'react';
import { Link } from 'react-router-dom';
import { elementFamilies, type ChemicalElement } from '../../data/chemistry';

export function ChemLab() {
  const [selected, setSelected] = useState<ChemicalElement | null>(null);

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">⚛️ Familias de Elementos</h1>
        <p className="text-sm text-ink-500 mt-1">Toca un elemento para ver su tendencia.</p>
      </div>

      <div className="space-y-4">
        {elementFamilies.map(family => (
          <div key={family.id} className={`rounded-2xl p-4 border ${family.bg} ${family.border}`}>
            <h2 className={`text-sm font-bold uppercase tracking-wider mb-3 ${family.color}`}>
              {family.name}
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {family.elements.map(el => (
                <button
                  key={el.sym}
                  onClick={() => setSelected(el)}
                  className="aspect-square bg-white rounded-xl flex flex-col items-center justify-center shadow-sm border border-white/50 active:scale-90 transition-all"
                >
                  <span className={`text-2xl font-black ${family.color}`}>{el.sym}</span>
                  <span className="text-[10px] font-bold text-ink-500 mt-1">{el.num}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL PROPRE ET CENTRÉE */}
      {selected && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div 
            className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl space-y-5"
            onClick={e => e.stopPropagation()}
          >
            {/* En-tête */}
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-5xl font-black text-ink-900 leading-none">{selected.sym}</h2>
                <p className="text-lg font-bold text-ink-700 mt-1">{selected.name}</p>
                <p className="text-xs text-ink-500 font-mono">Z = {selected.num}</p>
              </div>
              <button 
                onClick={() => setSelected(null)} 
                className="bg-slate-100 hover:bg-slate-200 p-2 rounded-full text-ink-500 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Barre de valence */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-ink-500 font-medium">Electrones de valencia:</span>
                <span className="font-bold text-ink-900">{selected.valence}</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
                  style={{ width: `${(selected.valence / 8) * 100}%` }} 
                />
              </div>
            </div>

            {/* Tendance */}
            <div className={`p-4 rounded-2xl border ${
              selected.type === 'metal' ? 'bg-red-50 border-red-100 text-red-900' : 
              selected.type === 'noble' ? 'bg-purple-50 border-purple-100 text-purple-900' : 
              'bg-blue-50 border-blue-100 text-blue-900'
            }`}>
              <p className="font-bold text-xs uppercase tracking-wider mb-1 opacity-70">Tendencia</p>
              <p className="font-semibold">
                {selected.type === 'metal' ? 'Dona electrones (forma iones positivos).' : 
                 selected.type === 'noble' ? 'Es estable, no reacciona.' : 
                 'Recibe electrones (forma iones negativos).'}
              </p>
            </div>

            {/* Info */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-xs text-ink-600 leading-relaxed">{selected.info}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}