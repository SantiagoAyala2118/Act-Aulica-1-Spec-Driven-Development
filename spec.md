# Especificación: Liftoff (Prototipo)

## Reglas del Proyecto (Constitution)
- **Stack Tecnológico:** React Native, Expo (SDK 54), `expo-router`.
- **Backend:** Sin backend real. Uso exclusivo de Mocks con `Promise` + `setTimeout` (latencia simulada de 500-1000ms).
- **Persistencia (Plus):** Se utilizará `AsyncStorage` para guardar los entrenamientos propios del usuario en el dispositivo.
- **Idioma de Código:** Nombres de variables, funciones y componentes en **inglés**. Comentarios y documentación (Markdown) en **español**.
- **Gestión de Estados:** Todas las peticiones a los mocks deben manejar y mostrar explícitamente el estado de **Carga** (loading) y estado **Vacío** (empty).

---

## El Qué (Especificación Funcional)

Liftoff es una app social de fitness donde los usuarios pueden ver la actividad de sus amigos, inspirarse y registrar sus propias rutinas de entrenamiento. 

### Historias de Usuario
1. **Como usuario**, quiero ver un *Feed* (muro social) con los entrenamientos recientes de mis amigos para motivarme.
2. **Como usuario**, quiero tocar un entrenamiento del *Feed* para ver el detalle de los ejercicios, series y pesos que realizó esa persona.
3. **Como usuario**, quiero registrar un nuevo entrenamiento mediante un formulario validado, para llevar mi seguimiento personal.
4. **Como usuario**, quiero tener un perfil donde pueda ver el historial de los entrenamientos que yo mismo he registrado.

### Pantallas (Min. 4)
1. **Feed Screen (Tab 1):** 
   - Listado de entrenamientos recientes de otros usuarios (datos mock).
   - Muestra spinner durante la carga artificial.
2. **Workout Detail Screen (Ruta anidada):** 
   - Pantalla a la que se navega al tocar un ítem del Feed. Muestra los detalles de ese entrenamiento específico (lista de ejercicios y repeticiones).
3. **Log Workout Screen (Modal o Tab 2):** 
   - Formulario de alta para registrar un nuevo entrenamiento.
   - **Campos:** Título de la rutina (ej: "Día de Piernas"), Duración en minutos, y Nivel de intensidad.
   - **Validación:** El título no puede estar vacío, la duración debe ser un número mayor a 0.
4. **Profile Screen (Tab 3):** 
   - Muestra los datos estáticos del usuario actual y una lista de los entrenamientos que ha creado localmente (recuperados desde `AsyncStorage`).

### Criterios de Aceptación
- La navegación principal utiliza `expo-router` con un layout de pestañas (Tabs) y navegación a detalles.
- El Feed debe implementar latencia artificial (por ejemplo, 800ms) y mostrar un indicador de carga.
- El formulario de registro previene la creación si los datos son inválidos y muestra mensajes de error en la UI.
- Los entrenamientos propios registrados en el formulario se guardan usando `AsyncStorage` para que persistan si se recarga la app.
- Si no hay entrenamientos creados en el Perfil, se debe mostrar un estado "vacío" adecuado (Empty State).
- Todo debe poder ejecutarse y probarse en **Expo Go** en un teléfono físico.

### Fuera de Alcance (Out of Scope)
Para mantenernos dentro de las limitaciones de un prototipo SDD áulico sin backend, **NO** se implementará:
- Registro de cuentas reales o inicio de sesión (Login/Signup real).
- Bases de datos en la nube (Firebase, Supabase, etc.).
- Subida de fotos reales desde la cámara (se usarán URLs o avatares por defecto).
- Sistema real de agregar/eliminar amigos o chat (el feed social es puramente visual y mockeado).
