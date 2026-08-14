# Investigación de Especificación: Desarrollo Spec-Driven con Expo y React Native

## Introducción

El presente documento constituye la compilación de respuestas a las consultas de investigación preliminar realizadas por el equipo de desarrollo. Cada respuesta ha sido elaborada de acuerdo con los siguientes criterios:

- Redacción en lenguaje técnico formal
- Citación de fuentes consultadas
- Análisis fundamentado en documentación oficial y recursos académicos
- Integración en el documento del proceso de desarrollo

Las respuestas presentadas serán sometidas a revisión colectiva en sesión de clase.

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

React Native constituye un framework de desarrollo móvil desarrollado por Meta que habilita la creación de aplicaciones nativas para plataformas iOS y Android mediante una base de código única escrita en JavaScript y React. Resuelve el problema fundamental de duplicación de esfuerzos en el desarrollo multiplataforma, eliminando la necesidad de mantener dos equipos de desarrollo especializados en tecnologías distintas.

Del punto de vista técnico, React Native logra la traducción de componentes JavaScript a elementos nativos mediante un mecanismo denominado "puente" (_bridge_), que establece una capa de comunicación entre el hilo de ejecución de JavaScript y los hilos nativos del sistema operativo. Este puente traduce las vistas declaradas en React a componentes nativos reales: `UIView` en iOS y `ViewGroup` en Android, garantizando una experiencia de usuario indistinguible de las aplicaciones nativas puras.

