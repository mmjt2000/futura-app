import { useState } from 'react';
import { Link } from 'react-router-dom';

type Shape = 'cuadrado' | 'rectangulo' | 'triangulo' | 'circulo' | 'cubo' | 'esfera';

export function GeometryLab() {
  const [shape, setShape] = useState<Shape>('cuadrado');
  const [dim1, setDim1] = useState(5);
  const [dim2, setDim2] = useState(3);
  const [dim3, setDim3] = useState(4);

  // Calculs
  let result = { name: '', value: '', formula: '', steps: [] as string[] };

  if (shape === 'cuadrado') {
    const perimetro = 4 * dim1;
    const area = dim1 * dim1;
    result = {
      name: 'Cuadrado',
      value: `Área = ${area} cm² | Perímetro = ${perimetro} cm`,
      formula: 'Área = lado² | Perímetro = 4 × lado',
      steps: [
        `Datos: lado = ${dim1} cm`,
        `Área = ${dim1}² = ${area} cm²`,
        `Perímetro = 4 × ${dim1} = ${perimetro} cm`,
      ]
    };
  } else if (shape === 'rectangulo') {
    const perimetro = 2 * (dim1 + dim2);
    const area = dim1 * dim2;
    result = {
      name: 'Rectángulo',
      value: `Área = ${area} cm² | Perímetro = ${perimetro} cm`,
      formula: 'Área = base × altura | Perímetro = 2 × (base + altura)',
      steps: [
        `Datos: base = ${dim1} cm, altura = ${dim2} cm`,
        `Área = ${dim1} × ${dim2} = ${area} cm²`,
        `Perímetro = 2 × (${dim1} + ${dim2}) = ${perimetro} cm`,
      ]
    };
  } else if (shape === 'triangulo') {
    const perimetro = dim1 + dim2 + dim3;
    const area = (dim1 * dim2) / 2;
    result = {
      name: 'Triángulo',
      value: `Área = ${area} cm² | Perímetro = ${perimetro} cm`,
      formula: 'Área = (base × altura) / 2 | Perímetro = suma de los 3 lados',
      steps: [
        `Datos: base = ${dim1} cm, altura = ${dim2} cm, lado 3 = ${dim3} cm`,
        `Área = (${dim1} × ${dim2}) / 2 = ${area} cm²`,
        `Perímetro = ${dim1} + ${dim2} + ${dim3} = ${perimetro} cm`,
      ]
    };
  } else if (shape === 'circulo') {
    const perimetro = (2 * 3.1416 * dim1).toFixed(2);
    const area = (3.1416 * dim1 * dim1).toFixed(2);
    result = {
      name: 'Círculo',
      value: `Área = ${area} cm² | Circunferencia = ${perimetro} cm`,
      formula: 'Área = π × r² | Circunferencia = 2 × π × r (π ≈ 3.1416)',
      steps: [
        `Datos: radio = ${dim1} cm`,
        `Área = 3.1416 × ${dim1}² = ${area} cm²`,
        `Circunferencia = 2 × 3.1416 × ${dim1} = ${perimetro} cm`,
      ]
    };
  } else if (shape === 'cubo') {
    const volumen = dim1 * dim1 * dim1;
    const areaTotal = 6 * dim1 * dim1;
    result = {
      name: 'Cubo',
      value: `Volumen = ${volumen} cm³ | Área total = ${areaTotal} cm²`,
      formula: 'Volumen = lado³ | Área total = 6 × lado²',
      steps: [
        `Datos: lado = ${dim1} cm`,
        `Volumen = ${dim1}³ = ${volumen} cm³`,
        `Área total = 6 × ${dim1}² = ${areaTotal} cm²`,
      ]
    };
  } else if (shape === 'esfera') {
    const volumen = ((4/3) * 3.1416 * dim1 * dim1 * dim1).toFixed(2);
    const area = (4 * 3.1416 * dim1 * dim1).toFixed(2);
    result = {
      name: 'Esfera',
      value: `Volumen = ${volumen} cm³ | Área = ${area} cm²`,
      formula: 'Volumen = (4/3) × π × r³ | Área = 4 × π × r²',
      steps: [
        `Datos: radio = ${dim1} cm`,
        `Volumen = (4/3) × 3.1416 × ${dim1}³ = ${volumen} cm³`,
        `Área = 4 × 3.1416 × ${dim1}² = ${area} cm²`,
      ]
    };
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">📐 Calculadora de Geometría</h1>
        <p className="text-sm text-ink-500 mt-1">Calcula áreas, perímetros y volúmenes con el detalle paso a paso.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/mate-l3" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Geometría →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        
        {/* Sélecteur de figure */}
        <div>
          <label className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2 block">Selecciona la figura</label>
          <select 
            value={shape} 
            onChange={(e) => setShape(e.target.value as Shape)}
            className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-medium text-ink-900"
          >
            <option value="cuadrado">Cuadrado (2D)</option>
            <option value="rectangulo">Rectángulo (2D)</option>
            <option value="triangulo">Triángulo (2D)</option>
            <option value="circulo">Círculo (2D)</option>
            <option value="cubo">Cubo (3D)</option>
            <option value="esfera">Esfera (3D)</option>
          </select>
        </div>

        {/* Champs de dimension */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-1 block">
              {shape === 'rectangulo' ? 'Base (cm)' : shape === 'triangulo' ? 'Base (cm)' : shape === 'circulo' || shape === 'esfera' ? 'Radio (cm)' : 'Lado (cm)'}
            </label>
            <input 
              type="number" 
              value={dim1} 
              onChange={(e) => setDim1(Number(e.target.value))}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-ink-900"
              min="1"
            />
          </div>
          {(shape === 'rectangulo' || shape === 'triangulo') && (
            <div>
              <label className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-1 block">
                {shape === 'rectangulo' ? 'Altura (cm)' : 'Altura (cm)'}
              </label>
              <input 
                type="number" 
                value={dim2} 
                onChange={(e) => setDim2(Number(e.target.value))}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-ink-900"
                min="1"
              />
            </div>
          )}
          {shape === 'triangulo' && (
            <div className="col-span-2">
              <label className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-1 block">Tercer lado (cm)</label>
              <input 
                type="number" 
                value={dim3} 
                onChange={(e) => setDim3(Number(e.target.value))}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-ink-900"
                min="1"
              />
            </div>
          )}
        </div>

        {/* Résultat */}
        <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-200 text-center">
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">{result.name}</p>
          <p className="text-xl font-black text-emerald-900">{result.value}</p>
        </div>

        {/* Carnet de calcul */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <p className="text-xs font-bold text-ink-500">Fórmula: {result.formula}</p>
          <div className="font-mono text-xs text-ink-700 space-y-1 bg-white p-3 rounded-lg border border-slate-200">
            {result.steps.map((step, i) => (
              <p key={i}>{step}</p>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}