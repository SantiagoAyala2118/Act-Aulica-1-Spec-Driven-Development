# Plan Técnico: Liftoff

## 1. Arquitectura y Estructura de Carpetas
El proyecto seguirá una estructura modular basada en características, aprovechando el enrutamiento basado en archivos de `expo-router`:

- **`app/`**: Contiene todas las pantallas y la lógica de enrutamiento.
  - `(tabs)/`: Layout de pestañas principal.
    - `feed.tsx`: Pantalla principal (Feed social).
    - `profile.tsx`: Pantalla de perfil del usuario.
  - `workout/[id].tsx`: Pantalla de detalle de entrenamiento (Ruta dinámica).
  - `log-workout.tsx`: Pantalla del formulario de registro (Modal o Stack).
- **`components/`**: Componentes de UI reutilizables.
  - `WorkoutCard.tsx`: Tarjeta para mostrar un resumen de entrenamiento.
  - `LoadingSpinner.tsx`: Componente para estados de carga.
  - `FormField.tsx`: Input estandarizado para formularios.
- **`services/`**: Lógica de acceso a datos (Mocks).
  - `mockData.ts`: Datos estáticos de prueba (amigos, ejercicios).
  - `api.ts`: Funciones asíncronas con `setTimeout` que simulan las llamadas a red.
  - `storage.ts`: Funciones de utilidad para manejar `AsyncStorage`.
- **`types/`**: Definiciones de tipos de TypeScript (`Workout`, `User`, `Exercise`).

## 2. Estrategia de Navegación
Utilizaremos **Expo Router** con la siguiente configuración:
- Un **Tab Navigator** en la base (Feed, Profile).
- Una **Ruta Anidada (Stack)** para el detalle del entrenamiento (`workout/[id]`), lo que permite el botón de "Volver" natural de iOS/Android.
- Una **Ruta Modal** (opcionalmente) para "Log Workout", permitiendo una experiencia de interrupción fluida.

## 3. Gestión de Datos y Estado
- **Estado Local:** Se utilizará `useState` y `useEffect` de React en los componentes individuales para manejar los estados de "Carga" y "Vacío".
- **Backend Simulado (Mocks):** Las funciones en `services/api.ts` devolverán Promesas que se resolverán después de 500-1000ms.
- **Persistencia Local:** Los entrenamientos creados por el usuario en el formulario se guardarán localmente usando `AsyncStorage`. Al cargar el Profile, se leerán de allí.

## 4. Reutilización de Componentes
- La `WorkoutCard` se diseñará de forma genérica para poder utilizarse tanto en la lista del *Feed* (datos de amigos) como en la lista del *Profile* (datos propios).