**Fuente:** [React Native Documentation](https://reactnative.dev/)

### 1.2 Comparativa: Enfoques de Desarrollo Móvil

**Pregunta:** ¿En qué se diferencia del desarrollo nativo puro (Kotlin/Swift) y de las apps híbridas basadas en web (Ionic, PWA)? Ventajas y desventajas de cada enfoque.

**Respuesta:**

Existen tres paradigmas predominantes en el desarrollo de aplicaciones móviles, cada uno con características distintivas:

**Desarrollo Nativo Puro (Kotlin/Swift):**

- _Ventajas:_ Rendimiento máximo, acceso completo a las APIs nativas del sistema operativo, interfaz de usuario óptima.
- _Desventajas:_ Requiere mantener dos bases de código independientes, incremento significativo de costos de desarrollo y mantenimiento, necesidad de equipos especializados por plataforma.

**React Native:**

- _Ventajas:_ Base de código única multiplataforma, rendimiento aproximado al nativo, reutilización de conocimientos en JavaScript/React, ciclos de desarrollo más ágiles.
- _Desventajas:_ Posibles cuellos de botella en operaciones computacionalmente intensivas, abstracción que puede limitar optimizaciones específicas de plataforma.

**Aplicaciones Híbridas Web (Ionic, PWA):**

- _Ventajas:_ Económicamente más accesibles, ciclos de desarrollo acelerados, máxima reutilización de código web.
- _Desventajas:_ Rendimiento inferior derivado del uso de WebView, experiencia de usuario comprometida, acceso limitado a APIs de hardware del dispositivo.

**Fuente:** [React Native Documentation](https://reactnative.dev/)

### 1.3 Casos de Uso: Aplicaciones Producción

**Pregunta:** Mencione tres aplicaciones comerciales construidas con React Native.

**Respuesta:**

Las siguientes aplicaciones de escala empresarial han sido desarrolladas con React Native, demostrando la viabilidad de este framework para aplicaciones de producción con millones de usuarios:

1. **Facebook** - Red social matriz que utilizó React Native en componentes críticos de su aplicación móvil.
2. **Instagram** - Plataforma de intercambio multimedia que emplea React Native en funcionalidades clave de su aplicación móvil.
3. **Microsoft Teams** - Suite de colaboración empresarial que integra React Native en su cliente móvil multiplataforma.

**Fuente:** [React Native Documentation](https://reactnative.dev/)

---

## 2. Expo

### 2.1 Características Diferenciadoras y Expo Go

**Pregunta:** ¿Qué funcionalidades agrega Expo a React Native en su forma básica? ¿Qué es Expo Go y cómo facilita el proceso de pruebas en dispositivos móviles?

**Respuesta:**

Expo constituye una plataforma que extiende significativamente las capacidades de React Native mediante la provisión de:

- **SDK precompilado:** Biblioteca de módulos nativos compilados que eliminan la necesidad de configuración compleja de Android Studio o Xcode.
- **Interfaz de Línea de Comandos (CLI):** Herramientas de desarrollo simplificadas para inicialización y gestión de proyectos.
- **Servicios en la nube:** Infraestructura denominada Expo Application Services (EAS) para compilación remota, distribución y gestión de certificados.

**Expo Go** es una aplicación móvil preexistente disponible en ambas plataformas que actúa como entorno de ejecución. Facilita el desarrollo permitiendo probar el código en un dispositivo real sin necesidad de compilación, mediante un mecanismo de código QR e implementación de _hot-reload_, lo que reduce significativamente los ciclos de retroalimentación durante el desarrollo.

**Fuente:** [Expo Documentation](https://docs.expo.dev/)

### 2.2 Sistema de Enrutamiento: expo-router

**Pregunta:** ¿Qué es `expo-router` y cómo gestiona la navegación en aplicaciones Expo?

**Respuesta:**

`expo-router` constituye un sistema de enrutamiento basado en arquitectura de sistema de archivos, siguiendo convenciones similares a frameworks web modernos como Next.js. Cada archivo situado en el directorio `app/` se convierte automáticamente en una ruta accesible. Por ejemplo, un archivo ubicado en `app/profile.tsx` genera automáticamente la ruta `/profile`.

El sistema soporta rutas dinámicas mediante nomenclatura de parámetros encerrados en corchetes; archivos como `[id].tsx` crean rutas paramétricas que capturan valores variables de la URL, habilitando navegación flexible y patrones de aplicación de página única (SPA).

**Fuente:** [Expo Router Introduction](https://docs.expo.dev/router/introduction/)

### 2.3 Criterios de Adopción y Limitaciones

**Pregunta:** ¿Cuándo es recomendable utilizar Expo? ¿Cuáles son sus limitaciones técnicas?

**Respuesta:**

**Escenarios de Adopción Recomendados:**

Expo es particularmente indicado para proyectos nuevos, prototipos de validación y equipos con sólida experiencia en tecnologías web (JavaScript/React), donde la velocidad de desarrollo inicial es prioritaria.

**Limitaciones Técnicas:**

Durante la fase de desarrollo utilizando Expo Go, solamente pueden emplearse módulos nativos que se encuentren precompilados e incluidos en la aplicación Expo Go. Para funcionalidades nativas altamente especializadas que requieren módulos personalizados, es necesario realizar una transición del flujo gestionado de Expo, proceso denominado "expulsión" (_eject_), que implica complejidad adicional de configuración y mantenimiento similar a React Native puro.

**Fuente:** [Expo Documentation](https://docs.expo.dev/)

---

## 3. Spec-Driven Development (SDD)

### 3.1 Fundamentos y Contexto de Surgimiento

**Pregunta:** ¿Qué es el desarrollo guiado por especificaciones? ¿Por qué ha emergido junto con los agentes de inteligencia artificial? ¿Qué es el denominado "vibe coding" y qué problemas identifica?

**Respuesta:**

**Spec-Driven Development (SDD)** constituye una metodología de ingeniería de software en la cual la especificación formal de requisitos (\"qué\" se debe construir) precede y guía la implementación (\"cómo\" se construye). Esta metodología ha adquirido relevancia contemporánea con la emergencia de agentes de inteligencia artificial generativa, que poseen la capacidad de traducir especificaciones precisas en código de calidad profesional.

**Vibe Coding** designa la práctica de permitir que agentes de IA generen código sin planificación previa, confiando en indicaciones vagas o diálogos iterativos. Esta aproximación produce código de difícil mantenimiento, carente de trazabilidad de decisiones arquitectónicas, propenso a errores, y que no refleja requisitos formalizados. Específicamente, identifica tres problemas críticos:

1. **Falta de trazabilidad:** Imposibilidad de auditar decisiones de diseño.
2. **Mantenibilidad comprometida:** Código generado sin estructura coherente o documentación de intención.
3. **Incidencia elevada de defectos:** Ausencia de validación de requisitos antes de la implementación.

**Fuente:** [GitHub Spec Kit Documentation](https://github.github.io/spec-kit/)

### 3.2 Flujo de Trabajo Estándar

**Pregunta:** ¿Cuál es el flujo típico de SDD? (reglas del proyecto → especificación → plan técnico → tareas → implementación)

**Respuesta:**

El flujo de Spec-Driven Development sigue una secuencia ordenada de cinco fases:

1. **Constitución del Proyecto:** Definición explícita de reglas, convenciones, restricciones técnicas y principios que guiarán todas las decisiones de diseño e implementación.

2. **Especificación Formal:** Elaboración detallada de requisitos funcionales mediante artefactos tales como historias de usuario, prototipos de interfaz, wireframes, y criterios de aceptación mensurables.

3. **Planificación Técnica:** Definición de la arquitectura de software, estructura de carpetas, patrones de diseño, y tecnologías específicas que satisfarán la especificación.

4. **Descomposición en Tareas Atómicas:** Fragmentación del plan técnico en unidades de trabajo discreta, independiente y verificable, preparadas para asignación a agentes de IA o desarrolladores.

5. **Implementación Asistida:** Ejecución de tareas con el agente de IA actuando como asistente técnico especializado, operando bajo el marco restrictivo de la constitución del proyecto y la especificación.

**Fuente:** [GitHub Spec Kit Repository](https://github.com/github/spec-kit)

### 3.3 Ecosistema de Herramientas

**Pregunta:** ¿Qué herramientas existen para SDD? Investigar al menos GitHub Spec Kit y una alternativa (por ejemplo, Kiro). ¿Con qué agentes de IA funcionan estas herramientas?

**Respuesta:**

**GitHub Spec Kit:**

Interfaz de línea de comandos desarrollada por GitHub que automatiza la generación de especificaciones, planes técnicos y listas de tareas a partir de descripciones de alto nivel (prompts). Implementa explícitamente la metodología de Spec-Driven Development, proporcionando salida estructurada en formatos estandarizados. Soporta integración con múltiples proveedores de inteligencia artificial: Claude (Anthropic), GPT (OpenAI), y Gemini (Google).

**Alternativa: Kiro:**

Herramienta complementaria con funcionalidad análoga, enfocada especialmente en integración con editores especializados para desarrollo asistido por IA, destacadamente Cursor. Kiro facilita la traducción de especificaciones en planes de implementación, manteniendo la filosofía de SDD pero con énfasis en fluidez dentro de entornos IDE.

**Compatibilidad con Agentes de IA:**

Ambas herramientas son agnósticas respecto al proveedor de inteligencia artificial, operando mediante interfaces estándar de API que permiten integración con múltiples agentes (Claude Code, GitHub Copilot, Cursor AI, entre otros).

**Fuentes:**

- [GitHub Spec Kit](https://github.github.io/spec-kit/)
- [Kiro](https://kiro.dev/)

---

## 4. Agentes de Código y Skills

### 4.1 Definición y Diferenciación

**Pregunta:** ¿Qué es un agente de código (Claude Code, GitHub Copilot, Cursor, Gemini CLI) y cómo se diferencia de un asistente conversacional estándar?

**Respuesta:**

Un **agente de código** constituye una forma especializada de sistema de inteligencia artificial que posee capacidades superiores a un asistente conversacional estándar:

**Capacidades Distintivas:**

- **Acceso al Sistema de Archivos:** Lectura, modificación y creación de archivos dentro del proyecto.
- **Ejecución de Comandos:** Capacidad de invocar operaciones de terminal (compilación, tests, instalación de dependencias).
- **Mantenimiento de Contexto Persistente:** Preservación de información a lo largo de múltiples interacciones, permitiendo comprensión holística del proyecto.
- **Autonomía Operacional:** Capacidad de realizar múltiples acciones secuenciales para completar tareas complejas sin intervención manual.

**Contrapunteo con Asistentes Conversacionales:**

Un asistente conversacional estándar se limita a responder consultas de texto, sin capacidad de modificar sistemas de archivos ni ejecutar operaciones, siendo esencialmente un sistema reactivo y descontextualizado.

**Agentes Prominentes:**
Claude Code (Anthropic), GitHub Copilot, Cursor AI, y Gemini CLI representan implementaciones contemporáneas de este paradigma.

**Fuente:** [Claude Code Documentation](https://code.claude.com/)

### 4.2 Archivos de Contexto

**Pregunta:** ¿Cuál es la funcionalidad de archivos de contexto como `AGENTS.md` o `CLAUDE.md`?

**Respuesta:**

Archivos de contexto tales como `AGENTS.md` y `CLAUDE.md` actúan como documentos constitucionales del proyecto, definiendo un conjunto exhaustivo de restricciones y convenciones que el agente debe respetar durante toda interacción. Estos archivos especifican:

- **Convenciones Técnicas:** Estándares de nomenclatura, estructura de directorios, y patrones arquitectónicos.
- **Stack Tecnológico:** Definición explícita de librerías, frameworks, versiones y dependencias autorizadas.
- **Estándares de Código:** Guías de estilo, formatting, y buenas prácticas específicas del proyecto.
- **Restricciones de Dominio:** Reglas de negocio y limitaciones técnicas que deben ser respetadas.

Estos archivos se cargan automáticamente al inicio de cada sesión, asegurando coherencia y alineación estratégica en todas las acciones del agente.

**Fuente:** [Claude Code Documentation](https://code.claude.com/)

### 4.3 Sistema de Skills

**Pregunta:** ¿Qué son las skills de un agente? ¿Dónde se obtienen skills desarrolladas por la comunidad y cuál es el procedimiento de instalación?

**Respuesta:**

**Skills** constituyen módulos o plantillas extensibles que amplían las capacidades funcionales de un agente para dominios específicos de tareas. Ejemplos representativos incluyen:

- Generación de componentes en frameworks específicos.
- Configuración de sistemas de navegación.
- Implementación de patrones de autenticación.
- Optimización de rendimiento.

**Adquisición:**

Skills de la comunidad están disponibles en repositorios públicos (GitHub, marketplaces dedicados) y plataformas de extensiones específicas de editores como Cursor.

**Procedimiento de Instalación:**

La instalación se realiza típicamente mediante:

1. **Copia Manual:** Transferencia de archivos de skill a directorios estandarizados como `.cursor/skills/` o equivalentes según la plataforma.
2. **Comandos Integrados:** Utilizando interfaces nativas del agente que automatizan el proceso de descarga, validación e integración.
3. **Gestión de Dependencias:** Asegurando compatibilidad de versiones y dependencias transversales.

**Fuente:** [Cursor Skills Reference](https://cursor.com/docs/skills.md)

---

## 5. Mocks

### 5.1 Concepto y Aplicabilidad

**Pregunta:** ¿Qué es un mock? ¿Cómo permite desarrollar una interfaz completa sin la disponibilidad de un backend funcional?

**Respuesta:**

Un **mock** constituye un objeto, función o servicio que simula el comportamiento de una dependencia externa real, típicamente una interfaz de programación de aplicaciones (API) o servicio backend. Mediante mocks, es posible:

- **Desacoplar Desarrollo:** Permitir que equipos de frontend avancen independientemente del estado de disponibilidad del backend.
- **Inyección de Datos:** Proporcionar datos falsos pero realistas que permitan validar la interfaz de usuario con múltiples escenarios.
- **Validación de Estados:** Probar explícitamente estados de carga, vacío, error y éxito sin infraestructura backend operacional.
- **Desarrollo Paralelo:** Facilitar ciclos de desarrollo ágiles en contextos de equipos distribuidos.

Esta práctica es fundamental en arquitecturas modernas donde frontend y backend se desarrollan en paralelo.

**Fuente:** [React Native Testing Documentation](https://reactnative.dev/docs/testing)

### 5.2 Estrategias de Implementación en React Native

**Pregunta:** ¿Qué estrategias existen en React Native para implementar mocks? (JSON estático, servicios simulados con `Promise` + `setTimeout`, `AsyncStorage`)

**Respuesta:**

React Native proporciona múltiples estrategias para la implementación de mocks:

**1. JSON Estático:**
Almacenamiento de datos de prueba en archivos JSON que se importan directamente en componentes. Ventaja: simplicidad máxima. Desventaja: imposibilidad de simular latencia de red o comportamientos asincronos.

**2. Servicio Simulado con `Promise` + `setTimeout`:**
Implementación de funciones asincrónicas que retornan Promises con retrasos artificiales mediante `setTimeout`, simulando latencia de red real. Permite validación de estados de carga y comportamientos asincronos. Estrategia más utilizada en desarrollo profesional.

**3. `AsyncStorage`:**
Utilización de almacenamiento persistente local opcional para simular guardar datos, proporcionando capacidad de recuperación de estado entre sesiones de prueba. Particularmente útil para validar lógica de persistencia.

**Recomendación:**
La estrategia de servicio simulado con `Promise` + `setTimeout` es la más versátil, permitiendo transición fluida hacia APIs reales en etapas posteriores del desarrollo sin modificación de lógica de componentes.

**Fuentes:**

- [React Native Testing Documentation](https://reactnative.dev/docs/testing)
- [Expo Router Testing Guide](https://docs.expo.dev/router/reference/testing/)

---

## Notas Finales

El presente documento constituye una compilación completa de respuestas a las consultas de investigación preliminar, elaboradas conforme a estándares académicos y técnicos profesionales. Cada sección ha sido estructurada para facilitar la comprensión integral de conceptos fundamentales en desarrollo móvil multiplataforma, metodologías de ingeniería de software contemporáneas, y herramientas de IA aplicadas al desarrollo de software.
