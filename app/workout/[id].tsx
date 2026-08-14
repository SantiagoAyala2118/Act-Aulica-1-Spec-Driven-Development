import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { Workout, Exercise } from '@/types';
import { api } from '@/services/api';
import LoadingSpinner from '@/components/LoadingSpinner';

// Pantalla de detalle de un entrenamiento.
// Se accede al tocar una WorkoutCard en el Feed.
// Usa la ruta dinámica [id] de expo-router para recibir el ID del entrenamiento.
export default function WorkoutDetailScreen() {
  // useLocalSearchParams obtiene el parámetro [id] de la URL
  const { id } = useLocalSearchParams<{ id: string }>();

  const [workout, setWorkout] = useState<Workout | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  // Al montar, buscamos el entrenamiento por ID en los mocks (con latencia de 500ms)
  useEffect(() => {
    const loadWorkout = async () => {
      try {
        setLoading(true);
        const data = await api.getWorkoutById(id);
        setWorkout(data);
      } finally {
        setLoading(false);
      }
    };

    loadWorkout();
  }, [id]);

  // Estado de carga: mostramos el spinner
  if (loading) {
    return <LoadingSpinner message="Cargando detalle..." />;
  }

  // Si no se encontró el entrenamiento (ID inválido)
  if (!workout) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Entrenamiento no encontrado.</Text>
      </View>
    );
  }

  // Función que renderiza cada ejercicio de la lista
  const renderExercise = ({ item }: { item: Exercise }) => (
    <View style={styles.exerciseRow}>
      <Text style={styles.exerciseName}>{item.name}</Text>
      <Text style={styles.exerciseDetail}>
        {item.sets} series × {item.reps} reps
        {item.weight > 0 ? ` — ${item.weight} kg` : ''}
      </Text>
    </View>
  );

  // Color del badge de intensidad
  const intensityColor =
    workout.intensity === 'High'
      ? '#E74C3C'
      : workout.intensity === 'Medium'
        ? '#F39C12'
        : '#2ECC71';

  return (
    <View style={styles.container}>
      {/* Encabezado con info del usuario y título */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {workout.user.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.userName}>{workout.user.name}</Text>
          <Text style={styles.date}>
            {new Date(workout.date).toLocaleDateString('es-AR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </Text>
        </View>
      </View>

      <Text style={styles.title}>{workout.title}</Text>

      {/* Métricas rápidas */}
      <View style={styles.metricsRow}>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{workout.durationMinutes}</Text>
          <Text style={styles.metricLabel}>minutos</Text>
        </View>
        <View style={[styles.metricBox, { backgroundColor: intensityColor }]}>
          <Text style={[styles.metricValue, { color: '#FFF' }]}>{workout.intensity}</Text>
          <Text style={[styles.metricLabel, { color: '#FFF' }]}>intensidad</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{workout.exercises.length}</Text>
          <Text style={styles.metricLabel}>ejercicios</Text>
        </View>
      </View>

      {/* Lista de ejercicios */}
      <Text style={styles.sectionTitle}>Ejercicios realizados</Text>
      <FlatList
        data={workout.exercises}
        keyExtractor={(item) => item.id}
        renderItem={renderExercise}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#E74C3C',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3498DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  headerInfo: {
    marginLeft: 12,
  },
  userName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2C3E50',
  },
  date: {
    fontSize: 13,
    color: '#95A5A6',
    marginTop: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 16,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  metricBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C3E50',
  },
  metricLabel: {
    fontSize: 11,
    color: '#95A5A6',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 12,
  },
  exerciseRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  exerciseName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  exerciseDetail: {
    fontSize: 13,
    color: '#7F8C8D',
  },
});
