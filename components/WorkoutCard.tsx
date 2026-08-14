import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Workout } from '../types';

interface WorkoutCardProps {
  workout: Workout;
  onPress?: () => void;
}

// Componente reutilizable que muestra un resumen de entrenamiento.
// Se usa tanto en el Feed (entrenamientos de amigos) como en el Profile (entrenamientos propios).
export default function WorkoutCard({ workout, onPress }: WorkoutCardProps) {
  // Formateamos la fecha para mostrarla de forma legible
  const formattedDate = new Date(workout.date).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  // Color del badge de intensidad según el nivel
  const intensityColor =
    workout.intensity === 'High'
      ? '#E74C3C'
      : workout.intensity === 'Medium'
        ? '#F39C12'
        : '#2ECC71';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Encabezado: avatar + nombre + fecha */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {workout.user.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.userName}>{workout.user.name}</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>
      </View>

      {/* Título del entrenamiento */}
      <Text style={styles.title}>{workout.title}</Text>

      {/* Fila de métricas: duración, intensidad, ejercicios */}
      <View style={styles.metricsRow}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{workout.durationMinutes}</Text>
          <Text style={styles.metricLabel}>min</Text>
        </View>

        <View style={[styles.intensityBadge, { backgroundColor: intensityColor }]}>
          <Text style={styles.intensityText}>{workout.intensity}</Text>
        </View>

        <View style={styles.metric}>
          <Text style={styles.metricValue}>{workout.exercises.length}</Text>
          <Text style={styles.metricLabel}>ejercicios</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    // Sombra para Android
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3498DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  headerText: {
    marginLeft: 10,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2C3E50',
  },
  date: {
    fontSize: 12,
    color: '#95A5A6',
    marginTop: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 12,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metric: {
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
  },
  metricLabel: {
    fontSize: 11,
    color: '#95A5A6',
    marginTop: 2,
  },
  intensityBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 12,
  },
  intensityText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
