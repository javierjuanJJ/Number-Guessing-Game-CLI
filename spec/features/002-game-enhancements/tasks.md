# Tasks — 002 Game Enhancements

**Feature:** `002-game-enhancements`
Formato: `[ ]` pendiente · `[x]` completada · `[/]` en curso

---

## Fase A — Temporizador (`src/lib/timer.js`)

- [x] Implementar `startTimer()` (devuelve `Date.now()`).
- [x] Implementar `getElapsedMs(start)`.
- [x] Implementar `formatDuration(ms)` con formato `"Xs"` / `"Xm Ys"`.
- [x] Verificar pureza y ausencia de `process.exit()`.

## Fase B — Pistas (`src/lib/hints.js`)

- [x] Definir `HINT_TYPES` (`parity`, `range`, `multiple`, `decade`).
- [x] Implementar `buildHintByType(secret, type)` para los 4 tipos.
- [x] Implementar `pickRandomHint(secret, usedTypes)` sin repetir tipos.
- [x] Verificar que las pistas son correctas para números de borde (1, 100).

## Fase C — Récords (`src/lib/scoreBoard.js`)

- [x] Implementar `getScoreBoardPath()` → `high-scores.json`.
- [x] Implementar `loadScoreBoard()` (maneja archivo inexistente o corrupto → `null`).
- [x] Implementar `saveScoreBoard(scores)`.
- [x] Implementar `isNewRecord(scores, difficulty, attempts, elapsedMs)` (regla 1-4).
- [x] Implementar `updateScoreBoard(...)` → nuevo objeto de récords.
- [x] Implementar `formatScoreBoard(scores)` (texto legible).

## Fase D — Integración en `src/app.js`

- [x] Aceptar `records` en el prompt de dificultad y mostrar tabla de récords.
- [x] Arrancar temporizador tras elegir dificultad.
- [x] Aceptar `pista` en el prompt de intento sin consumir intento.
- [x] Mostrar aviso "¡Nuevo récord!" y persistir al ganar.
- [x] Mostrar tiempo transcurrido al ganar.
- [x] Implementar pregunta de rejugar (s/n) con validación y nueva ronda.
- [x] Envolver el flujo ampliado en `try/catch` global.
- [x] Verificar que `app.js` sigue sin `async` y sin método `run`.

## Fase E — Verificación

- [x] Rejugar tras victoria y tras derrota (s / n / input inválido).
- [x] Acierto al primer intento muestra tiempo `~0s`.
- [x] Pedir 4 pistas en una partida y comprobar que no se repiten.
- [x] Pedir una 5.ª pista → mensaje de "pistas agotadas".
- [x] Ganar con mejor marca → "¡Nuevo récord!" y JSON actualizado.
- [x] Ganar con peor marca → no sobrescribe récord.
- [x] Corromper `high-scores.json` → mensaje claro sin crash.
- [x] Los récords persisten tras cerrar y reabrir el juego.

## Fase F — Entrega

- [x] Commit atómico: `feature-002: game enhancements`.
- [x] Documentar en `docs/002-game-enhancements.md` (qué se hizo y cómo revertir).
- [x] Actualizar `tasks.md` de la feature marcando completadas.