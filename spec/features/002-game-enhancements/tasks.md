# Tasks — 002 Game Enhancements

**Feature:** `002-game-enhancements`
Formato: `[ ]` pendiente · `[x]` completada · `[/]` en curso

---

## Fase A — Temporizador (`src/lib/timer.js`)

- [ ] Implementar `startTimer()` (devuelve `Date.now()`).
- [ ] Implementar `getElapsedMs(start)`.
- [ ] Implementar `formatDuration(ms)` con formato `"Xs"` / `"Xm Ys"`.
- [ ] Verificar pureza y ausencia de `process.exit()`.

## Fase B — Pistas (`src/lib/hints.js`)

- [ ] Definir `HINT_TYPES` (`parity`, `range`, `multiple`, `decade`).
- [ ] Implementar `buildHintByType(secret, type)` para los 4 tipos.
- [ ] Implementar `pickRandomHint(secret, usedTypes)` sin repetir tipos.
- [ ] Verificar que las pistas son correctas para números de borde (1, 100).

## Fase C — Récords (`src/lib/scoreBoard.js`)

- [ ] Implementar `getScoreBoardPath()` → `high-scores.json`.
- [ ] Implementar `loadScoreBoard()` (maneja archivo inexistente o corrupto → `null`).
- [ ] Implementar `saveScoreBoard(scores)`.
- [ ] Implementar `isNewRecord(scores, difficulty, attempts, elapsedMs)` (regla 1-4).
- [ ] Implementar `updateScoreBoard(...)` → nuevo objeto de récords.
- [ ] Implementar `formatScoreBoard(scores)` (texto legible).

## Fase D — Integración en `src/app.js`

- [ ] Aceptar `records` en el prompt de dificultad y mostrar tabla de récords.
- [ ] Arrancar temporizador tras elegir dificultad.
- [ ] Aceptar `pista` en el prompt de intento sin consumir intento.
- [ ] Mostrar aviso "¡Nuevo récord!" y persistir al ganar.
- [ ] Mostrar tiempo transcurrido al ganar.
- [ ] Implementar pregunta de rejugar (s/n) con validación y nueva ronda.
- [ ] Envolver el flujo ampliado en `try/catch` global.
- [ ] Verificar que `app.js` sigue sin `async` y sin método `run`.

## Fase E — Verificación

- [ ] Rejugar tras victoria y tras derrota (s / n / input inválido).
- [ ] Acierto al primer intento muestra tiempo `~0s`.
- [ ] Pedir 4 pistas en una partida y comprobar que no se repiten.
- [ ] Pedir una 5.ª pista → mensaje de "pistas agotadas".
- [ ] Ganar con mejor marca → "¡Nuevo récord!" y JSON actualizado.
- [ ] Ganar con peor marca → no sobrescribe récord.
- [ ] Corromper `high-scores.json` → mensaje claro sin crash.
- [ ] Los récords persisten tras cerrar y reabrir el juego.

## Fase F — Entrega

- [ ] Commit atómico: `feature-002: game enhancements`.
- [ ] Documentar en `docs/002-game-enhancements.md` (qué se hizo y cómo revertir).
- [ ] Actualizar `tasks.md` de la feature marcando completadas.