import { useState } from 'react';
import { Link } from 'react-router-dom';

interface City {
  name: string;
  utc: number;
}

const cities: City[] = [
  { name: 'Ciudad de México', utc: -6 },
  { name: 'Nueva York', utc: -5 },
  { name: 'Londres (Greenwich)', utc: 0 },
  { name: 'París', utc: 1 },
  { name: 'Moscú', utc: 3 },
  { name: 'Tokio', utc: 9 },
  { name: 'Sídney', utc: 10 },
];

export function GeoLab() {
  const [selectedCity, setSelectedCity] = useState<City>(cities[0]);
  const [baseHour, setBaseHour] = useState(12);
  const [baseMinute, setBaseMinute] = useState(0);

  // Calcul de l'heure dans la ville sélectionnée par rapport à UTC
  const utcHour = baseHour - cities[0].utc; // On part de Mexico (UTC-6)
  const targetHourRaw = utcHour + selectedCity.utc;
  const targetHour = ((targetHourRaw % 24) + 24) % 24; // Gestion du changement de jour
  
  const dayChange = targetHourRaw >= 24 ? '+1 jour' : targetHourRaw < 0 ? '-1 jour' : '';

  return (
    <div className="p-4 space-y-6 pb-24">
      <Link to="/labs" className="text-sm text-emerald-600 font-medium">← Volver a laboratorios</Link>
      
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink-900">🗺️ Husos Horarios</h1>
        <p className="text-sm text-ink-500 mt-1">Calcula la hora en diferentes ciudades del mundo.</p>
      </div>

      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
        <p className="text-xs text-blue-900 mb-1">💡 ¿Necesitas repasar?</p>
        <Link to="/leccion/geo-l5" className="text-xs font-bold text-blue-700 underline">
          Ver lección de Husos Horarios →
        </Link>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        
        {/* Ville de départ (fixe) */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-1">Ciudad base</p>
          <p className="text-lg font-bold text-ink-900">Ciudad de México (UTC-6)</p>
        </div>

        {/* Curseurs de l'heure de départ */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Hora</span>
              <span className="font-bold text-emerald-600">{baseHour}:{String(baseMinute).padStart(2, '0')}</span>
            </div>
            <input type="range" min="0" max="23" value={baseHour} onChange={e => setBaseHour(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-ink-700">Minutos</span>
              <span className="font-bold text-emerald-600">{baseMinute}</span>
            </div>
            <input type="range" min="0" max="59" step="15" value={baseMinute} onChange={e => setBaseMinute(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        {/* Sélection de la ville cible */}
        <div>
          <p className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-2">Selecciona una ciudad destino</p>
          <div className="grid grid-cols-2 gap-2">
            {cities.slice(1).map(city => (
              <button
                key={city.name}
                onClick={() => setSelectedCity(city)}
                className={`p-3 rounded-xl border-2 text-sm font-medium transition ${
                  selectedCity.name === city.name
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'bg-white border-slate-200 text-ink-700 active:scale-[0.98]'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>

        {/* Résultat */}
        <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-200 text-center space-y-2">
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Hora en {selectedCity.name}</p>
          <p className="text-5xl font-black text-emerald-900">
            {String(targetHour).padStart(2, '0')}:{String(baseMinute).padStart(2, '0')}
          </p>
          {dayChange && <p className="text-xs font-bold text-amber-600">{dayChange}</p>}
        </div>

        {/* Carnet de calcul */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
          <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-2">
            📓 Carnet de cálculo
          </h3>
          <div className="text-sm text-ink-700 font-mono space-y-1">
            <p>Hora destino = Hora base + (Huso destino - Huso base)</p>
            <p>Hora destino = {baseHour}:{String(baseMinute).padStart(2, '0')} + ({selectedCity.utc} - (-6))</p>
            <p>Hora destino = {baseHour}:{String(baseMinute).padStart(2, '0')} + ({selectedCity.utc + 6})</p>
            <p className="font-bold text-emerald-700">Hora destino = {String(targetHour).padStart(2, '0')}:{String(baseMinute).padStart(2, '0')} {dayChange}</p>
          </div>
        </div>

      </div>
    </div>
  );
}