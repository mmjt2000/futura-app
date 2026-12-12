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
        { id: 'habver-l7', title: 'Refranes y Modismos', desc: 'Aprende expresiones populares.', icon: '🗣️' },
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