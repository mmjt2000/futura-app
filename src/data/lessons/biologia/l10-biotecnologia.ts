import type { Lesson } from '../../types';

export const bioL10: Lesson = {
  id: 'bio-l10',
  subjectId: 'biologia',
  order: 10,
  title: 'Biotecnología y medio ambiente',
  objective: 'Comprender qué es la biotecnología, sus aplicaciones en la medicina y la agricultura, y los problemas ambientales como la eutrofización.',
  explanation: [
    'La biotecnología es el uso de organismos vivos o sus componentes (como enzimas o ADN) para crear productos o resolver problemas.',
    'Aplicaciones de la biotecnología:',
    '• Medicina: Producción de insulina humana mediante bacterias modificadas genéticamente (E. coli), desarrollo de vacunas, terapias génicas.',
    '• Agricultura: Cultivos transgénicos resistentes a plagas o sequías, mejora de la producción de alimentos.',
    '• Medio ambiente: Bacterias que degradan plásticos o derrames de petróleo (biorremediación).',
    'Problemas ambientales:',
    '• Eutrofización: Exceso de nutrientes (nitrógeno y fósforo) en cuerpos de agua, generalmente por fertilizantes. Provoca un crecimiento desmedido de algas que consumen el oxígeno y matan la fauna acuática.',
    '• Contaminación del aire: Emisión de gases por fábricas y automóviles.',
    '• Deforestación: Pérdida de bosques por tala inmoderada.',
    '• Cambio climático: Aumento de la temperatura global por gases de efecto invernadero.',
    'La biotecnología puede ayudar a mitigar algunos de estos problemas, pero también plantea desafíos éticos y ambientales (como los transgénicos).',
  ],
  keyConcepts: [
    { term: 'Biotecnología', definition: 'Uso de organismos vivos para crear productos o resolver problemas.' },
    { term: 'Eutrofización', definition: 'Exceso de nutrientes en el agua que provoca falta de oxígeno.' },
    { term: 'Biorremediación', definition: 'Uso de organismos para limpiar contaminantes.' },
    { term: 'Transgénico', definition: 'Organismo modificado genéticamente.' },
    { term: 'Cambio climático', definition: 'Aumento de la temperatura global por gases de efecto invernadero.' },
  ],
  workedExample: {
    statement: '¿Cómo se utiliza la bacteria E. coli en la biotecnología?',
    steps: [
      'La E. coli es una bacteria que se reproduce rápidamente y es fácil de manipular en el laboratorio.',
      'Se le inserta el gen humano de la insulina.',
      'La bacteria produce insulina humana, que luego se extrae y se purifica para tratar la diabetes.',
    ],
    result: 'Se modifica genéticamente para producir insulina humana a gran escala.',
  },
  summary: [
    'Biotecnología: uso de organismos para crear productos.',
    'E. coli produce insulina humana.',
    'Eutrofización: exceso de nutrientes → falta de oxígeno.',
    'Biorremediación: organismos limpian contaminantes.',
    'La biotecnología tiene aplicaciones médicas, agrícolas y ambientales.',
  ],
  questionIds: ['bio-l10-q1', 'bio-l10-q2', 'bio-l10-q3', 'bio-l10-q4', 'bio-l10-q5'],
  reviewTips: [
    'Relaciona la biotecnología con ejemplos cotidianos (insulina, transgénicos).',
    'Identifica las causas y consecuencias de la eutrofización.',
  ],
};