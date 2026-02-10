
export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight: string;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  exercises: Exercise[];
  lastPerformed?: number;
  createdAt: number;
}

export type ViewState = 'dashboard' | 'editor' | 'active' | 'ai-generator';
