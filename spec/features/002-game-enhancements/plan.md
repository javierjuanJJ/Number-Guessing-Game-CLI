# Plan — 002 Game Enhancements

**Feature:** `002-game-enhancements`
**Objetivo:** añadir rejugar, temporizador, pistas y récords sobre la base de `001`.

---

## 1. Enfoque

La feature se implementa añadiendo **3 librerías puras nuevas** y **ampliando** la
composición en `src/app.js`. No se modifica la mecánica base de `gameLogic.js`
excepto pequeñas adiciones necesarias (p. ej., helpers para hints).

| Necesidad       | Módulo responsable   | Qué añade                                   |
|-----------------|----------------------|---------------------------------------------|
| Tiempo          | `src/lib/timer.js`   | Cronómetro y formato                        |
| Pistas          | `src/lib/hints.js`   | Generación de hints por tipo                |
| Récords         | `src/lib/scoreBoard.js` | Carga/guarda/actualización de JSON       |
| Orquestación    | `src/app.js`         | Rejugar, menú de récords, uso de pistas     |

## 2. Módulos nuevos

### `src/lib/timer.js` (puro)

| Función                    | Responsabilidad                              |
|----------------------------|----------------------------------------------|
| `startTimer()`             | Devuelve marca de inicio (`Date.now()`)      |
| `getElapsedMs(start)`      | Devuelve ms transcurridos                    |
| `formatDuration(ms)`       | `"12.4s"`, `"1m 05s"`, `"0.5s"`              |

### `src/lib/hints.js` (puro)

| Función                     | Responsabilidad                                    |
|-----------------------------|----------------------------------------------------|
| `HINT_TYPES` (const)        | `['parity','range','multiple','decade']`           |
| `buildHintByType(secret,type)` | Mensaje de la pista según su tipo               |
| `pickRandomHint(secret, usedTypes)` | Devuelve `{type,message}` sin repetir o `null` |

Regla: recibe el secreto y los tipos ya usados como parámetros (sin estado global).

### `src/lib/scoreBoard.js` (I/O aislado + lógica pura)

| Función                        | Responsabilidad                                     |
|--------------------------------|-----------------------------------------------------|
| `getScoreBoardPath()`          | Ruta del archivo `high-scores.json`                 |
| `loadScoreBoard()`             | Lee y parsea el JSON (devuelve objeto o `null`)     |
| `saveScoreBoard(scores)`       | Escribe el JSON                                     |
| `isNewRecord(scores, diff, attempts)` | ¿Menor intentos (o igual y menor tiempo)?     |
| `updateScoreBoard(scores, diff, attempts, elapsedMs)` | Devuelve nuevo objeto de récords |
| `formatScoreBoard(scores)`     | Texto legible para mostrar                          |

Nota: la **lógica de comparación** es pura; solo la lectura/escritura de archivo toca el disco.

## 3. Cambios en `src/app.js`

| Zona                 | Cambio                                                |
|----------------------|-------------------------------------------------------|
| Prompt dificultad    | Acepta entrada mágica `records` → mostrar récords y re-prompt |
| Tras elegir dificultad | `startTimer()` y guardar `startTimestamp`            |
| Prompt de intento    | Acepta entrada mágica `pista` → `pickRandomHint`, sin consumir intento |
| Victoria             | Detener tiempo, `formatDuration`, comprobar `isNewRecord` y guardar |
| Fin de ronda         | Mostrar récords si hay nuevo; preguntar rejugar       |
| Bucle exterior       | Envolver todo en `try/catch` y soportar rejugar        |

Restricción clave: **sigue sin `async` y sin método `run`**. La entrada síncrona de
`cli.js` permite mantener el flujo secuencial.

## 4. Modelo de récords (archivo `high-scores.json`)

```json
{
  "easy":   { "attempts": 3, "elapsedMs": 8500,  "timestamp": 1730000000000 },
  "medium": null,
  "hard":   null
}
```

Comparación de nuevo récord:
1. No existe récord → es récord.
2. `attempts < best.attempts` → es récord.
3. `attempts === best.attempts && elapsedMs < best.elapsedMs` → es récord.
4. En cualquier otro caso → no es récord.

## 5. Orden de implementación

| Paso | Tarea                                    | Archivo                        |
|------|------------------------------------------|--------------------------------|
| 1    | Módulo de temporizador                   | `src/lib/timer.js`             |
| 2    | Módulo de pistas                        | `src/lib/hints.js`             |
| 3    | Módulo de récords                       | `src/lib/scoreBoard.js`        |
| 4    | Ampliar `app.js` (rejugar + integración) | `src/app.js`                   |
| 5    | Verificación manual completa            | —                              |

## 6. Riesgos y mitigaciones

| Riesgo                                    | Mitigación                                         |
|-------------------------------------------|----------------------------------------------------|
| JSON corrupto rompe el juego               | `loadScoreBoard` devuelve `null`; `app.js` informa |
| Pistas repetidas                          | Se pasa `hintsUsed[]` y se excluyen tipos usados   |
| Récord incorrecto (sobrescribe el bueno)   | `isNewRecord` evalúa antes de escribir             |
| `app.js` se hace largo                     | El flujo se compone en pasos pequeños y nombrados  |
| Entrada mágica rompe la validación numérica| `cli.js` detecta `pista`/`records` antes de validar número |

## 7. Criterios de salida

- [ ] Rejugar, temporizador, pistas y récords funcionan de extremo a extremo.
- [ ] `npm test` en verde (si hay tests).
- [ ] Commit atómico `feature-002` y doc en `docs/002-game-enhancements.md`.
- [ ] Todos los criterios de aceptación de `spec.md` cumplidos.