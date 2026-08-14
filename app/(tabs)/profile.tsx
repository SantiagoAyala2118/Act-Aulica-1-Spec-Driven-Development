import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';

import { Workout } from '@/types';
import { mockUsers } from '@/services/mockData';
import { getMyWorkouts } from '@/services/storage';
import WorkoutCard from '@/components/WorkoutCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';

// Pantalla de perfil del usuario.
// Muestra los datos estáticos del usuario actual y una lista
// de los entrenamientos que ha creado localmente (guardados en AsyncStorage).
export default function ProfileScreen() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);

  const user = mockUsers.currentUser;

  // useFocusEffect se ejecuta cada vez que la pantalla gana el foco.
  // Esto es necesario para que al volver del formulario de registro,
  // la lista se actualice con el nuevo entrenamiento guardado.
  useFocusEffect(
    useCallback(() => {
      const loadWorkouts = async () => {
        setLoading(true);
        const data = await getMyWorkouts();
        setWorkouts(data);
        setLoading(false);
      };

      loadWorkouts();
    }, [])
  );

  return (
    <View style={styles.container}>
      {/* Encabezado del perfil */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.statsText}>
          {workouts.length} {workouts.length === 1 ? 'entrenamiento' : 'entrenamientos'} registrados
        </Text>
      </View>

      {/* Lista de entrenamientos propios */}
      {loading ? (
        <LoadingSpinner message="Cargando tus entrenamientos..." />
      ) : workouts.length === 0 ? (
        <EmptyState message="No tenés entrenamientos registrados. ¡Tocá el + en el Feed para crear uno!" />
      ) : (
        <FlatList
          data={workouts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <WorkoutCard workout={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 8,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#3498DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2C3E50',
  },
  statsText: {
    fontSize: 13,
    color: '#95A5A6',
    marginTop: 4,
  },
  list: {
    paddingVertical: 8,
  },
});
