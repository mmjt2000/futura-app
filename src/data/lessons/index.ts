import type { Lesson } from '../types';
import { mateL1 } from './matematicas/l1-fracciones';
import { mateL2 } from './matematicas/l2-ecuaciones';
import { mateL3 } from './matematicas/l3-geometria';
import { mateL4 } from './matematicas/l4-estadistica';
import { mateL5 } from './matematicas/l5-aritmetica';
import { mateL6 } from './matematicas/l6-algebra';
import { mateL7 } from './matematicas/l7-pitagoras';
import { mateL8 } from './matematicas/l8-trigonometria';
import { mateL9 } from './matematicas/l9-productos-notables';
import { mateL10 } from './matematicas/l10-semejanza';
import { mateL11 } from './matematicas/l11-funciones';
import { mateL12 } from './matematicas/l12-cuadraticas';
import { espL1 } from './espanol/l1-comprension';
import { espL2 } from './espanol/l2-gramatica';
import { espL3 } from './espanol/l3-inferencias';
import { espL4 } from './espanol/l4-argumentacion';
import { espL5 } from './espanol/l5-funciones';
import { espL6 } from './espanol/l6-redaccion';
import { espL7 } from './espanol/l7-periodisticos';
import { espL8 } from './espanol/l8-fichas';
import { espL9 } from './espanol/l9-caricatura';
import { espL10 } from './espanol/l10-figuras-retoricas';
import { bioL1 } from './biologia/l1-celula';
import { bioL2 } from './biologia/l2-genetica';
import { bioL3 } from './biologia/l3-ecologia';
import { bioL4 } from './biologia/l4-cuerpo-humano';
import { bioL5 } from './biologia/l5-adn';
import { bioL6 } from './biologia/l6-fotosintesis';
import { bioL7 } from './biologia/l7-mitosis-meiosis';
import { bioL8 } from './biologia/l8-evolucion';
import { bioL9 } from './biologia/l9-salud-reproductiva';
import { bioL10 } from './biologia/l10-biotecnologia';
import { bioL11 } from './biologia/l11-sistemas';
import { fisL1 } from './fisica/l1-mru';
import { fisL2 } from './fisica/l2-newton';
import { fisL3 } from './fisica/l3-energia';
import { fisL4 } from './fisica/l4-electricidad';
import { fisL5 } from './fisica/l5-caida-libre';
import { fisL6 } from './fisica/l6-plano-inclinado';
import { fisL7 } from './fisica/l7-ley-ohm';
import { fisL8 } from './fisica/l8-ondas';
import { fisL9 } from './fisica/l9-calor';
import { fisL10 } from './fisica/l10-pascal-optica';
import { fisL11 } from './fisica/l11-trabajo-energia';
import { fisL12 } from './fisica/l12-optica';
import { habMatL1 } from './habilidad-matematica/l1-sucesiones';
import { habMatL2 } from './habilidad-matematica/l2-logica';
import { habMatL3 } from './habilidad-matematica/l3-proporciones';
import { habMatL4 } from './habilidad-matematica/l4-velocidad';
import { habMatL5 } from './habilidad-matematica/l5-espacial';
import { habMatL6 } from './habilidad-matematica/l6-logica-avanzada';
import { habMatL7 } from './habilidad-matematica/l7-graficas';
import { habVerL1 } from './habilidad-verbal/l1-analogias';
import { habVerL2 } from './habilidad-verbal/l2-vocabulario';
import { habVerL3 } from './habilidad-verbal/l3-sinonimos';
import { habVerL4 } from './habilidad-verbal/l4-analogias-avanzadas';
import { habVerL5 } from './habilidad-verbal/l5-conectores';
import { habVerL6 } from './habilidad-verbal/l6-analisis-critico';
import { habVerL7 } from './habilidad-verbal/l7-refranes';
import { quiL1 } from './quimica/l1-materia';
import { quiL2 } from './quimica/l2-atomo';
import { quiL3 } from './quimica/l3-enlaces';
import { quiL4 } from './quimica/l4-acidos';
import { quiL5 } from './quimica/l5-moles';
import { quiL6 } from './quimica/l6-redox';
import { quiL7 } from './quimica/l7-conservacion-masa';
import { quiL8 } from './quimica/l8-soluciones';
import { quiL9 } from './quimica/l9-organica';
import { histL1 } from './historia/l1-prehispanico';
import { histL2 } from './historia/l2-colonia';
import { histL3 } from './historia/l3-independencia';
import { histL4 } from './historia/l4-moderno';
import { histL5 } from './historia/l5-civilizaciones';
import { histL6 } from './historia/l6-guerras-mundiales';
import { histL7 } from './historia/l7-mundializacion';
import { histL8 } from './historia/l8-mexico-contemporaneo';
import { histL9 } from './historia/l9-guerra-fria';
import { geoL1 } from './geografia/l1-clima';
import { geoL2 } from './geografia/l2-relieve';
import { geoL3 } from './geografia/l3-poblacion';
import { geoL4 } from './geografia/l4-recursos';
import { geoL5 } from './geografia/l5-husos-horarios';
import { geoL6 } from './geografia/l6-regiones-naturales';
import { geoL7 } from './geografia/l7-bloques-economicos';
// ===== NOUVELLES LEÇONS =====
import { geoL8 } from './geografia/l8-coordenadas';
import { geoL9 } from './geografia/l9-patrimonio';
import { geoL10 } from './geografia/l10-economia';
import { civL1 } from './formacion-civica/l1-derechos';
import { civL2 } from './formacion-civica/l2-democracia';
import { civL3 } from './formacion-civica/l3-valores';
import { civL4 } from './formacion-civica/l4-paz';
import { civL5 } from './formacion-civica/l5-equidad-genero';
import { civL6 } from './formacion-civica/l6-legalidad';
// ===== NOUVELLES LEÇONS =====
import { civL7 } from './formacion-civica/l7-derechos-adolescentes';
import { civL8 } from './formacion-civica/l8-participacion';

