# Plan — 001 Core Guessing Game

**Feature:** `001-core-guessing-game`
**Objetivo:** implementar la mecánica base del juego siguiendo los límites duros del stack técnico.

---

## 1. Enfoque

La feature se implementa en **4 capas**:

1. **Constantes** (`src/consts/game.consts.js`): rango, dificultades, mensajes.
2. **CLI** (`src/lib/cli.js`): interacción con el usuario (imprimir, leer, validar).
3. **Lógica pura** (`src/lib/gameLogic.js`): secreto, comparación, feedback, resultado.
4. **Orquestador** (`src/app.js`): compone las capas anteriores y gestiona errores.

No se usan `async` ni dependencias externas. La entrada por teclado se lee de forma
**síncrona** (`fs.readSync`) en `cli.js` para mantener `app.js` 100% síncrono.

## 2. Módulos y responsabilidades

### `src/consts/game.consts.js` (datos inmutables)

| Constante              | Valor / forma                                             |
|------------------------|-----------------------------------------------------------|
| `GAME_RANGE`           | `{ min: 1, max: 100 }`                                    |
| `DIFFICULTIES`         | `{ easy:{…10}, medium:{…5}, hard:{…3} }` (congelado)      |
| `DIFFICULTY_OPTIONS`   | Mapa `{1:'easy', 2:'medium', 3:'hard'}`                    |
| `MESSAGES`             | Bienvenida, reglas, feedback mayor/menor, victoria/derrota |

Regla: solo `Object.freeze`, sin lógica y sin I/O.

### `src/lib/cli.js` (I/O + validación)

| Función                  | Responsabilidad                                   |
|--------------------------|---------------------------------------------------|
| `printBold(text)`        | Imprime en negrita ANSI                           |
| `printSuccess(text)`     | Imprime en verde                                  |
| `printError(text)`       | Imprime en rojo                                   |
| `printInfo(text)`        | Imprime en cian                                   |
| `printWelcome()`         | Muestra bienvenida                                |
| `printRules()`           | Muestra reglas                                    |
| `readLineSync(prompt)`   | Lee una línea síncrona de stdin                   |
| `readValidNumber(...)`   | Bucle de lectura + validación numérica `[min,max]` |
| `readDifficultyOption()` | Lee opción de dificultad `1..3` validada          |

Regla: estas funciones **no** usan `process.exit()`. Solo lanzan o retornan valores.

### `src/lib/gameLogic.js` (lógica pura)

| Función                | Responsabilidad                                   |
|------------------------|---------------------------------------------------|
| `generateSecret(range)`| Entero aleatorio `[min, max]`                      |
| `getDifficultyByOption(n)` | Resuelve opción `1..3` → dificultad o `null`    |
| `buildFeedback(guess, secret)` | Devuelve `'higher' | 'lower' | 'correct'`  |
| `hasAttemptsLeft(used, total)` | Comprueba intentos restantes                   |
| `buildRoundResult(...)` | Devuelve estado de ronda `'win'|'lose'|'continue'` |

Regla: **puras**, sin `console.log`, sin `process.exit()`, sin estado global.

### `src/app.js` (orquestador — el PADRE)

- Único punto de entrada y de gestión global de errores (`try/catch` en las fases).
- Síncrono: **sin funciones `async`** y **sin método `run`**.
- Composición del flujo: bienvenida → reglas → dificultad → secreto → bucle →
  feedback → fin de ronda.
- Todo error capturado se muestra con `printError` y un mensaje claro.

## 3. Orden de implementación

| Paso | Tarea                              | Archivo                        |
|------|------------------------------------|--------------------------------|
| 1    | Constantes del juego               | `src/consts/game.consts.js`    |
| 2    | Utilidades de CLI                  | `src/lib/cli.js`               |
| 3    | Lógica pura del juego              | `src/lib/gameLogic.js`         |
| 4    | Orquestador síncrono               | `src/app.js`                   |
| 5    | Verificación manual con `npm start`| —                              |

## 4. Riesgos y mitigaciones

| Riesgo                                    | Mitigación                                    |
|-------------------------------------------|-----------------------------------------------|
| `fs.readSync` bloqueante en stdin          | Lectura por fragmentos hasta `\n` en `cli.js` |
| Input inválido consume intento             | Validación **antes** de consumir intento      |
| `app.js` se contamina con lógica           | Revisión: solo composición + errores          |
| Estado global accidental                   | Todo el estado se crea y se pasa por parámetros|

## 5. Criterios de salida

- [ ] `npm start` completa una ronda entera.
- [ ] `app.js` no contiene `async`, `run` ni lógica de negocio.
- [ ] Las librerías no usan `process.exit()`.
- [ ] Commit atómico `feature-001` y doc en `docs/001-core-guessing-game.md`.