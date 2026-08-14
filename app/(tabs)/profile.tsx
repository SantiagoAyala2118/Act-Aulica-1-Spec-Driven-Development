import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Pantalla de perfil (placeholder). Se completará en la tarea T07.
export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Pantalla de Perfil (próximamente)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F6F8',
  },
  text: {
    fontSize: 16,
    color: '#95A5A6',
  },
});
