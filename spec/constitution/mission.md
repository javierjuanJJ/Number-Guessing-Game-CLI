# Misión — Number Guessing Game CLI

## Propósito

Construir un juego de adivinanza de números por línea de comandos (CLI) en **Node.js**,
desarrollado bajo la metodología **Spec Driven Development (SDD)**: primero la especificación,
después el plan y, por último, el código.

El juego no es solo un producto de entretenimiento: es un **ejercicio de arquitectura**.
El objetivo técnico es demostrar una base de código **modular, atómica, orquestada y
fácilmente trazable** desde la especificación hasta el código final.

## Principios rectores

1. **Spec first**: ninguna línea de código se escribe sin que exista su especificación
   (`spec.md`), su plan (`plan.md`) y su checklist de tareas (`tasks.md`).
2. **Separación de responsabilidades**:
   - `src/consts/` → constantes y config (datos inmutables).
   - `src/lib/` → funciones atómicas y puras (lógica de negocio).
   - `src/app.js` → **orquestador único** (flujo general + gestión global de errores).
3. **Funciones atómicas**: cada responsabilidad vive aislada en su propia función.
4. **Errores claros**: el usuario final debe ver mensajes legibles e informativos.
5. **JS nativo (ES Modules)**: sin frameworks ni dependencias externas.
6. **Trazabilidad**: cada feature se desarrolla en commits separados y se documenta
   en `docs/` para poder reproducir o revertir el trabajo en el futuro.

## Alcance (qué SÍ hacemos)

- Juego completo jugable por CLI: bienvenida, reglas, dificultad, bucle de adivinanza,
  victoria/derrota y rejugabilidad.
- Features avanzadas: temporizador, sistema de pistas y récords por dificultad.
- Especificación completa en `spec/`.
- Documentación de implementación y revert por feature en `docs/`.

## Fuera de alcance (qué NO hacemos)

- Interfaz gráfica (web/desktop/mobile).
- Multijugador o modo online.
- Persistencia con base de datos externa (los récords se guardan en un archivo JSON).
- Dependencias de terceros (sin `npm install` de librerías runtime).

## Criterios de éxito

- [ ] `npm start` arranca el juego sin errores.
- [ ] El código respeta la estructura exacta de carpetas del roadmap.
- [ ] `app.js` es el único orquestador y el único gestor de errores global.
- [ ] `src/lib/` contiene únicamente funciones puras/atómicas.
- [ ] Cada feature tiene su commit propio y su documentación en `docs/`.
- [ ] Cualquier error del sistema se muestra con un mensaje claro al jugador.