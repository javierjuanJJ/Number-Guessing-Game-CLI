# Docs — 001 Core Guessing Game

> Documentación de implementación de la feature `001-core-guessing-game`.
> Objetivo: poder entender **qué se hizo**, **cómo** y **cómo volver atrás**.

---

## 1. Resumen de la feature

La mecánica base del juego:

1. **Bienvenida y reglas** al iniciar.
2. **Número secreto** aleatorio entre 1 y 100.
3. **Selección de dificultad**: Fácil (10), Medio (5), Difícil (3).
4. **Bucle de adivinanza** con feedback **MAYOR/MENOR**.
5. **Fin de ronda**: victoria al acertar, derrota al agotar intentos (se revela el secreto).

## 2. Archivos creados o modificados

| Archivo                          | Rol                                                  |
|----------------------------------|------------------------------------------------------|
| `src/consts/game.consts.js`      | Rango, dificultades, mensajes (inmutables)           |
| `src/lib/cli.js`                 | Impresión ANSI + lectura/validación de input síncrono|
| `src/lib/gameLogic.js`           | Lógica pura: secreto, feedback, resultado            |
| `src/app.js`                     | Orquestador síncrono + manejo global de errores      |
| `package.json`                   | Script `npm start` (`node src/app.js`)               |

## 3. Decisiones de diseño

- **`app.js` síncrono**: prohibido `async` y método `run`. Para lograrlo, `cli.js`
  lee stdin de forma **síncrona** con `fs.readSync` (bucle hasta `\n`). Esto mantiene
  el flujo secuencial y el `try/catch` global simple.
- **Validación antes de consumir intento**: el intento solo se consume cuando la
  entrada es un entero válido en `[1,100]`. Inputs inválidos re-promptean sin penalizar.
- **Lógica pura**: `gameLogic.js` no hace I/O ni imprime; devuelve valores
  (`'higher' | 'lower' | 'correct'`) y `app.js` decide cómo mostrarlos.
- **Sin estado global**: el estado de la ronda se crea por partida y se pasa
  por parámetros entre funciones.

## 4. Flujo controlado por `app.js`

```
try {
  printWelcome(); printRules();
  const difficulty = readDifficultyOption();
  const secret = generateSecret(GAME_RANGE);
  while (hasAttemptsLeft(used, total)) {
    const guess = readValidNumber(prompt, 1, 100);
    const feedback = buildFeedback(guess, secret);
    if (feedback === 'correct') → victoria
    else → feedback MAYOR/MENOR y used++
  }
  → derrota: revelar secreto
} catch (err) { printError(mensaje claro) }
```

## 5. Límites duros respetados

- [x] Sin `process.exit()` en `src/lib/`.
- [x] Sin variables globales mutables (solo constantes en `consts/`).
- [x] Sin `try/catch` en helpers salvo re-lanzar error descriptivo.
- [x] `app.js` sin `async` y sin método `run`.
- [x] `app.js` sin lógica de negocio (solo composición y errores).

## 6. Cómo volver atrás (revertir la feature)

El trabajo de esta feature vive en **un solo commit**. Hay 3 formas de revertir:

### Opción A — Revertir el commit (conserva el historial)

```bash
# 1. Localiza el commit de la feature
git log --oneline --all | grep -i "feature-001"

# 2. Revert con un commit nuevo (seguro y recomendado)
git revert <hash-de-feature-001>

# 3. (Opcional) restaurar los archivos a su estado previo en el working tree
git checkout <hash-del-commit-anterior> -- src/ package.json
```

### Opción B — Volver el working tree al commit anterior (sin tocar historial)

```bash
# Conocer el hash anterior al commit de la feature
git log --oneline | head -5

# Devolver todos los archivos del proyecto a ese estado
git checkout <hash-anterior-a-feature-001> -- .
```

> ⚠️ Esto deja los cambios **sin confirmar**. Si quieres conservarlos, haz
> `git add . && git commit -m "revert: feature-001"`.

### Opción C — Borrar la feature del historial (reescribe historia)

```bash
# Úsalo solo si el commit NO ha sido compartido/pusheado
git reset --hard <hash-anterior-a-feature-001>
```

> ⚠️ **Peligroso**: elimina el commit y los cambios. No usar si ya hiciste push.

### ¿Y la documentación/spec?

- Si solo quieres quitar el código pero mantener la doc: borra `src/` y `package.json`
  del working tree, o edita `spec/features/001-core-guessing-game/tasks.md`.
- La spec (`spec.md`) siempre es la fuente de verdad: si la feature cambia, primero se
  actualiza la spec y después el código.

## 7. Comprobación rápida

```bash
npm start          # jugar una ronda
npm test           # tests (si existen)
```

Escenarios a validar:

| Escenario              | Resultado esperado                              |
|------------------------|-------------------------------------------------|
| Opción de dificultad `0`/`4`/`abc` | Error claro y re-prompt                |
| Intento `0` o `101`    | Error claro, no consume intento                  |
| Intento `42` y secreto `50` | "El número es MAYOR."                    |
| Agotar intentos        | Derrota y se revela el secreto                   |
| Acierto en `1` o `100` | Victoria                                        |