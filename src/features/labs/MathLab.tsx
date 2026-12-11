import { useState } from 'react';
import { Link } from 'react-router-dom';

export function MathLab() {
  const [func, setFunc] = useState('2x + 1');

  const evaluate = (x: number, expression: string): number | null => {
    try {
      // 1. Remplace x par la valeur, ^ par **, et nettoie les espaces
      let expr = expression.replace(/x/g, `(${x})`).replace(/\^/g, '**').replace(/\s+/g, '');
      
      // 2. LA RÈGLE MAGIQUE : ajoute un * entre un chiffre et une parenthèse (ex: 2(10) devient 2*(10))
      expr = expr.replace(/(\d)(\()/g, '$1*$2');
      
      // 3. Sécurité basique
      if (!/^[0-9+\-*/().]+$/.test(expr)) return null;

      const result = new Function(`return ${expr}`)();
      return (typeof result === 'number' && !isNaN(result) && isFinite(result)) ? result : null;
    } catch {
      return null;
    }
  };

  const generatePath = () => {
    let path = '';
    let firstPoint = true;
    
    // On va de x = -15 à x = 15
    for (let x = -15; x <= 15; x += 0.2) {
      const y = evaluate(x, func);
      
      if (y === null || Math.abs(y) > 15) {
        firstPoint = true;
        continue;
      }

      const svgX = 150 + x * 10;
      const svgY = 150 - y * 10;

      if (firstPoint) {
        path += `M ${svgX} ${svgY} `;
        firstPoint = false;
      } else {
        path += `L ${svgX} ${svgY} `;
      }
    }
    return path;
  };

  const pathData = generatePath();

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">📐 El Plano Cartesiano</h1>
        <p className="text-sm text-ink-500 mt-1">Escribe una función para ver su gráfica.</p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div>
          <label className="text-xs font-bold text-ink-700 mb-1 block">
            Función (ej: 2x + 1, x^2, -3x + 2)
          </label>
          <input 
            type="text" 
            value={func} 
            onChange={(e) => setFunc(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 bg-slate-50 font-mono"
            placeholder="2x + 1"
          />
        </div>

        <div className="flex justify-center bg-slate-50 rounded-xl p-2 border border-slate-200">
          <svg width="300" height="300" className="bg-white rounded-lg shadow-inner">
            {/* Axes principaux */}
            <line x1="0" y1="150" x2="300" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="150" y1="0" x2="150" y2="300" stroke="#94a3b8" strokeWidth="1.5" />
            
            {/* Graduations */}
            {[...Array(21)].map((_, i) => {
              const pos = i * 15;
              return (
                <g key={i}>
                  <line x1={pos} y1="0" x2={pos} y2="300" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1={pos} x2="300" y2={pos} stroke="#f1f5f9" strokeWidth="1" />
                </g>
              );
            })}

            <text x="285" y="145" fontSize="8" fill="#64748b">10</text>
            <text x="165" y="12" fontSize="8" fill="#64748b">10</text>
            <text x="15" y="145" fontSize="8" fill="#64748b">-10</text>
            <text x="155" y="295" fontSize="8" fill="#64748b">-10</text>

            {/* Courbe */}
            {pathData && (
              <path 
                d={pathData} 
                fill="none" 
                stroke="#10b981" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            )}
          </svg>
        </div>
        
        <div className="text-xs text-center text-ink-500 space-y-1">
          <p>Prueba con: <strong>2x + 1</strong>, <strong>x^2</strong>, <strong>-3x + 2</strong>, o <strong>5</strong></p>
          <p className="text-[10px] text-ink-400">(La gráfica se actualiza automáticamente)</p>
        </div>
      </div>
    </div>
  );
}