# Docs — 002 Game Enhancements

> Documentación de implementación de la feature `002-game-enhancements`.
> Objetivo: poder entender **qué se hizo**, **cómo** y **cómo volver atrás**.

---

## 1. Resumen de la feature

Cuatro mejoras sobre la base de `001`:

1. **Rejugar:** al terminar la ronda se pregunta `¿Quieres jugar otra vez? (s/n)`.
2. **Temporizador:** mide el tiempo hasta acertar y lo muestra formateado.
3. **Pistas (Hints):** entrada mágica `pista` en el prompt de intento; no consume intento.
4. **Récords:** mejor marca por dificultad persistida en `high-scores.json`.

## 2. Archivos creados o modificados

| Archivo                      | Rol                                                     |
|------------------------------|---------------------------------------------------------|
| `src/lib/timer.js`           | `startTimer`, `getElapsedMs`, `formatDuration`          |
| `src/lib/hints.js`           | `HINT_TYPES`, `buildHintByType`, `pickRandomHint`        |
| `src/lib/scoreBoard.js`      | Carga/guarda/compare/actualiza récords en JSON          |
| `src/app.js`                 | Ampliación: rejugar, pistas, tiempo, récords            |
| `high-scores.json`           | Archivo generado en runtime con los récords             |

## 3. Decisiones de diseño

### Temporizador
- `startTimer()` devuelve `Date.now()`. El tiempo se mide solo hasta la **victoria**
  (una derrota no tiene tiempo relevante).
- `formatDuration(ms)` produce `"0.5s"`, `"12.4s"`, `"1m 05s"` según la magnitud.

### Pistas
- Tipos (uno de cada por partida): `parity`, `range`, `multiple`, `decade`.
- `pickRandomHint(secret, usedTypes)` recibe el secreto y los tipos ya usados → elige
  uno al azar entre los no usados → devuelve `{ type, message }` o `null` si se agotaron.
- La entrada `pista` se detecta **antes** de validar como número; por eso no consume intento.

### Récords
- Estructura por dificultad: `{ attempts, elapsedMs, timestamp }`.
- **Regla de nuevo récord:**
  1. No existe récord → récord.
  2. `attempts < best.attempts` → récord.
  3. `attempts === best.attempts && elapsedMs < best.elapsedMs` → récord.
  4. Otro caso → no es récord.
- `loadScoreBoard()` devuelve `null` si el JSON falta o está corrupto → `app.js`
  informa con un mensaje claro en lugar de crashear.

## 4. Flujo ampliado controlado por `app.js`

```
try {
  printWelcome(); printRules();
  loop {
    const difficulty = readDifficultyOption();   // también acepta "records"
    const start = startTimer();
    const secret = generateSecret(GAME_RANGE);
    loop {
      entrada = leer intento;                    // también acepta "pista"
      si "pista" → mostrar hint (sin consumir) y continuar
      si válido → comparar; si acierto → break victoria
    }
    const elapsedMs = getElapsedMs(start);
    si victoria:
      formatDuration(elapsedMs) → mostrar tiempo
      si isNewRecord → "¡Nuevo récord!" y saveScoreBoard(...)
    si derrota → revelar secreto
    si !rejugar() → break
  }
} catch (err) { printError(mensaje claro) }
```

## 5. Límites duros respetados

- [x] Sin `process.exit()` en `src/lib/` (incluidos `timer.js`, `hints.js`, `scoreBoard.js`).
- [x] Sin variables globales mutables.
- [x] Sin `try/catch` en helpers salvo re-lanzar error descriptivo
      (en `scoreBoard.js` solo se captura el I/O de archivo para devolver `null`).
- [x] `app.js` sigue sin `async` y sin método `run`.
- [x] `app.js` sin lógica de negocio (la comparación de récords vive en `scoreBoard.js`).

## 6. Cómo volver atrás (revertir la feature)

El trabajo de esta feature vive en **un solo commit** (`feature-002`).

### Opción A — Revert con commit nuevo (recomendado)

```bash
# 1. Localizar el commit
git log --oneline --all | grep -i "feature-002"

# 2. Revertir con un commit nuevo
git revert <hash-de-feature-002>
```

Esto deshace los cambios de `002` pero **deja intacta la feature `001`**.

### Opción B — Volver al estado anterior (sin tocar historial)

```bash
git checkout <hash-del-commit-de-feature-001> -- src/
# y, si quieres, borra el archivo de récords generado
rm high-scores.json
```

### Opción C — Borrar del historial (solo si no ha sido pusheado)

```bash
git reset --hard <hash-del-commit-de-feature-001>
```

> ⚠️ `git reset --hard` elimina commits y cambios. Evitarlo si el repo ya se compartió.

### ¿Y la spec/doc?

- Actualiza `spec/features/002-game-enhancements/tasks.md` y este doc según el estado real.
- El orden de revert **importa**: revertir `002` antes que `001` es lo correcto,
  porque `002` depende de `001`. Si revertieras `001` primero, `002` quedaría roto.

## 7. Comprobación rápida

```bash
npm start
```

Escenarios a validar:

| Escenario                            | Resultado esperado                               |
|--------------------------------------|--------------------------------------------------|
| Ganar con 3 intentos, luego con 2    | Segunda vez → "¡Nuevo récord!"                   |
| Ganar con 3 intentos, luego con 4    | No sobrescribe el récord de 3                    |
| Escribir `pista` 5 veces             | 4 pistas únicas + aviso "pistas agotadas"         |
| Escribir `records` en dificultad     | Muestra la tabla de récords                       |
| Responder rejugar con `s` / `n`      | Nueva ronda / salida limpia                       |
| Corromper `high-scores.json`         | Mensaje claro, no crash                           |
| Cerrar y reabrir el juego            | Los récords siguen guardados                      |