import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';

import { Workout } from '@/types';
import { mockUsers } from '@/services/mockData';
import { saveWorkout } from '@/services/storage';

// Pantalla modal para registrar un nuevo entrenamiento.
// Tiene un formulario con validación de campos según la spec:
// - Título: no puede estar vacío.
// - Duración: debe ser un número mayor a 0.
// - Intensidad: se selecciona entre Low, Medium, High.
export default function LogWorkoutScreen() {
  const router = useRouter();

  // Estados del formulario
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [intensity, setIntensity] = useState<'Low' | 'Medium' | 'High'>('Medium');

  // Estados de errores de validación (para mostrar mensajes en la UI)
  const [errors, setErrors] = useState<{ title?: string; duration?: string }>({});

  // Opciones de intensidad para los botones de selección
  const intensityOptions: Array<'Low' | 'Medium' | 'High'> = ['Low', 'Medium', 'High'];

  // Función de validación: revisa cada campo y retorna true si todo está OK
  const validate = (): boolean => {
    const newErrors: { title?: string; duration?: string } = {};

    // El título no puede estar vacío
    if (!title.trim()) {
      newErrors.title = 'El título es obligatorio.';
    }

    // La duración debe ser un número mayor a 0
    const durationNum = parseInt(duration, 10);
    if (!duration.trim() || isNaN(durationNum) || durationNum <= 0) {
      newErrors.duration = 'La duración debe ser un número mayor a 0.';
    }

    setErrors(newErrors);
    // Si no hay claves en el objeto de errores, la validación pasó
    return Object.keys(newErrors).length === 0;
  };

  // Función que se ejecuta al presionar "Guardar"
  // Función que se ejecuta al presionar "Guardar"
  // Crea un objeto Workout y lo guarda en AsyncStorage usando el servicio storage.ts
  const handleSave = async () => {
    if (!validate()) {
      return; // Si la validación falla, no hacemos nada
    }

    // Creamos el objeto Workout con los datos del formulario
    const newWorkout: Workout = {
      id: `my-${Date.now()}`, // ID único basado en timestamp
      title: title.trim(),
      durationMinutes: parseInt(duration, 10),
      intensity,
      date: new Date().toISOString(),
      user: mockUsers.currentUser,
      exercises: [], // El prototipo no incluye agregar ejercicios individuales
      likes: 0,
    };

    await saveWorkout(newWorkout);

    Alert.alert(
      'Entrenamiento registrado',
      `"${newWorkout.title}" guardado correctamente.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  // Color del botón de intensidad según si está seleccionado o no
  const getIntensityStyle = (option: 'Low' | 'Medium' | 'High') => {
    const isSelected = intensity === option;
    const colors = {
      Low: '#2ECC71',
      Medium: '#F39C12',
      High: '#E74C3C',
    };
    return {
      backgroundColor: isSelected ? colors[option] : '#ECEFF1',
    };
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* Campo: Título */}
        <Text style={styles.label}>Título de la rutina</Text>
        <TextInput
          style={[styles.input, errors.title ? styles.inputError : null]}
          placeholder="Ej: Día de Piernas"
          placeholderTextColor="#BDC3C7"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            // Limpiamos el error al escribir
            if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
          }}
        />
        {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}

        {/* Campo: Duración */}
        <Text style={styles.label}>Duración (minutos)</Text>
        <TextInput
          style={[styles.input, errors.duration ? styles.inputError : null]}
          placeholder="Ej: 45"
          placeholderTextColor="#BDC3C7"
          value={duration}
          onChangeText={(text) => {
            setDuration(text);
            if (errors.duration) setErrors((prev) => ({ ...prev, duration: undefined }));
          }}
          keyboardType="numeric"
        />
        {errors.duration && <Text style={styles.errorText}>{errors.duration}</Text>}

        {/* Campo: Intensidad (selector visual) */}
        <Text style={styles.label}>Nivel de intensidad</Text>
        <View style={styles.intensityRow}>
          {intensityOptions.map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.intensityButton, getIntensityStyle(option)]}
              onPress={() => setIntensity(option)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.intensityText,
                  intensity === option ? styles.intensityTextSelected : null,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Botón Guardar */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
          <Text style={styles.saveButtonText}>Guardar Entrenamiento</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 6,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#2C3E50',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  inputError: {
    borderColor: '#E74C3C',
  },
  errorText: {
    color: '#E74C3C',
    fontSize: 12,
    marginTop: 4,
  },
  intensityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  intensityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  intensityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7F8C8D',
  },
  intensityTextSelected: {
    color: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: '#3498DB',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 32,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
