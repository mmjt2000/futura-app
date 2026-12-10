import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SubjectId } from '../data/types';

export interface LessonProgress {
  lessonId: string;
  subjectId: SubjectId;
  completed: boolean;
  lastQuestionIndex: number;
  updatedAt: string;
}

export interface ErrorEntry {
  questionId: string;
  subjectId: SubjectId;
  tags: string[];
  count: number;
  lastSeenAt: string;
}

interface ProgressState {
  studentName: string;
  dailyGoalMinutes: number;
  lessons: Record<string, LessonProgress>;
  errors: Record<string, ErrorEntry>;
  favorites: string[];
  lastActive: string | null;

  setStudentName: (n: string) => void;
  setDailyGoal: (m: number) => void;
  completeLesson: (lessonId: string, subjectId: SubjectId) => void;
  registerErrors: (entries: { questionId: string; subjectId: SubjectId; tags: string[] }[]) => void;
  toggleFavorite: (lessonId: string) => void;
  reset: () => void;
}

const initialState = {
  studentName: 'Maryse',
  dailyGoalMinutes: 45,
  lessons: {},
  errors: {},
  favorites: [],
  lastActive: null,
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...initialState,

      setStudentName: (n) => set({ studentName: n }),
      setDailyGoal: (m) => set({ dailyGoalMinutes: Math.max(10, Math.min(240, m)) }),

      completeLesson: (lessonId, subjectId) => {
        const now = new Date().toISOString();
        set((s) => ({
          lessons: {
            ...s.lessons,
            [lessonId]: { lessonId, subjectId, completed: true, lastQuestionIndex: 0, updatedAt: now },
          },
          lastActive: now,
        }));
      },

      registerErrors: (entries) => {
        const now = new Date().toISOString();
        set((s) => {
          const errors = { ...s.errors };
          for (const e of entries) {
            const prev = errors[e.questionId];
            errors[e.questionId] = {
              questionId: e.questionId,
              subjectId: e.subjectId,
              tags: e.tags,
              count: (prev?.count ?? 0) + 1,
              lastSeenAt: now,
            };
          }
          return { errors };
        });
      },

      toggleFavorite: (lessonId) =>
        set((s) => ({
          favorites: s.favorites.includes(lessonId)
            ? s.favorites.filter((f) => f !== lessonId)
            : [...s.favorites, lessonId],
        })),

      reset: () => set({ ...initialState }),
    }),
    { name: 'futura-progress-v1' }
  )
);