# Liftoff - Social Fitness App (Prototipo)

**Liftoff** es un prototipo funcional de una aplicación móvil de gimnasio construida con **React Native** y **Expo**. Más que un simple tracker, Liftoff busca ser una plataforma social donde los usuarios puedan seguir sus entrenamientos, compartir su progreso y conectar con amigos de mentalidad similar.

Este proyecto fue desarrollado bajo la metodología **Spec-Driven Development (SDD)**: primero se definió la especificación, luego se planificó la arquitectura, se dividió en tareas atómicas y finalmente se escribió el código guiado por Inteligencia Artificial.

---

## 🤖 Modelos de IA Utilizados

El desarrollo completo de esta aplicación fue un trabajo colaborativo en formato de "pair programming" entre el usuario y diferentes modelos de inteligencia artificial dentro del IDE Antigravity:

- **Google Gemini 3.1 Pro (High):** Encargado de la fase de descubrimiento inicial, Setup del entorno SDD (OpenSpec), redacción de la Especificación (`spec.md`), creación del Plan Técnico (`plan.md`), desglose de tareas (`tasks.md`), Setup inicial de Tipos y Mocks (T01), y la documentación final.
- **Claude Opus 4.6 (Thinking):** Encargado de la implementación pura de código. Desarrolló los componentes UI base (T02), la navegación por pestañas y la pantalla de Feed (T03), la pantalla dinámica de Detalle (T04), el formulario de Registro (T05) y la integración de persistencia local con AsyncStorage (T06 y T07).

*Nota sobre Skills:* Durante este desarrollo no se utilizaron "Skills" externas de Antigravity, ya que el flujo SDD con archivos de texto plano (.md) fue suficiente para alinear a los agentes.

---

## 🚀 Cómo Inicializar el Proyecto Correctamente

Para ejecutar este proyecto en tu entorno local y probarlo en un dispositivo físico sin necesidad de instalar entornos pesados como Android Studio (Android SDK) o Xcode, sigue estos pasos al pie de la letra:

### 1. Requisitos previos
- Tener [Node.js](https://nodejs.org/) instalado en tu computadora.
- Descargar la aplicación **Expo Go** en tu celular (disponible en iOS y Android).

### 2. Instalación
Abre una terminal, clona el repositorio y navega hasta la carpeta del proyecto:
```bash
git clone https://github.com/SantiagoAyala2118/Act-Aulica-1-Spec-Driven-Development.git
cd Act-Aulica-1-Spec-Driven-Development
```

Instala las dependencias:
```bash
npm install
```

### 3. Ejecución
Para arrancar el proyecto **NO debes usar** `npm run android` ni `npm run ios`, ya que esos comandos intentarán compilar la aplicación usando los SDKs nativos que probablemente no tengas instalados.

En su lugar, simplemente inicia el servidor de desarrollo de Expo con:
```bash
npm start
```

### 4. Probar en el celular
1. Tras ejecutar `npm start`, aparecerá un **código QR** en tu terminal.
2. Asegúrate de que tu celular y tu computadora estén conectados a la **misma red Wi-Fi**.
3. Abre **Expo Go** en tu celular.
4. Escanea el código QR desde la app.
5. ¡Listo! El bundler de Metro construirá el JavaScript y verás el prototipo de Liftoff corriendo en tu celular.

---

## 📂 Arquitectura Básica
- `/app`: Rutas de la aplicación (navegación con expo-router).
- `/components`: Componentes visuales reutilizables (WorkoutCard, LoadingSpinner, etc).
- `/types`: Interfaces TypeScript para un tipado fuerte.
- `/services`: Lógica de negocio (mockData para datos estáticos, api con latencia simulada, storage para persistencia local en AsyncStorage).
- `/PROCESO.md`: Registro exhaustivo de cada interacción, prompt y decisión técnica tomada junto a la IA.
