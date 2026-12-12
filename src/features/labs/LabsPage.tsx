import { Link } from 'react-router-dom';

export function LabsPage() {
  const labs = [
    {
      subject: 'Matemáticas',
      icon: '📐',
      items: [
        { id: 'math', title: 'Plano Cartesiano', desc: 'Visualiza funciones y gráficas.', icon: '📈' },
        { id: 'geometry', title: 'Calculadora de Geometría', desc: 'Áreas, perímetros y volúmenes.', icon: '📐' },
      ]
    },
    {
      subject: 'Habilidad Matemática',
      icon: '🧠',
      items: [
        { id: 'spatial', title: 'Series Espaciales', desc: 'Desarrolla tu imaginación 3D.', icon: '🔷' },
      ]
    },
    {
      subject: 'Español',
      icon: '📖',
      items: [
        { id: 'reading', title: 'Comprensión Lectora', desc: 'Lee textos y responde preguntas.', icon: '📰' },
      ]
    },
    {
      subject: 'Habilidad Verbal',
      icon: '💬',
      items: [
        { id: 'refranes', title: 'Refranes y Modismos', desc: 'Aprende expresiones populares.', icon: '🗣️' },
3. Créer RefranesLab.tsx (ou rediriger vers la leçon)
Puisqu'on n'a pas de labo interactif pour les refranes, on va créer un mini-quiz dédié. C'est rapide et utile.

Fichier : C:\Dev\futura\src\features\labs\RefranesLab.tsx (à créer)

tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';

const questions = [
  { refran: 'A quien madruga, Dios le ayuda', options: ['Hay que dormir temprano', 'Ser puntual trae beneficios', 'Dios ayuda a los religiosos'], correct: 'Ser puntual trae beneficios' },
  { refran: 'Más vale pájaro en mano que ciento volando', options: ['Es mejor asegurar lo seguro', 'Hay que cazar pájaros', 'Los pájaros son valiosos'], correct: 'Es mejor asegurar lo seguro' },
  { refran: 'En boca cerrada no entran moscas', options: ['Hay que cerrar la boca', 'Es mejor callar que decir algo inconveniente', 'Las moscas son peligrosas'], correct: 'Es mejor callar que decir algo inconveniente' },
  { refran: 'Del dicho al hecho hay mucho trecho', options: ['Hay que hablar mucho', 'Gran diferencia entre prometer y cumplir', 'Hay que caminar mucho'], correct: 'Gran diferencia entre prometer y cumplir' },
  { refran: 'No hay mal que por bien no venga', options: ['Todo mal es bueno', 'De lo malo se puede aprender algo positivo', 'El bien no existe'], correct: 'De lo malo se puede aprender algo positivo' },
  { refran: 'Costar un ojo de la cara', options: ['Ser muy barato', 'Ser muy caro', 'Tener un problema visual'], correct: 'Ser muy caro' },
  { refran: 'Tirar la toalla', options: ['Hacer ejercicio', 'Rendirse o abandonar', 'Limpiar'], correct: 'Rendirse o abandonar' },
  { refran: 'Ponerse las pilas', options: ['Comprar baterías', 'Activarse y esforzarse', 'Descansar'], correct: 'Activarse y esforzarse' },
];

export function RefranesLab() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[current];

  function handleSelect(opt: string) {
    if (selected) return;
    setSelected(opt);
    if (opt === q.correct) setScore(score + 1);
  }

  function next() {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function reset() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="p-4 space-y-6 pb-24">
        <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-900">🗣️ Refranes y Modismos</h1>
          <p className="text-sm text-ink-500 mt-1">Resultados</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
          <p className="text-6xl font-bold text-emerald-600">{pct}%</p>
          <p className="text-sm text-ink-500 mt-2">{score} de {questions.length} correctas</p>
        </div>
        <button onClick={reset} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl active:bg-emerald-600 transition">
          🔄 Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🗣️ Refranes y Modismos</h1>
        <p className="text-sm text-ink-500 mt-1">Pregunta {current + 1} de {questions.length}</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <p className="text-xs font-bold text-ink-500 uppercase mb-1">Refrán / Modismo</p>
          <p className="text-lg font-bold text-ink-900">"{q.refran}"</p>
        </div>

        <div className="space-y-2">
          {q.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              disabled={!!selected}
              className={`w-full text-left p-3 rounded-xl border-2 text-sm transition ${
                selected === opt
                  ? opt === q.correct
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                    : 'bg-red-100 border-red-500 text-red-800'
                  : selected
                    ? 'bg-slate-50 opacity-50 border-slate-200'
                    : 'bg-white border-slate-200 active:scale-[0.98]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {selected && (
          <div className={`p-4 rounded-xl text-center text-sm font-bold ${selected === q.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
            {selected === q.correct ? '✅ ¡Correcto!' : `❌ Incorrecto. La respuesta era: ${q.correct}`}
          </div>
        )}

        {selected && (
          <button onClick={next} className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl">
            {current < questions.length - 1 ? 'Siguiente →' : 'Ver resultados'}
          </button>
        )}
      </div>
    </div>
  );
}
4. Ajouter les routes dans router.tsx
tsx
import { PunnettLab } from './features/labs/PunnettLab';
import { RefranesLab } from './features/labs/RefranesLab';

// Dans les routes :
<Route path="/labs/punnett" element={<PunnettLab />} />
<Route path="/labs/refranes" element={<RefranesLab />} />
(Supprime l'ancienne route /labs/habver-l7 si elle existe).

5. Test et Push
Sauvegarde tous les fichiers.

Vérifie en local que les deux labos s'affichent correctement.

Si c'est bon :

powershell
git add .
git commit -m "Fix: labos Punnett y Refranes fonctionnels"
git push
Puis sur Render : Manual Deploy → Deploy latest commit.

Dis-moi quand c'est en ligne ! 🚀

You have 34% of today's quota remaining.

      ]
    },
    {
      subject: 'Ciencias Naturales',
      icon: '🔬',
      items: [
        { id: 'physics', title: 'Caída Libre', desc: 'Experimentos con gravedad.', icon: '🍎' },
        { id: 'phys2', title: 'Plano Inclinado', desc: 'Fuerzas en una rampa.', icon: '📉' },
        { id: 'ohm', title: 'Ley de Ohm', desc: 'Voltaje, corriente y resistencia.', icon: '⚡' },
        { id: 'balance', title: 'Balanceo Químico', desc: 'Equilibra ecuaciones.', icon: '⚖️' },
        { id: 'chem', title: 'Familias de Elementos', desc: 'Explora los átomos.', icon: '⚛️' },
        { id: 'mixture', title: 'Separación de Mezclas', desc: 'Elige el método correcto.', icon: '🧪' },
        { id: 'dna', title: 'Transcripción ADN', desc: 'Empareja bases nitrogenadas.', icon: '🧬' },
        { id: 'punnett', title: 'Cuadro de Punnett', desc: 'Cruza genes.', icon: '🦋' },
      ]
    },
    {
      subject: 'Ciencias Sociales',
      icon: '🌍',
      items: [
        { id: 'geo', title: 'Husos Horarios', desc: 'Calcula la hora en el mundo.', icon: '🗺️' },
        { id: 'timeline', title: 'Línea del Tiempo', desc: 'Ordena eventos históricos.', icon: '📜' },
      ]
    },
    {
      subject: 'Formación Cívica',
      icon: '⚖️',
      items: [
        { id: 'rights', title: 'Derechos y Obligaciones', desc: 'Clasifica situaciones.', icon: '📋' },
      ]
    }
  ];

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="pt-2">
        <h1 className="text-2xl font-bold text-ink-900">Laboratorios</h1>
        <p className="text-sm text-ink-500 mt-1">Aprende experimentando</p>
      </div>
      
      <div className="space-y-6">
        {labs.map((group) => (
          <section key={group.subject}>
            <h2 className="text-sm font-bold text-ink-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span>{group.icon}</span> {group.subject}
            </h2>
            <div className="space-y-3">
              {group.items.map((lab) => (
                <Link
                  key={lab.id}
                  to={`/labs/${lab.id}`}
                  className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 active:scale-95 transition"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-slate-50 border border-slate-100">
                    {lab.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-ink-900 text-sm">{lab.title}</h3>
                    <p className="text-xs text-ink-500">{lab.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}