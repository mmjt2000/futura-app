import type { SubjectId } from './types';

/**
 * Estructura de REFERENCIA basada en ECOEMS 2026.
 * Fuente principal: Guía IPN-UNAM 2026 + convocatoria ECOEMS 2026.
 * La estructura oficial ECOEMS 2027 DEBERÁ verificarse cuando se publique.
 */
export const ECOEMS_2026 = {
  year: 2026,
  totalQuestions: 128,
  durationSeconds: 3 * 60 * 60,
  isOnline: true,
  lastVerified: 'diciembre 2026', // <-- Nouvelle ligne

  distribution: [
    { subjectId: 'habilidad-verbal' as SubjectId, questions: 16 },
    { subjectId: 'habilidad-matematica' as SubjectId, questions: 16 },
    { subjectId: 'espanol' as SubjectId, questions: 12 },
    { subjectId: 'matematicas' as SubjectId, questions: 12 },
    { subjectId: 'biologia' as SubjectId, questions: 12 },
    { subjectId: 'fisica' as SubjectId, questions: 12 },
    { subjectId: 'quimica' as SubjectId, questions: 12 },
    { subjectId: 'historia' as SubjectId, questions: 12 },
    { subjectId: 'geografia' as SubjectId, questions: 12 },
    { subjectId: 'formacion-civica' as SubjectId, questions: 12 },
  ],

  disclaimer: 'Material de preparación y práctica. La convocatoria, guía, temario, calendario y reglas oficiales de ECOEMS 2027 deberán verificarse en los canales oficiales cuando se publiquen.',

  referenceNote: 'Estructura basada en ECOEMS 2026. No se garantiza que ECOEMS 2027 sea idéntico.',
} as const;

export type Ecoems2026 = typeof ECOEMS_2026;