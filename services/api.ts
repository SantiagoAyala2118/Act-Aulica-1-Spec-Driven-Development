import { Workout } from '../types';
import { mockWorkouts } from './mockData';

// Función para simular latencia de red (delay)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Obtener la lista de entrenamientos para el Feed
  getFeedWorkouts: async (): Promise<Workout[]> => {
    await delay(800); // 800ms de latencia artificial
    return [...mockWorkouts];
  },
  
  // Obtener un entrenamiento específico por su ID
  getWorkoutById: async (id: string): Promise<Workout | undefined> => {
    await delay(500); // 500ms de latencia artificial
    return mockWorkouts.find(w => w.id === id);
  }
};
