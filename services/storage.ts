import AsyncStorage from '@react-native-async-storage/async-storage';
import { Workout } from '../types';

// Clave usada en AsyncStorage para guardar los entrenamientos del usuario
const WORKOUTS_KEY = 'liftoff_user_workouts';

// Guarda un nuevo entrenamiento en AsyncStorage.
// Lee la lista existente, agrega el nuevo al principio y guarda de vuelta.
export const saveWorkout = async (workout: Workout): Promise<void> => {
  const existing = await getMyWorkouts();
  const updated = [workout, ...existing];
  await AsyncStorage.setItem(WORKOUTS_KEY, JSON.stringify(updated));
};

// Lee todos los entrenamientos del usuario desde AsyncStorage.
// Si no hay datos guardados, devuelve un array vacío.
export const getMyWorkouts = async (): Promise<Workout[]> => {
  const data = await AsyncStorage.getItem(WORKOUTS_KEY);
  if (!data) return [];
  return JSON.parse(data) as Workout[];
};
