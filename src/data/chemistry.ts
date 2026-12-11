export interface ChemicalElement {
  num: number;
  sym: string;
  name: string;
  valence: number;
  type: string;
  info: string;
}

export interface ElementFamily {
  id: string;
  name: string;
  color: string;
  bg: string;
  border: string;
  elements: ChemicalElement[];
}

export const elementFamilies: ElementFamily[] = [
  {
    id: 'alkali', name: 'Metales Alcalinos', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200',
    elements: [
      { num: 3, sym: 'Li', name: 'Litio', valence: 1, type: 'metal', info: 'Se usa en baterías. Dona 1 electrón.' },
      { num: 11, sym: 'Na', name: 'Sodio', valence: 1, type: 'metal', info: 'Componente de la sal. Dona 1 electrón.' },
      { num: 19, sym: 'K', name: 'Potasio', valence: 1, type: 'metal', info: 'Esencial para el cuerpo. Dona 1 electrón.' },
    ]
  },
  {
    id: 'alkaline', name: 'Alcalinotérreos', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200',
    elements: [
      { num: 4, sym: 'Be', name: 'Berilio', valence: 2, type: 'metal', info: 'Ligero y tóxico. Dona 2 electrones.' },
      { num: 12, sym: 'Mg', name: 'Magnesio', valence: 2, type: 'metal', info: 'En la clorofila. Dona 2 electrones.' },
      { num: 20, sym: 'Ca', name: 'Calcio', valence: 2, type: 'metal', info: 'En huesos y dientes. Dona 2 electrones.' },
    ]
  },
  {
    id: 'transition', name: 'Metales de Transición', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200',
    elements: [
      { num: 26, sym: 'Fe', name: 'Hierro', valence: 2, type: 'metal', info: 'En la hemoglobina. Puede donar 2 o 3 electrones.' },
      { num: 29, sym: 'Cu', name: 'Cobre', valence: 1, type: 'metal', info: 'Conductor eléctrico. Dona 1 o 2 electrones.' },
      { num: 30, sym: 'Zn', name: 'Zinc', valence: 2, type: 'metal', info: 'Protege del óxido. Dona 2 electrones.' },
      { num: 47, sym: 'Ag', name: 'Plata', valence: 1, type: 'metal', info: 'Mejor conductor. Dona 1 electrón.' },
      { num: 79, sym: 'Au', name: 'Oro', valence: 1, type: 'metal', info: 'No se oxida. Dona 1 electrón.' },
    ]
  },
  {
    id: 'post', name: 'Post-transición', color: 'text-lime-600', bg: 'bg-lime-50', border: 'border-lime-200',
    elements: [
      { num: 13, sym: 'Al', name: 'Aluminio', valence: 3, type: 'metal', info: 'Ligero y resistente. Dona 3 electrones.' },
      { num: 82, sym: 'Pb', name: 'Plomo', valence: 4, type: 'metal', info: 'Tóxico y pesado. Dona 4 electrones.' },
    ]
  },
  {
    id: 'metalloid', name: 'Metaloides', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200',
    elements: [
      { num: 5, sym: 'B', name: 'Boro', valence: 3, type: 'metalloid', info: 'Se usa en vidrio. Comparte electrones.' },
      { num: 14, sym: 'Si', name: 'Silicio', valence: 4, type: 'metalloid', info: 'Base de los chips. Comparte electrones.' },
    ]
  },
  {
    id: 'nonmetal', name: 'No Metales', color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-200',
    elements: [
      { num: 6, sym: 'C', name: 'Carbono', valence: 4, type: 'nonmetal', info: 'Base de la vida. Comparte electrones.' },
      { num: 7, sym: 'N', name: 'Nitrógeno', valence: 5, type: 'nonmetal', info: 'En el aire. Necesita 3 electrones.' },
      { num: 8, sym: 'O', name: 'Oxígeno', valence: 6, type: 'nonmetal', info: 'Necesario para respirar. Necesita 2 electrones.' },
      { num: 16, sym: 'S', name: 'Azufre', valence: 6, type: 'nonmetal', info: 'Olor fuerte. Necesita 2 electrones.' },
    ]
  },
  {
    id: 'halogen', name: 'Halógenos', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200',
    elements: [
      { num: 9, sym: 'F', name: 'Flúor', valence: 7, type: 'nonmetal', info: 'En la pasta dental. Necesita 1 electrón.' },
      { num: 17, sym: 'Cl', name: 'Cloro', valence: 7, type: 'nonmetal', info: 'Desinfectante. Necesita 1 electrón.' },
    ]
  },
  {
    id: 'noble', name: 'Gases Nobles', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200',
    elements: [
      { num: 2, sym: 'He', name: 'Helio', valence: 2, type: 'noble', info: 'En globos. Capa completa, no reacciona.' },
      { num: 10, sym: 'Ne', name: 'Neón', valence: 8, type: 'noble', info: 'En letreros luminosos. Capa completa.' },
      { num: 18, sym: 'Ar', name: 'Argón', valence: 8, type: 'noble', info: 'En bombillas. Capa completa.' },
    ]
  },
];