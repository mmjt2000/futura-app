import { Link } from 'react-router-dom';

export function LabsPage() {
  const labs = [
    { id: 'math', title: 'Plano Cartesiano', desc: 'Visualiza funciones y gráficas.', icon: '📐', color: 'bg-blue-100 text-blue-600' },
    { id: 'physics', title: 'Caída Libre', desc: 'Experimentos con gravedad.', icon: '🍎', color: 'bg-emerald-100 text-emerald-600' },
    { id: 'chem', title: 'Familias de Elementos', desc: 'Explora los átomos y sus tendencias.', icon: '⚛️', color: 'bg-purple-100 text-purple-600' },
    { id: 'bio', title: 'Cuadro de Punnett', desc: 'Cruza genes y observa proporciones.', icon: '🧬', color: 'bg-pink-100 text-pink-600' },
    { id: 'phys2', title: 'Plano Inclinado', desc: 'Fuerzas y aceleración en una rampa.', icon: '📉', color: 'bg-orange-100 text-orange-600' },
    { id: 'balance', title: 'Balanceo Químico', desc: 'Ajusta coeficientes para igualar átomos.', icon: '⚖️', color: 'bg-teal-100 text-teal-600' },
    { id: 'ohm', title: 'Ley de Ohm', desc: 'Voltaje, corriente y resistencia.', icon: '⚡', color: 'bg-yellow-100 text-yellow-600' },
    { id: 'dna', title: 'Transcripción ADN', desc: 'Empareja las bases nitrogenadas.', icon: '🧬', color: 'bg-pink-100 text-pink-600' },
    { id: 'spatial', title: 'Series Espaciales', desc: 'Desarrolla tu imaginación 3D.', icon: '🧠', color: 'bg-indigo-100 text-indigo-600' },
    { id: 'reading', title: 'Comprensión Lectora', desc: 'Lee textos y responde preguntas.', icon: '📖', color: 'bg-cyan-100 text-cyan-600' },
    { id: 'mixture', title: 'Separación de Mezclas', desc: 'Elige el método correcto.', icon: '🧪', color: 'bg-teal-100 text-teal-600' },
    { id: 'geo', title: 'Husos Horarios', desc: 'Calcula la hora en diferentes ciudades.', icon: '🗺️', color: 'bg-green-100 text-green-600' },
  ];

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="pt-2">
        <h1 className="text-2xl font-bold text-ink-900">Laboratorios</h1>
        <p className="text-sm text-ink-500 mt-1">Aprende experimentando</p>
      </div>
      
      <div className="space-y-4">
        {labs.map((lab) => (
          <Link
            key={lab.id}
            to={`/labs/${lab.id}`}
            className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 active:scale-95 transition"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${lab.color}`}>
              {lab.icon}
            </div>
            <div>
              <h2 className="font-bold text-ink-900">{lab.title}</h2>
              <p className="text-xs text-ink-500">{lab.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}