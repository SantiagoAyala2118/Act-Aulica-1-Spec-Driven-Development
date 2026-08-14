export interface User {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number; // en kg o lbs
}

export interface Workout {
  id: string;
  title: string;
  durationMinutes: number;
  intensity: 'Low' | 'Medium' | 'High';
  date: string; // ISO format
  user: User;
  exercises: Exercise[];
  likes: number;
}
