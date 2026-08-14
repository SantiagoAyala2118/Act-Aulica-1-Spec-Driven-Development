# Especificación Técnica - Liftoff

## 1. Visión General

Liftoff es una aplicación móvil de fitness con un enfoque social y competitivo. Permite a los usuarios registrar sus entrenamientos diarios, ganar experiencia, subir de "rango" y competir en una tabla de clasificación global contra sus amigos y la comunidad.

## 2. Alcance del Prototipo

**En alcance:**

- Interfaz móvil desarrollada en React Native utilizando Expo Router.
- Navegación entre 4 pantallas principales y secundarias.
- Renderizado de datos mediante Mocks con latencia simulada de 500ms a 1000ms.
- Manejo de estados de carga (Loading) y estados vacíos (Empty states).
- Formulario de registro de entrenamiento con validación de campos obligatorios.

**Fuera de alcance (Límites explícitos):**

- Autenticación real (login/registro). Se asumirá un usuario "logueado" hardcodeado.
- Backend real, base de datos y persistencia en la nube.
- Funcionalidades sociales complejas (chats, solicitudes de amistad reales, comentarios en posts).

## 3. Modelo de Datos (Mocks)

Los datos serán provistos por funciones asíncronas simulando un entorno de red. Entidades principales:

- **User:** `id`, `name`, `username`, `rankLevel` (ej. Bronce, Plata, Oro), `totalPoints`, `avatarUrl`.
- **Workout:** `id`, `userId`, `title`, `durationMinutes`, `pointsEarned`, `date`, `exercises` (array).
- **Exercise:** `name`, `sets`, `reps`, `weightKg`.

## 4. Requisitos Funcionales y Pantallas (Mínimo 4)

### Pantalla 1: Feed de Entrenamientos (Listado principal)

- **Ruta:** `/(tabs)/index`
- **Descripción:** Muestra un listado cronológico de los entrenamientos recientes de la comunidad.
- **Criterios de aceptación:**
  - Mostrar un "Loading spinner" mientras se resuelven los mocks.
  - Mostrar al menos 5 tarjetas de entrenamiento.
  - Si no hay datos, mostrar un mensaje de "No hay actividad reciente".
  - Cada tarjeta debe ser clickeable y navegar al detalle del entrenamiento.

### Pantalla 2: Detalle del Entrenamiento

- **Ruta:** `/workout/[id]`
- **Descripción:** Vista profunda de un elemento de la lista.
- **Criterios de aceptación:**
  - Mostrar el autor, título, tiempo total y puntos ganados.
  - Renderizar una lista interna de los ejercicios realizados (nombre, series, reps, peso).
  - Botón de retroceso funcional.

### Pantalla 3: Registrar Entrenamiento (Formulario de alta)

- **Ruta:** `/workout/new`
- **Descripción:** Formulario para que el usuario suba su rutina del día.
- **Criterios de aceptación:**
  - Campos: Título (Texto), Duración (Número), y un área para añadir un ejercicio básico.
  - Validaciones: El título no puede estar vacío; la duración debe ser mayor a 0.
  - Mostrar mensajes de error en rojo debajo de los campos si fallan las validaciones.
  - Simular el guardado (loading con bloqueo de pantalla) y redirigir al Feed mostrando éxito.

### Pantalla 4: Leaderboard (Ranking Global)

- **Ruta:** `/(tabs)/ranking`
- **Descripción:** Tabla competitiva que lista a los usuarios ordenados por puntos.
- **Criterios de aceptación:**
  - Destacar a los 3 primeros lugares visualmente.
  - Mostrar la posición, nombre, rango actual (con ícono o color) y puntuación de cada usuario.
