# Tasks — 001 Core Guessing Game

**Feature:** `001-core-guessing-game`
Formato: `[ ]` pendiente · `[x]` completada · `[/]` en curso

---

## Fase A — Preparación

- [x] Crear `src/consts/game.consts.js` con `GAME_RANGE`, `DIFFICULTIES`,
      `DIFFICULTY_OPTIONS` y `MESSAGES` (inmutables).
- [x] Revisar los límites duros del stack (`process.exit`, globales, `try/catch`).

## Fase B — Capa CLI (`src/lib/cli.js`)

- [x] Implementar helpers de impresión: `printBold`, `printSuccess`, `printError`,
      `printInfo`.
- [x] Implementar `printWelcome()` y `printRules()`.
- [x] Implementar `readLineSync(prompt)` con lectura síncrona de stdin.
- [x] Implementar `readValidNumber(prompt, min, max)` con validación y re-prompt.
- [x] Implementar `readDifficultyOption()` (opciones `1..3`).
- [x] Verificar que ninguna función use `process.exit()`.

## Fase C — Lógica pura (`src/lib/gameLogic.js`)

- [x] Implementar `generateSecret(range)` (aleatorio en `[min, max]`).
- [x] Implementar `getDifficultyByOption(option)` → dificultad o `null`.
- [x] Implementar `buildFeedback(guess, secret)` → `'higher'|'lower'|'correct'`.
- [x] Implementar `hasAttemptsLeft(used, total)`.
- [x] Implementar `buildRoundResult(...)` → `'win'|'lose'|'continue'`.
- [x] Comprobar pureza: sin `console.log`, sin estado global, sin `process.exit()`.

## Fase D — Orquestador (`src/app.js`)

- [x] Crear flujo síncrono: bienvenida → reglas → dificultad → secreto → bucle → fin.
- [x] Gestionar errores globales con `try/catch` y mensajes claros (`printError`).
- [x] Consumir intento solo tras un input **válido**.
- [x] Confirmar ausencia de `async` y de método `run`.
- [x] Confirmar que `app.js` no contiene lógica de negocio.

## Fase E — Verificación

- [x] `npm start` muestra bienvenida y reglas.
- [x] Probar los 3 niveles de dificultad (10/5/3 intentos).
- [x] Probar inputs inválidos: vacío, texto, decimal, `0`, `101`, espacios.
- [x] Probar victoria (acierto) y derrota (agotar intentos, se revela el secreto).
- [x] Probar acierto en los bordes del rango (`1` y `100`).

## Fase F — Entrega

- [x] Commit atómico: `feature-001: core guessing game`.
- [x] Documentar en `docs/001-core-guessing-game.md` (qué se hizo y cómo revertir).
- [x] Actualizar `spec/features/001-core-guessing-game/tasks.md` marcando completadas.