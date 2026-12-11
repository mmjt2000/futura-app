import { useState } from 'react';
import { Link } from 'react-router-dom';

const sequences = [
  'ATGCGTAC',       // Niveau 1 : Facile
  'GATTACA',        // Niveau 2
  'CCGTAATG',       // Niveau 3
  'TACGGATCC',      // Niveau 4
  'AGCTTAGCGA',     // Niveau 5 : Plus long
];

export function DnaLab() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userSequence, setUserSequence] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const sequence = sequences[currentIndex];
  const pairs: Record<string, string> = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const correctComplement = sequence.split('').map(base => pairs[base]).join('');
  
  const isCorrect = userSequence === correctComplement;

  function handleBaseClick(base: string) {
    if (submitted) return;
    setUserSequence(prev => prev + base);
  }

  function handleBackspace() {
    setUserSequence(prev => prev.slice(0, -1));
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  function handleNext() {
    if (currentIndex < sequences.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserSequence('');
      setSubmitted(false);
    } else {
      alert('¡Has completado todas las secuencias! 🎉');
    }
  }

  function reset() {
    setUserSequence('');
    setSubmitted(false);
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🧬 Transcripción de ADN</h1>
        <p className="text-sm text-ink-500 mt-1">Secuencia {currentIndex + 1} de {sequences.length}</p>
      </div>

      {/* LIEN VERS LA LEÇON - C'EST ICI QU'IL FAUT LE METTRE */}
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
        <p className="text-sm text-blue-900 font-medium mb-1">
          💡 ¿No recuerdas las reglas?
        </p>
        <Link to="/leccion/bio-l5" className="text-sm font-bold text-blue-700 underline">
          Repasa la teoría aquí →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        
        {/* Borde original */}
        <div className="text-center">
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Cadena original</p>
          <div className="flex justify-center gap-2 flex-wrap">
            {sequence.split('').map((base, i) => (
              <div key={i} className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-ink-700">
                {base}
              </div>
            ))}
          </div>
        </div>

        {/* Borde complementario */}
        <div className="text-center">
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Tu cadena complementaria</p>
          <div className="flex justify-center gap-2 flex-wrap">
            {sequence.split('').map((_, i) => {
              const userBase = userSequence[i];
              const correctBase = correctComplement[i];
              const isBaseCorrect = submitted && userBase === correctBase;
              const isBaseWrong = submitted && userBase !== correctBase;
              return (
                <div 
                  key={i} 
                  className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold transition ${
                    isBaseCorrect ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300' :
                    isBaseWrong ? 'bg-red-100 text-red-700 border-2 border-red-300' :
                    userBase ? 'bg-slate-100 text-ink-700' : 'bg-slate-50 border-2 border-dashed border-slate-300'
                  }`}
                >
                  {userBase || ''}
                </div>
              );
            })}
          </div>
        </div>

        {/* Boutons de saisie */}
        {!submitted && (
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-2">
              {['A', 'T', 'C', 'G'].map(base => (
                <button 
                  key={base} 
                  onClick={() => handleBaseClick(base)} 
                  className="py-3 bg-slate-100 rounded-xl font-bold text-ink-900 active:bg-slate-200 transition"
                >
                  {base}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button 
                onClick={handleBackspace} 
                className="flex-1 py-3 bg-red-50 text-red-600 font-bold rounded-xl text-sm active:bg-red-100 transition"
              >
                ⌫ Borrar
              </button>
              <button 
                onClick={handleSubmit} 
                className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-xl text-sm active:bg-emerald-600 transition"
              >
                ✓ Verificar
              </button>
            </div>
          </div>
        )}

        {/* Message de validation */}
        {submitted && (
          <div className={`p-4 rounded-xl text-center font-bold ${isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
            {isCorrect ? (
              <p>🎉 ¡Excelente! La cadena complementaria es correcta.</p>
            ) : (
              <p>❌ Casi... La cadena correcta es <strong>{correctComplement}</strong>. Recuerda: A-T y C-G.</p>
            )}
            <div className="flex gap-2 mt-3">
              <button 
                onClick={reset} 
                className="flex-1 py-2 bg-white text-ink-900 font-bold rounded-lg text-sm border border-slate-200"
              >
                🔄 Reintentar
              </button>
              {isCorrect && (
                <button 
                  onClick={handleNext} 
                  className="flex-1 py-2 bg-emerald-500 text-white font-bold rounded-lg text-sm"
                >
                  {currentIndex < sequences.length - 1 ? 'Siguiente →' : '¡Terminar!'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Carnet de calcul */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <p className="text-sm text-ink-600">
            Las bases nitrogenadas se unen siempre de forma complementaria:
          </p>
          <ul className="text-sm text-ink-700 space-y-1 pl-4 list-disc">
            <li><strong>A</strong> (Adenina) se une con <strong>T</strong> (Timina).</li>
            <li><strong>C</strong> (Citosina) se une con <strong>G</strong> (Guanina).</li>
          </ul>
        </div>

      </div>
    </div>
  );
}