export const ALL_LESSONS: Lesson[] = [
  // Matemáticas (12)
  mateL1, mateL2, mateL3, mateL4, mateL5, mateL6,
  mateL7, mateL8, mateL9, mateL10, mateL11, mateL12,
  // Español (10)
  espL1, espL2, espL3, espL4, espL5,
  espL6, espL7, espL8, espL9, espL10,
  // Habilidad Matemática (7)
  habMatL1, habMatL2, habMatL3, habMatL4,
  habMatL5, habMatL6, habMatL7,
  // Habilidad Verbal (7)
  habVerL1, habVerL2, habVerL3, habVerL4,
  habVerL5, habVerL6, habVerL7,
  // Biología (11)
  bioL1, bioL2, bioL3, bioL4, bioL5,
  bioL6, bioL7, bioL8, bioL9, bioL10, bioL11,
  // Física (12)
  fisL1, fisL2, fisL3, fisL4, fisL5, fisL6,
  fisL7, fisL8, fisL9, fisL10, fisL11, fisL12,
  // Química (9)
  quiL1, quiL2, quiL3, quiL4, quiL5,
  quiL6, quiL7, quiL8, quiL9,
  // Historia (9)
  histL1, histL2, histL3, histL4, histL5,
  histL6, histL7, histL8, histL9,
  // Geografía (10) ← 7 + 3 nouvelles
  geoL1, geoL2, geoL3, geoL4, geoL5,
  geoL6, geoL7, geoL8, geoL9, geoL10,
  // Formación Cívica (8) ← 6 + 2 nouvelles
  civL1, civL2, civL3, civL4, civL5,
  civL6, civL7, civL8,
];

export function getLessonsBySubject(subjectId: string): Lesson[] {
  return ALL_LESSONS
    .filter((l) => l.subjectId === subjectId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}