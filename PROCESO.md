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
