import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';

import { Workout } from '@/types';
import { api } from '@/services/api';
import WorkoutCard from '@/components/WorkoutCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';

// Pantalla principal: Feed social con los entrenamientos de amigos (datos mock).
export default function FeedScreen() {
  // Estado para almacenar la lista de entrenamientos
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  // Estado para controlar si estamos cargando datos (para mostrar el spinner)
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // useEffect se ejecuta una sola vez al montar el componente.
  // Llama a la API mock que tiene latencia artificial (800ms).
  useEffect(() => {
    const loadFeed = async () => {
      try {
        setLoading(true);
        const data = await api.getFeedWorkouts();
        setWorkouts(data);
      } finally {
        setLoading(false);
      }
    };

    loadFeed();
  }, []);

  // Mientras los datos se cargan, mostramos el spinner
  if (loading) {
    return <LoadingSpinner message="Cargando el feed..." />;
  }

  // Si no hay entrenamientos, mostramos el estado vacío
  if (workouts.length === 0) {
    return <EmptyState message="No hay entrenamientos en el feed todavía." />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={workouts}
        // keyExtractor le da a cada elemento un ID único para que React lo renderice eficientemente
        keyExtractor={(item) => item.id}
        // renderItem define cómo se muestra cada elemento de la lista
        renderItem={({ item }) => (
          <WorkoutCard
            workout={item}
            // Al tocar una tarjeta, navegamos a la pantalla de detalle pasando el ID
            onPress={() => router.push(`/workout/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  list: {
    paddingVertical: 8,
  },
});
