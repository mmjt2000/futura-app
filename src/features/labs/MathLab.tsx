import { useState } from 'react';
import { Link } from 'react-router-dom';

export function MathLab() {
  const [func, setFunc] = useState('2x + 1');

  const evaluate = (x: number, expression: string): number | null => {
    try {
      let expr = expression.replace(/x/g, `(${x})`).replace(/\^/g, '**').replace(/\s+/g, '');
      expr = expr.replace(/(\d)(\()/g, '$1*$2');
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

  // Analyse de la fonction
  const cleanFunc = func.replace(/\s/g, '');
  const isQuadratic = cleanFunc.includes('x^2') || cleanFunc.includes('x²');
  
  let explanation = null;

  if (isQuadratic) {
    // Analyse quadratique (simplifiée pour x^2, x^2+1, etc.)
    const y0 = evaluate(0, func);
    const y1 = evaluate(1, func);
    const yMinus1 = evaluate(-1, func);
    
    explanation = (
      <div className="space-y-4">
        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
          <h4 className="font-bold text-purple-900 text-sm mb-2">1. Es una parábola</h4>
          <p className="text-sm text-purple-800">
            Tienes una ecuación de <strong>segundo grado</strong> (porque tiene x²). Su gráfica no es una línea recta, sino una curva en forma de U llamada <strong>parábola</strong>.
          </p>
        </div>

        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
          <h4 className="font-bold text-emerald-900 text-sm mb-2">2. Buscamos el vértice (el punto más bajo)</h4>
          <p className="text-sm text-emerald-800 mb-2">Cuando x = 0, la ecuación se simplifica:</p>
          <div className="font-mono text-sm bg-white/50 p-3 rounded-lg border border-emerald-200">
            <p>y = (0)² ... = {y0?.toFixed(1)}</p>
          </div>
          <p className="text-sm text-emerald-800 mt-2">El vértice de esta parábola está en el punto <strong>(0, {y0?.toFixed(1)})</strong>.</p>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <h4 className="font-bold text-ink-900 text-sm mb-2">3. Calculamos puntos a los lados</h4>
          <p className="text-sm text-ink-700 mb-2">Para dibujar la parábola, calculamos qué pasa cuando x = 1 y x = -1:</p>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="font-mono text-sm bg-white/50 p-3 rounded-lg border border-slate-200">
              <p className="font-bold mb-1 text-xs text-ink-500">Si x = 1:</p>
              <p>y = (1)² ...</p>
              <p className="font-bold mt-1">y = {y1?.toFixed(1)}</p>
            </div>
            <div className="font-mono text-sm bg-white/50 p-3 rounded-lg border border-slate-200">
              <p className="font-bold mb-1 text-xs text-ink-500">Si x = -1:</p>
              <p>y = (-1)² ...</p>
              <p className="font-bold mt-1">y = {yMinus1?.toFixed(1)}</p>
            </div>
          </div>
          <p className="text-sm text-ink-600 mt-2">
            Como (-1)² = 1 y (1)² = 1, los dos lados son iguales. ¡Por eso la curva es simétrica! Los puntos son (-1, {yMinus1?.toFixed(1)}) y (1, {y1?.toFixed(1)}).
          </p>
        </div>
      </div>
    );
  } else if (func.match(/^(\-?\d*\.?\d*)x([+-]\d+\.?\d*)?$/)) {
    // Analyse linéaire
    const matchLine = func.replace(/\s/g, '').match(/^(\-?\d*\.?\d*)x([+-]\d+\.?\d*)?$/)!;
    const aStr = matchLine[1];
    const bStr = matchLine[2] || '0';
    const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : parseFloat(aStr);
    const b = parseFloat(bStr);

    const y0 = evaluate(0, func);
    const y1 = evaluate(1, func);

    explanation = (
      <div className="space-y-4">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <h4 className="font-bold text-blue-900 text-sm mb-2">1. Es una línea recta</h4>
          <p className="text-sm text-blue-800">
            Tu función es de primer grado (la x no está elevada al cuadrado). Su gráfica es una línea recta.
          </p>
          <p className="text-sm text-blue-800 mt-2">
            El número <strong>{a}</strong> es la pendiente (indica si sube o baja). El número <strong>{b}</strong> es donde corta el eje Y.
          </p>
        </div>

        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
          <h4 className="font-bold text-emerald-900 text-sm mb-2">2. Punto de corte (x = 0)</h4>
          <div className="font-mono text-sm bg-white/50 p-3 rounded-lg border border-emerald-200">
            <p>y = {a}(0) {b >= 0 ? '+' : '-'} {Math.abs(b)}</p>
            <p className="font-bold mt-1">y = {y0?.toFixed(1)}</p>
          </div>
          <p className="text-sm text-emerald-800 mt-2">El primer punto es <strong>(0, {y0?.toFixed(1)})</strong>.</p>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <h4 className="font-bold text-ink-900 text-sm mb-2">3. Calculamos otro punto (x = 1)</h4>
          <div className="font-mono text-sm bg-white/50 p-3 rounded-lg border border-slate-200">
            <p>y = {a}(1) {b >= 0 ? '+' : '-'} {Math.abs(b)}</p>
            <p className="font-bold mt-1">y = {y1?.toFixed(1)}</p>
          </div>
          <p className="text-sm text-ink-600 mt-2">El segundo punto es <strong>(1, {y1?.toFixed(1)})</strong>. Si los unes, ya tienes tu recta.</p>
        </div>
      </div>
    );
  } else if (!isNaN(parseFloat(func))) {
    // Fonction constante (ej: 5)
    explanation = (
      <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 text-sm text-amber-800">
        <p className="font-bold mb-1">Función constante</p>
        <p>Tu función es un número fijo (no tiene x). La gráfica será una línea horizontal que pasa por ese valor en el eje Y. ¡Pruébalo en la gráfica!</p>
      </div>
    );
  } else {
    explanation = (
      <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 text-sm text-amber-800">
        <p className="font-bold mb-1">Función compleja</p>
        <p>Prueba con una función simple como <strong>2x + 1</strong> (recta) o <strong>x^2</strong> (parábola) para ver el análisis paso a paso.</p>
      </div>
    );
  }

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
            <line x1="0" y1="150" x2="300" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="150" y1="0" x2="150" y2="300" stroke="#94a3b8" strokeWidth="1.5" />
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
            {pathData && (
              <path d={pathData} fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </svg>
        </div>
      </div>

      {/* Carnet de calcul pédagogique */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
          📓 Carnet de cálculo
        </h3>
        {explanation}
      </div>
    </div>
  );
}