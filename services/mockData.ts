import { User, Workout } from '../types';

export const mockUsers: Record<string, User> = {
  user1: {
    id: 'user1',
    name: 'Arnold S.',
    avatarUrl: 'https://i.pravatar.cc/150?u=user1',
  },
  user2: {
    id: 'user2',
    name: 'Ronnie C.',
    avatarUrl: 'https://i.pravatar.cc/150?u=user2',
  },
  currentUser: {
    id: 'currentUser',
    name: 'You',
    avatarUrl: 'https://i.pravatar.cc/150?u=currentUser',
  }
};

export const mockWorkouts: Workout[] = [
  {
    id: 'w1',
    title: 'Heavy Chest Day',
    durationMinutes: 60,
    intensity: 'High',
    date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // Hace 2 horas
    user: mockUsers.user1,
    likes: 12,
    exercises: [
      { id: 'e1', name: 'Bench Press', sets: 4, reps: 8, weight: 100 },
      { id: 'e2', name: 'Incline Dumbbell Press', sets: 3, reps: 10, weight: 35 },
    ]
  },
  {
    id: 'w2',
    title: 'Light Back & Biceps',
    durationMinutes: 45,
    intensity: 'Medium',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // Hace 1 día
    user: mockUsers.user2,
    likes: 5,
    exercises: [
      { id: 'e3', name: 'Pull-ups', sets: 3, reps: 10, weight: 0 },
      { id: 'e4', name: 'Barbell Curls', sets: 3, reps: 12, weight: 30 },
    ]
  }
];
