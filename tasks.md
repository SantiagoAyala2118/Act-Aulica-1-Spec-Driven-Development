# Tareas de Implementación (Liftoff)

- [x] **T01 - Setup de Tipos y Mocks Base:** Crear directorio `types/` y `services/`. Definir interfaces de TypeScript y crear los datos estáticos de prueba (`mockData.ts`) junto con la función `delay()` para simular red.
- [ ] **T02 - Componentes UI Base:** Crear la carpeta `components/` y desarrollar `WorkoutCard` (diseño visual estático) y `LoadingSpinner`.
- [ ] **T03 - Pantalla Feed (Navegación y Listado):** Configurar el layout de tabs (`app/(tabs)`). Implementar la lógica en `feed.tsx` para llamar al mock, manejar el estado de carga y renderizar un `FlatList` con las `WorkoutCards`.
- [ ] **T04 - Pantalla Workout Detail:** Crear la ruta dinámica `app/workout/[id].tsx`. Implementar la lógica para obtener el ID, buscar los detalles del entrenamiento en los mocks y mostrar la lista de ejercicios realizados.
- [ ] **T05 - Pantalla Log Workout (UI Formulario):** Crear la ruta `app/log-workout.tsx`. Diseñar el formulario con estado local (useState) para Título, Duración e Intensidad. Implementar lógica de validación básica.
- [ ] **T06 - Integración de Formulario con AsyncStorage:** Escribir las funciones en `services/storage.ts` para guardar y leer de `AsyncStorage`. Conectar el formulario para guardar el dato al presionar "Guardar".
- [ ] **T07 - Pantalla Profile:** Implementar `profile.tsx`. Leer el historial de entrenamientos desde `AsyncStorage`, manejar el estado de carga y el estado vacío ("No tienes entrenamientos"). Mostrar la lista reutilizando `WorkoutCard`.
- [ ] **T08 - Refinamiento y Pruebas en Dispositivo:** Limpieza de código, ajustes de estilos finales, y validación exhaustiva de todo el flujo en Expo Go en un dispositivo físico.
