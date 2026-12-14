import { useState } from 'react';
import { Link } from 'react-router-dom';

export function LabsPage() {
  const [search, setSearch] = useState('');
  
  const labs = [
    // ... (ton code actuel)
  ];

  const filteredLabs = labs.map(group => ({
    ...group,
    items: group.items.filter(lab => 
      lab.title.toLowerCase().includes(search.toLowerCase()) ||
      lab.desc.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(group => group.items.length > 0);

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="pt-2">
        <h1 className="text-2xl font-bold text-ink-900">Laboratorios</h1>
        <p className="text-sm text-ink-500 mt-1">Aprende experimentando</p>
      </div>
      
      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="🔍 Buscar laboratorio..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-xl border border-slate-200 bg-white text-sm"
      />
      
      <div className="space-y-6">
        {filteredLabs.map((group) => (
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