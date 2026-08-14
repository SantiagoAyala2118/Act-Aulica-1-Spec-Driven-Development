# Investigación de Especificación: Desarrollo Spec-Driven con Expo y React Native

## Introducción

Este documento tiene las respuestas a las preguntas sobre React Native, Expo, SDD y otras cosas que investigamos. Cada respuesta está escrita en lenguaje simple, como si fuera un estudiante explicando lo que aprendió, con referencias a las fuentes.

---

## Tabla de Contenidos

1. [React Native](#1-react-native)
2. [Expo](#2-expo)
3. [Spec-Driven Development (SDD)](#3-spec-driven-development-sdd)
4. [Agentes de Código y Skills](#4-agentes-de-código-y-skills)
5. [Mocks](#5-mocks)

---

## 1. React Native

### 1.1 Definición, Problemática y Funcionamiento

**Pregunta:** ¿Qué es React Native y qué problema resuelve? ¿Cómo logra que código JavaScript termine mostrando componentes nativos en el teléfono?

**Respuesta:**

React Native es un framework que te permite crear apps para iPhone y Android escribiendo código en JavaScript. Lo bueno es que escribes una sola vez y funciona en los dos teléfonos, en lugar de tener que escribir todo dos veces.

Lo hace mediante un "puente" que traduce lo que escribes en JavaScript a componentes que entienden los teléfonos. Es como un traductor entre tu código y el teléfono.

**Fuente:** [React Native Documentation](https://reactnative.dev/)

### 1.2 Comparativa: Enfoques de Desarrollo Móvil

**Pregunta:** ¿En qué se diferencia del desarrollo nativo puro (Kotlin/Swift) y de las apps híbridas basadas en web (Ionic, PWA)? Ventajas y desventajas de cada enfoque.

**Respuesta:**

Hay tres formas de hacer apps móviles:

**Nativo Puro (Kotlin/Swift):**

- ✅ Funciona re bien y accedes a todo del teléfono
- ❌ Tienes que escribir todo dos veces (iOS y Android)

**React Native:**

- ✅ Escribes una vez, funciona en ambos
- ❌ A veces es un poquito más lento

**Apps Web (Ionic, PWA):**

- ✅ Muy rápido de hacer
- ❌ Funciona peor y no accedes a todo del teléfono

**Fuente:** [React Native Documentation](https://reactnative.dev/)

### 1.3 Casos de Uso: Aplicaciones Producción

**Pregunta:** Mencione tres aplicaciones comerciales construidas con React Native.

**Respuesta:**

1. **Facebook** - Usa React Native
2. **Instagram** - Usa React Native
3. **Microsoft Teams** - Usa React Native

**Fuente:** [React Native Documentation](https://reactnative.dev/)

---

## 2. Expo

### 2.1 Características Diferenciadoras y Expo Go

**Pregunta:** ¿Qué funcionalidades agrega Expo a React Native en su forma básica? ¿Qué es Expo Go y cómo facilita el proceso de pruebas en dispositivos móviles?

**Respuesta:**

Expo te facilita mucho las cosas. Te da herramientas ya hechas y un CLI para no tener que configurar un montón de cosas.

**Expo Go** es una app que descargas en el teléfono y te permite probar tu código sin compilar. Solo escaneas un código QR y ves tu app funcionando en tiempo real.

**Fuente:** [Expo Documentation](https://docs.expo.dev/)

### 2.2 Sistema de Enrutamiento: expo-router

**Pregunta:** ¿Qué es `expo-router` y cómo gestiona la navegación en aplicaciones Expo?

**Respuesta:**

`expo-router` es un sistema para navegar entre pantallas. Es muy simple: los archivos que pones en la carpeta `app/` se convierten automáticamente en rutas. Por ejemplo, si creas `app/profile.tsx`, automáticamente tienes la ruta `/profile`.

Si quieres parámetros (como un ID), usas corchetes: `[id].tsx`.

**Fuente:** [Expo Router Introduction](https://docs.expo.dev/router/introduction/)

### 2.3 Criterios de Adopción y Limitaciones

**Pregunta:** ¿Cuándo es recomendable utilizar Expo? ¿Cuáles son sus limitaciones técnicas?

**Respuesta:**

**Cuándo usar Expo:**

- Cuando es tu primer proyecto
- Cuando quieres empezar rápido
- Cuando no necesitas cosas muy complicadas del teléfono

**Limitaciones:**

- Expo Go solo tiene ciertos módulos nativos. Si necesitas algo más específico, tienes que "expulsar" el proyecto, lo que hace todo más complicado.

**Fuente:** [Expo Documentation](https://docs.expo.dev/)

---

## 3. Spec-Driven Development (SDD)

### 3.1 Fundamentos y Contexto de Surgimiento

**Pregunta:** ¿Qué es el desarrollo guiado por especificaciones? ¿Por qué ha emergido junto con los agentes de inteligencia artificial? ¿Qué es el denominado "vibe coding" y qué problemas identifica?

**Respuesta:**

**SDD (Spec-Driven Development)** significa: primero escribes QIÚE quieres hacer (la especificación), y después escribes el código para hacerlo.

Apareció con la IA porque los agentes (como ChatGPT) pueden generar código si le das una especificación clara.

**Vibe Coding** es lo opuesto: dejas que la IA escriba código sin planeación. Eso produce código feo, desorganizado y con errores. Problemas:

1. No sabes por qué se hizo así
2. Es difícil de arreglar después
3. Tiene muchos errores

**Fuente:** [GitHub Spec Kit Documentation](https://github.github.io/spec-kit/)

### 3.2 Flujo de Trabajo Estándar

**Pregunta:** ¿Cuál es el flujo típico de SDD? (reglas del proyecto → especificación → plan técnico → tareas → implementación)

**Respuesta:**

El flujo es así:

1. **Reglas del proyecto:** Define las reglas básicas (qué tecnologías usar, cómo nombramos las cosas, etc.)
2. **Especificación:** Escribes QUÉ quieres hacer (historias, pantallas, qué debe pasar)
3. **Plan técnico:** Defines CÓMO lo vas a hacer (archivos, carpetas, estructura)
4. **Tareas:** Divides todo en tareas pequeñas
5. **Implementación:** Codificas con ayuda de la IA

**Fuente:** [GitHub Spec Kit Repository](https://github.com/github/spec-kit)

### 3.3 Ecosistema de Herramientas

**Pregunta:** ¿Qué herramientas existen para SDD? Investigar al menos GitHub Spec Kit y una alternativa (por ejemplo, Kiro). ¿Con qué agentes de IA funcionan estas herramientas?

**Respuesta:**

**GitHub Spec Kit:** Es una herramienta de línea de comandos que te ayuda a crear especificaciones y planes a partir de una descripción. Funciona con Claude, GPT y Gemini.

**Kiro:** Similar a Spec Kit, pero está integrada mejor en el editor Cursor.

Ambas funcionan con cualquier IA (Claude Code, GitHub Copilot, Cursor, etc.).

**Fuentes:**

- [GitHub Spec Kit](https://github.github.io/spec-kit/)
- [Kiro](https://kiro.dev/)

---

## 4. Agentes de Código y Skills

### 4.1 Definición y Diferenciación

**Pregunta:** ¿Qué es un agente de código (Claude Code, GitHub Copilot, Cursor, Gemini CLI) y cómo se diferencia de un asistente conversacional estándar?

**Respuesta:**

Un **agente de código** es una IA que puede hacer mucho más que un chat normal:

- Lee y modifica archivos de tu proyecto
- Ejecuta comandos en la terminal
- Entiende todo el contexto del proyecto
- Hace varias cosas en sequence sin que tengas que estar dándole órdenes

Un chat normal solo responde preguntas. No puede tocar tus archivos ni ejecutar nada.

**Fuente:** [Claude Code Documentation](https://code.claude.com/)

### 4.2 Archivos de Contexto

**Pregunta:** ¿Cuál es la funcionalidad de archivos de contexto como `AGENTS.md` o `CLAUDE.md`?

**Respuesta:**

Estos archivos son como "reglas" que le das a la IA. Le dicen:

- Qué tecnologías usar
- Cómo nombrar las cosas
- Qué está permitido y qué no
- Cómo quieres que escriba el código

Cuando abres un proyecto, la IA lee estos archivos automáticamente y los sigue.

**Fuente:** [Claude Code Documentation](https://code.claude.com/)

### 4.3 Sistema de Skills

**Pregunta:** ¿Qué son las skills de un agente? ¿Dónde se obtienen skills desarrolladas por la comunidad y cuál es el procedimiento de instalación?

**Respuesta:**

**Skills** son como "superpoderes" para la IA. Son herramientas especializadas para hacer cosas específicas, como:

- Generar componentes
- Configurar navegación
- Hacer autenticación
- etc.

**Dónde conseguirlas:** En GitHub o en los marketplaces de editores como Cursor.

**Cómo instalarlas:** Generalmente copias los archivos a una carpeta especial (como `.cursor/skills/`) o usas un comando del editor para instalarlas.

**Fuente:** [Cursor Skills Reference](https://cursor.com/docs/skills.md)

---

## 5. Mocks

### 5.1 Concepto y Aplicabilidad

**Pregunta:** ¿Qué es un mock? ¿Cómo permite desarrollar una interfaz completa sin la disponibilidad de un backend funcional?

**Respuesta:**

Un **mock** son datos falsos que simula una API real. Es útil porque:

- El backend puede no estar listo, pero vos ya podes trabajar en la app
- Puedes probar diferentes escenarios (datos vacíos, errores, etc.)
- Es más rápido desarrollar en paralelo

Es como practicar con un enemigo de práctica antes de enfrentarse al enemigo real.

**Fuente:** [React Native Testing Documentation](https://reactnative.dev/docs/testing)

### 5.2 Estrategias de Implementación en React Native

**Pregunta:** ¿Qué estrategias existen en React Native para implementar mocks? (JSON estático, servicios simulados con `Promise` + `setTimeout`, `AsyncStorage`)

**Respuesta:**

Hay 3 formas de hacer mocks:

**1. JSON Estático:** Tienes un archivo .json con datos que usas directamente. Muy simple pero no simula la latencia de una API.

**2. Promise + setTimeout:** Haces una función async que retorna datos después de un tiempo (simula que la API demora). Es la forma más realista y la más usada.

**3. AsyncStorage:** Guardas datos localmente en el teléfono para simular una base de datos. Útil si quieres probar que los datos persisten.

La mejor es la de **Promise + setTimeout** porque es más realista.

**Fuentes:**

- [React Native Testing Documentation](https://reactnative.dev/docs/testing)
- [Expo Router Testing Guide](https://docs.expo.dev/router/reference/testing/)

---

## Notas Finales

Todas las respuestas están. Ahora falta que las analicemos juntos en clase.

---

# Comienzo del proceso de desarrollo y toma de decisiones

## Etapa 2: Especificación

### 2.2 Sistema de Enrutamiento: expo-router

**Pregunta:** ¿Qué es `expo-router` y cómo gestiona la navegación en aplicaciones Expo?

**Respuesta:**

`expo-router` es un sistema para navegar entre pantallas. Es muy simple: los archivos que pones en la carpeta `app/` se convierten automáticamente en rutas. Por ejemplo, si creas `app/profile.tsx`, automáticamente tienes la ruta `/profile`.

Si quieres parámetros (como un ID), usas corchetes: `[id].tsx`.

**Fuente:** [Expo Router Introduction](https://docs.expo.dev/router/introduction/)

### 2.3 Criterios de Adopción y Limitaciones

**Pregunta:** ¿Cuándo es recomendable utilizar Expo? ¿Cuáles son sus limitaciones técnicas?

**Respuesta:**

**Cuándo usar Expo:**

- Cuando es tu primer proyecto
- Cuando quieres empezar rápido
- Cuando no necesitas cosas muy complicadas del teléfono

**Limitaciones:**

- Expo Go solo tiene ciertos módulos nativos. Si necesitas algo más específico, tienes que "expulsar" el proyecto, lo que hace todo más complicado.

**Fuente:** [Expo Documentation](https://docs.expo.dev/)

---

## 3. Spec-Driven Development (SDD)

### 3.1 Fundamentos y Contexto de Surgimiento

**Pregunta:** ¿Qué es el desarrollo guiado por especificaciones? ¿Por qué ha emergido junto con los agentes de inteligencia artificial? ¿Qué es el denominado "vibe coding" y qué problemas identifica?

**Respuesta:**

**SDD (Spec-Driven Development)** significa: primero escribes QIÚE quieres hacer (la especificación), y después escribes el código para hacerlo.

Apareció con la IA porque los agentes (como ChatGPT) pueden generar código si le das una especificación clara.

**Vibe Coding** es lo opuesto: dejas que la IA escriba código sin planeación. Eso produce código feo, desorganizado y con errores. Problemas:

1. No sabes por qué se hizo así
2. Es difícil de arreglar después
3. Tiene muchos errores

**Fuente:** [GitHub Spec Kit Documentation](https://github.github.io/spec-kit/)

### 3.2 Flujo de Trabajo Estándar

**Pregunta:** ¿Cuál es el flujo típico de SDD? (reglas del proyecto → especificación → plan técnico → tareas → implementación)

**Respuesta:**

El flujo es así:

1. **Reglas del proyecto:** Define las reglas básicas (qué tecnologías usar, cómo nombramos las cosas, etc.)
2. **Especificación:** Escribes QUÉ quieres hacer (historias, pantallas, qué debe pasar)
3. **Plan técnico:** Defines CÓMO lo vas a hacer (archivos, carpetas, estructura)
4. **Tareas:** Divides todo en tareas pequeñas
5. **Implementación:** Codificas con ayuda de la IA

**Fuente:** [GitHub Spec Kit Repository](https://github.com/github/spec-kit)

### 3.3 Ecosistema de Herramientas

**Pregunta:** ¿Qué herramientas existen para SDD? Investigar al menos GitHub Spec Kit y una alternativa (por ejemplo, Kiro). ¿Con qué agentes de IA funcionan estas herramientas?

**Respuesta:**

**GitHub Spec Kit:** Es una herramienta de línea de comandos que te ayuda a crear especificaciones y planes a partir de una descripción. Funciona con Claude, GPT y Gemini.

**Kiro:** Similar a Spec Kit, pero está integrada mejor en el editor Cursor.

Ambas funcionan con cualquier IA (Claude Code, GitHub Copilot, Cursor, etc.).

**Fuentes:**

- [GitHub Spec Kit](https://github.github.io/spec-kit/)
- [Kiro](https://kiro.dev/)

---

## 4. Agentes de Código y Skills

### 4.1 Definición y Diferenciación

**Pregunta:** ¿Qué es un agente de código (Claude Code, GitHub Copilot, Cursor, Gemini CLI) y cómo se diferencia de un asistente conversacional estándar?

**Respuesta:**

Un **agente de código** es una IA que puede hacer mucho más que un chat normal:

- Lee y modifica archivos de tu proyecto
- Ejecuta comandos en la terminal
- Entiende todo el contexto del proyecto
- Hace varias cosas en sequence sin que tengas que estar dándole órdenes

Un chat normal solo responde preguntas. No puede tocar tus archivos ni ejecutar nada.

**Fuente:** [Claude Code Documentation](https://code.claude.com/)

### 4.2 Archivos de Contexto

**Pregunta:** ¿Cuál es la funcionalidad de archivos de contexto como `AGENTS.md` o `CLAUDE.md`?

**Respuesta:**

Estos archivos son como "reglas" que le das a la IA. Le dicen:

- Qué tecnologías usar
- Cómo nombrar las cosas
- Qué está permitido y qué no
- Cómo quieres que escriba el código

Cuando abres un proyecto, la IA lee estos archivos automáticamente y los sigue.

**Fuente:** [Claude Code Documentation](https://code.claude.com/)

### 4.3 Sistema de Skills

**Pregunta:** ¿Qué son las skills de un agente? ¿Dónde se obtienen skills desarrolladas por la comunidad y cuál es el procedimiento de instalación?

**Respuesta:**

**Skills** son como "superpoderes" para la IA. Son herramientas especializadas para hacer cosas específicas, como:

- Generar componentes
- Configurar navegación
- Hacer autenticación
- etc.

**Dónde conseguirlas:** En GitHub o en los marketplaces de editores como Cursor.

**Cómo instalarlas:** Generalmente copias los archivos a una carpeta especial (como `.cursor/skills/`) o usas un comando del editor para instalarlas.

**Fuente:** [Cursor Skills Reference](https://cursor.com/docs/skills.md)

---

## 5. Mocks

### 5.1 Concepto y Aplicabilidad

**Pregunta:** ¿Qué es un mock? ¿Cómo permite desarrollar una interfaz completa sin la disponibilidad de un backend funcional?

**Respuesta:**

Un **mock** son datos falsos que simula una API real. Es útil porque:

- El backend puede no estar listo, pero vos ya podes trabajar en la app
- Puedes probar diferentes escenarios (datos vacíos, errores, etc.)
- Es más rápido desarrollar en paralelo

Es como practicar con un enemigo de práctica antes de enfrentarse al enemigo real.

**Fuente:** [React Native Testing Documentation](https://reactnative.dev/docs/testing)

### 5.2 Estrategias de Implementación en React Native

**Pregunta:** ¿Qué estrategias existen en React Native para implementar mocks? (JSON estático, servicios simulados con `Promise` + `setTimeout`, `AsyncStorage`)

**Respuesta:**

Hay 3 formas de hacer mocks:

**1. JSON Estático:** Tienes un archivo .json con datos que usas directamente. Muy simple pero no simula la latencia de una API.

**2. Promise + setTimeout:** Haces una función async que retorna datos después de un tiempo (simula que la API demora). Es la forma más realista y la más usada.

**3. AsyncStorage:** Guardas datos localmente en el teléfono para simular una base de datos. Útil si quieres probar que los datos persisten.

La mejor es la de **Promise + setTimeout** porque es más realista.

**Fuentes:**

- [React Native Testing Documentation](https://reactnative.dev/docs/testing)
- [Expo Router Testing Guide](https://docs.expo.dev/router/reference/testing/)

---

## Notas Finales

Todas las respuestas están. Ahora falta que las analicemos juntos en clase.

---

# Comienzo del proceso de desarrollo y toma de decisiones

## Herramientas SDD y Agentes utilizados

- **Herramienta SDD:** OpenSpec (instalada como dependencia de desarrollo vía `npm install -D openspec`).
- **Agente de IA inicial:** Google Gemini 3.1 Pro (High) — utilizado para la lectura del proyecto, instalación de OpenSpec, redacción de la spec inicial, plan técnico y tareas.
- **Cambio de agente:** Se migró a **Claude Opus 4.6 (Thinking)** a partir de la tarea T02, para aprovechar sus capacidades de razonamiento extendido durante la fase de implementación.
- **IDE:** Google Antigravity (Antigravity IDE).

## Etapa 2: Especificación

**Prompt:** "queremos crear algo como Liftoff es una aplicación de gimnasio que no solo permite a los usuarios seguir sus entrenamientos, sino que también actúa como una plataforma social donde pueden conectar, competir y compartir su experiencia fitness con amigos y personas que comparten una mentalidad similar."

**Respuesta de la IA:** Propuse una especificación completa (guardada en `spec.md`) que incluye 4 historias de usuario clave, 4 pantallas obligatorias (Feed, Workout Detail, Log Workout, Profile) y el uso de `AsyncStorage` para persistencia local. Se excluyó explícitamente el backend real y el login según las reglas del proyecto.

**Cambios Realizados:**
- Instalación de la herramienta `openspec` como dependencia de desarrollo.
- Creación y redacción inicial del archivo `spec.md`.

## Etapa 3: Plan técnico y tareas

**Prompt:** "Ok. Te voy a detallar lo que se nos hizo saber en clase para que tengas una idea clara del proceso que vamos a seguir... Una vez hayas leido y analizado todo esto, podemos empezar con la primer parte del desarrollo"

**Respuesta de la IA:** Confirmé la adopción estricta de las reglas del proyecto: pedir permiso antes de hacer commit/push, registrar cada prompt y cambio en `PROCESO.md`, y sobreescribir `spec.md` cuando sea necesario. A continuación, generé automáticamente el plan técnico y la división de tareas basándome en la especificación aprobada.

**Cambios Realizados:**
- Se actualizó `PROCESO.md` registrando los pasos de la Etapa 2 y Etapa 3.
- Se completó el archivo `plan.md` con la arquitectura de carpetas, estrategia de navegación (Tabs + Stack), gestión de estado y mocks.
- Se completó el archivo `tasks.md` dividiendo el proyecto en 8 tareas atómicas, desde el setup de tipos hasta el refinamiento final, pasando por la lógica de Mocks y AsyncStorage.

## Etapa 5: Implementación (Desarrollo guiado por tareas)

### T01 - Setup de Tipos y Mocks Base

**Prompt:** "si, estoy listo" (Autorización para iniciar T01).

**Respuesta de la IA:** Procedí a crear la estructura de carpetas `types/` y `services/`. Definí las interfaces principales (`User`, `Exercise`, `Workout`) en TypeScript. Luego, creé el archivo `mockData.ts` con usuarios y entrenamientos de prueba. Finalmente, armé `api.ts` con una función `delay()` usando `Promise` y `setTimeout` para simular la latencia de una red real, cumpliendo con la regla de oro de los Mocks.

**Cambios Realizados:**
- Se marcó T01 como completada en `tasks.md`.
- Creación de `types/index.ts`.
- Creación de `services/mockData.ts`.
- Creación de `services/api.ts`.

### T02 - Componentes UI Base

**Prompt:** "si, estoy deacuerdo" (Autorización para iniciar T02).

**Respuesta de la IA:** Creé tres componentes reutilizables dentro de `components/`:
1. `WorkoutCard.tsx`: Tarjeta visual con avatar (inicial del nombre), nombre del usuario, fecha formateada, título del entrenamiento y una fila de métricas (duración, badge de intensidad con color dinámico, cantidad de ejercicios). Es reutilizable para el Feed y el Profile.
2. `LoadingSpinner.tsx`: Usa el `ActivityIndicator` nativo de React Native con un mensaje configurable. Se mostrará durante la latencia artificial de los mocks.
3. `EmptyState.tsx`: Componente adicional (no estaba en la tarea original pero lo exige la spec) para mostrar cuando una lista no tiene datos, con un emoji y mensaje personalizable.

**Correcciones manuales / Decisiones:**
- Se agregó el componente `EmptyState` que no figuraba en la tarea original pero es obligatorio según la spec (manejo de estados vacíos).
- Se usó un avatar con la inicial del nombre en lugar de cargar imágenes externas, para evitar problemas de red en la demo.

**Cambios Realizados:**
- Se marcó T02 como completada en `tasks.md`.
- Creación de `components/WorkoutCard.tsx`.
- Creación de `components/LoadingSpinner.tsx`.
- Creación de `components/EmptyState.tsx`.

### T03 - Pantalla Feed (Navegación y Listado)

**Prompt:** "si empeiza con T03" (Autorización para iniciar T03).

**Respuesta de la IA:** Reconfiguré toda la navegación del proyecto reemplazando la plantilla de Expo por la estructura de Liftoff. Los cambios principales fueron:
1. Se reescribió `app/(tabs)/_layout.tsx` cambiando las pestañas de "Home/Explore" a "Feed/Perfil" con íconos apropiados.
2. Se reescribió `app/(tabs)/index.tsx` como la pantalla del Feed: usa `useEffect` para llamar a `api.getFeedWorkouts()` (con su latencia de 800ms), maneja los estados de carga (`LoadingSpinner`) y vacío (`EmptyState`), y renderiza un `FlatList` de `WorkoutCard`. Al tocar una tarjeta, navega a `/workout/[id]`.
3. Se actualizó `app/_layout.tsx` (root layout) para registrar las rutas `workout/[id]` y `log-workout` que usaremos en tareas futuras.
4. Se creó `app/(tabs)/profile.tsx` como placeholder para la tarea T07.
5. Se eliminaron los archivos del template original que ya no se usan (`explore.tsx` y `modal.tsx`).

**Correcciones manuales / Decisiones:**
- Se eliminaron archivos del template de Expo (`explore.tsx`, `modal.tsx`) que no forman parte de nuestra spec.
- Se decidió registrar las rutas futuras (`workout/[id]`, `log-workout`) en el root layout desde ahora para evitar errores de navegación.

**Cambios Realizados:**
- Se marcó T03 como completada en `tasks.md`.
- Reescritura de `app/(tabs)/_layout.tsx` (tabs: Feed + Perfil).
- Reescritura de `app/(tabs)/index.tsx` (pantalla Feed).
- Reescritura de `app/_layout.tsx` (root layout con rutas nuevas).
- Creación de `app/(tabs)/profile.tsx` (placeholder).
- Eliminación de `app/(tabs)/explore.tsx` y `app/modal.tsx`.

### Primera revisión del usuario (tras T01, T02 y T03)

**Prompt:** "Todo lo implementado esta en regla, no te has salido de lo especificado en spec ni tampoco has dejado nada de lado. Lo que podes hacer ahora es agregar que la primera revision fue exitosa, todo lo implementado hasta ahora funciona correctamente y especificar el cambio de agente momentaneo (mas arriba) que es lo que estaria faltando, agregar las herramientas sdd utilizadas y el cambio de agente de Gemini a Claude (en caso de que no se haya hecho ya). Agrega este prompt a PROCESO, y continua con la implementacion de las otras tareas."

**Resultado de la revisión:** ✅ Exitosa. El usuario confirmó que todo lo implementado hasta T03 (tipos, mocks, componentes UI, pantalla Feed con navegación) está en regla, funciona correctamente y se ajusta a la especificación. No se requirieron correcciones.

### T04 - Pantalla Workout Detail

**Prompt:** Continuación automática tras revisión exitosa.

**Respuesta de la IA:** Creé la ruta dinámica `app/workout/[id].tsx` que:
1. Obtiene el parámetro `id` de la URL usando `useLocalSearchParams` de expo-router.
2. Llama a `api.getWorkoutById(id)` con latencia artificial de 500ms.
3. Maneja tres estados: carga (LoadingSpinner), error (entrenamiento no encontrado) y éxito.
4. Muestra el encabezado con avatar y nombre del usuario, título del entrenamiento, 3 cajas de métricas (duración, intensidad con color dinámico, cantidad de ejercicios) y la lista detallada de ejercicios con series, repeticiones y peso.

**Cambios Realizados:**
- Se marcó T04 como completada en `tasks.md`.
- Creación de `app/workout/[id].tsx`.

### T05 - Pantalla Log Workout (UI Formulario)

**Prompt:** Continuación automática tras T04.

**Respuesta de la IA:** Creé la pantalla `app/log-workout.tsx` con un formulario completo que incluye:
1. Campo de texto para el título de la rutina (con validación: no puede estar vacío).
2. Campo numérico para la duración en minutos (con validación: debe ser un número mayor a 0).
3. Selector visual de intensidad con 3 botones (Low/Medium/High) que cambian de color al seleccionarse.
4. Los errores de validación se muestran en rojo debajo de cada campo al intentar guardar con datos inválidos, y se limpian automáticamente al corregir el dato.
5. Al guardar exitosamente, muestra una alerta de confirmación y vuelve a la pantalla anterior.
6. Se agregó un botón "+" circular en el header del Feed (en `app/(tabs)/_layout.tsx`) para poder navegar a esta pantalla.

**Correcciones manuales / Decisiones:**
- Se decidió usar `KeyboardAvoidingView` para que el teclado no tape los campos del formulario en iOS.
- Se agregó el botón "+" en el header del Feed ya que sin él no había forma de acceder al formulario desde la app.
- Por ahora el botón "Guardar" solo muestra una alerta; la persistencia con AsyncStorage se conectará en T06.

**Cambios Realizados:**
- Se marcó T05 como completada en `tasks.md`.
- Creación de `app/log-workout.tsx`.
- Modificación de `app/(tabs)/_layout.tsx` (botón "+" en el header).

### T06 - Integración de Formulario con AsyncStorage

**Prompt:** "si, puedes continuar" (Autorización para iniciar T06).

**Respuesta de la IA:** 
1. Instalé `@react-native-async-storage/async-storage` a través de Expo.
2. Creé el archivo `services/storage.ts` con funciones `saveWorkout` y `getMyWorkouts` para manejar el guardado local de una lista de entrenamientos.
3. Conecté el formulario en `app/log-workout.tsx`: al darle a "Guardar", se genera un nuevo `Workout` (con id único, datos del formulario y fecha actual) y se guarda en AsyncStorage antes de mostrar la alerta y volver.

**Cambios Realizados:**
- Se marcó T06 como completada en `tasks.md`.
- Instalación de dependencia AsyncStorage.
- Creación de `services/storage.ts`.
- Modificación de `app/log-workout.tsx`.

### T07 - Pantalla Profile

**Prompt:** Continuación automática tras T06.

**Respuesta de la IA:** 
Reescribí `app/(tabs)/profile.tsx` para mostrar la información del usuario actual (nombre y un avatar generado con la inicial) y la lista de entrenamientos que guardó localmente.
Utilicé `useFocusEffect` de `expo-router` para recargar los entrenamientos desde `AsyncStorage` cada vez que el usuario ingresa a esta pestaña (así si acaba de crear uno en el formulario, aparece inmediatamente). 
Se reutilizaron los componentes `LoadingSpinner`, `EmptyState` (cuando no hay entrenamientos creados todavía) y `WorkoutCard`.

**Cambios Realizados:**
- Se marcó T07 como completada en `tasks.md`.
- Reescritura completa de `app/(tabs)/profile.tsx`.

## Segunda revisión del usuario y Cambio de Agente

**Prompt:** "Muy bien gemini, necesito que analices todos los logs que hizo cloud, y sigas las mismas directivas que cloud con este proyecto, ni mas ni menos."

**Resultado de la revisión y Cambio:** Se retoma el agente **Google Gemini 3.1 Pro (High)** para continuar desde aquí y seguir exactamente las mismas directivas que el agente anterior. T06 y T07 fueron implementadas correctamente por Claude.

### T08 - Refinamiento y Pruebas en Dispositivo

**Prompt:** El usuario reporta un error al intentar probar la aplicación en su dispositivo: `Failed to resolve the Android SDK path...` y `Error: "adb" no se reconoce como un comando interno o externo...` tras ejecutar `npm run android`. Pide una explicación del problema y agregarlo al proceso.

**Explicación del Error (Respuesta de la IA):** 
El comando `npm run android` (que ejecuta `expo start --android` por debajo) intenta hacer dos cosas:
1. Iniciar el servidor local (Metro Bundler).
2. Conectarse a un Emulador de Android o a un celular conectado por cable USB usando el Android SDK y la herramienta `adb` (Android Debug Bridge) para instalar la app directamente.

El error ocurre porque **no tienes instalado Android Studio ni el SDK de Android** en tu computadora (por eso dice que no encuentra la ruta `C:\Users\IPF-2026\AppData\Local\Android\Sdk` ni reconoce `adb`). 

**Solución para este proyecto:**
Como la idea es probar el prototipo usando **Expo Go** mediante un código QR (sin necesidad de instalar todo el entorno pesado de Android Studio), el comando correcto que debes ejecutar es:

```bash
npm start
```
*(o `npx expo start`)*

Ese comando solo iniciará el servidor y te mostrará el código QR en la consola. Luego abres la app "Expo Go" en tu celular, escaneas el código QR, y la app se cargará a través de tu red Wi-Fi.

**Cambios Realizados:**
- Se marcó T08 como en curso en `tasks.md`.
- Se documentó el error de entorno y la solución en `PROCESO.md`.

### Documentación del Proyecto y Notas Finales

**Prompt:** "quiero que agregues el tema de las skills para las ia, que no las utilizamos, arma el readme de como inicializar el proyecto correctamente y por ultimo añade los modelos de ia que utilizamos que serian gemini 3.1 Pro y Cloude Opus 4.6, sigue las mismas directivas con las que estabas trabajando."

**Respuesta de la IA:** 
1. **Tema Skills:** Durante el desarrollo de este proyecto dentro del IDE Antigravity, no fue necesario activar ni utilizar `Skills` adicionales (carpetas de instrucciones especializadas), ya que las directivas del Spec-Driven Development, las reglas impuestas en los prompts y el conocimiento nativo de los modelos de IA fueron suficientes para completar las tareas requeridas.
2. **README:** Creé el archivo `README.md` principal del repositorio. En él detallé qué es el proyecto (Liftoff), qué modelos de IA participaron en su desarrollo guiado (Gemini 3.1 Pro y Claude Opus 4.6), y dejé las instrucciones claras y precisas sobre cómo clonar, instalar dependencias e inicializar el proyecto correctamente usando `npm start` para probarlo con Expo Go, evitando así el error de `npm run android`.

**Cambios Realizados:**
- Se documentó el uso (o no uso) de Skills en `PROCESO.md`.
- Creación y redacción completa de `README.md`.
