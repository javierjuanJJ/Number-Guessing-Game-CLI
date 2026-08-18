# Stack Técnico — Number Guessing Game CLI

## Tecnologías

| Capa            | Tecnología                         | Detalle                                          |
|-----------------|------------------------------------|--------------------------------------------------|
| Runtime         | Node.js (LTS, v18+)                | Ejecución del CLI                                |
| Módulos         | ES Modules (ESM)                   | `import` / `export` nativos                      |
| Lenguaje        | JavaScript (JS) nativo             | Sin TypeScript, sin transpiladores               |
| Dependencias    | Ninguna en runtime                 | Solo devDependencies opcionales de test          |
| CLI             | `process.stdin` / `process.stdout` | Entrada y salida estándar de Node                |
| Tests (opcional)| `node:test` + `node:assert`        | Framework nativo, sin dependencias               |

## Archivos / Módulos clave

### `src/app.js` — El PADRE (orquestador único)

- Punto de entrada: `npm start` → `node src/app.js`.
- **Único** lugar donde se orquesta el flujo general del juego (bienvenida → dificultad →
  ronda → resultado → rejugar).
- **Único** lugar donde se gestionan las excepciones globales con bloques `try/catch`.
- Prohibido: funciones `async`, método `run`, lógica de negocio en este archivo.
- Su rol es **componer** llamadas a `src/lib/` y `src/consts/`.

### `src/lib/` — Librerías atómicas (funciones puras)

| Archivo         | Responsabilidad                                          |
|-----------------|----------------------------------------------------------|
| `cli.js`        | Interacción con el usuario: imprimir, leer y validar input |
| `gameLogic.js`  | Núcleo del juego: número secreto, dificultad, feedback, resultados |
| `timer.js`      | Medición y formateo del tiempo de partida                |
| `hints.js`      | Generación de pistas (paridad, múltiplos, rangos)        |
| `scoreBoard.js` | Carga, actualización y lectura de récords por dificultad |

Reglas para `src/lib/`:
- Funciones **atómicas**: una responsabilidad por función.
- Funciones **puras** siempre que sea posible (sin efectos colaterales).
- **Prohibido** llamar a `process.exit()` dentro de estas librerías.
- **Prohibido** `try/catch` salvo para re-lanzar un error descriptivo.
- **Prohibido** modificar el estado global; solo retornan valores.

### `src/consts/` — Constantes y configuración

| Archivo           | Contenido                                            |
|-------------------|------------------------------------------------------|
| `game.consts.js`  | Rango del número, dificultades, intentos, mensajes fijos, rutas |

- Solo datos **inmutables** (`Object.freeze`).
- Sin lógica, sin I/O.

## Comandos

| Comando        | Acción                                  |
|----------------|------------------------------------------|
| `npm start`    | Arranca el juego (`node src/app.js`)     |
| `npm test`     | Ejecuta los tests con `node --test`      |

## Modelo de Datos

### Dificultad

```js
// src/consts/game.consts.js
{
  id: 'easy' | 'medium' | 'hard',
  name: 'Fácil' | 'Medio' | 'Difícil',
  attempts: 10 | 5 | 3,        // intentos permitidos
  option: 1 | 2 | 3            // opción del menú
}
```

### Partida actual (sesión de una ronda)

```js
{
  difficulty: { id, name, attempts },   // dificultad elegida
  secret: 42,                           // número secreto 1..100
  attemptsUsed: 0,                      // intentos consumidos
  hintsUsed: [],                        // tipos de pista ya revelados
  startTimestamp: 1730000000000         // marca de inicio (ms)
}
```

### Récords por dificultad (high scores)

```js
// Archivo JSON persistente (high-scores.json)
{
  easy:   { attempts: 4, elapsedMs: 15200, timestamp: 1730000000000 },
  medium: { attempts: 2, elapsedMs: 8900,  timestamp: 1730000000000 },
  hard:   { attempts: 1, elapsedMs: 3100,  timestamp: 1730000000000 }
}
```

- Mejor récord = **menor número de intentos**; a igualdad de intentos, menor tiempo.
- Si no existe récord para una dificultad, el primer registro se convierte en récord.

## Convenciones

- **CLI en negrita (`bold`)**: títulos y mensajes destacados usan `\x1b[1m...\x1b[0m`.
- **Colores**: verde para éxito, rojo para error, cian para información.
- **Funciones puras en `lib/`**: sin `console.log` dentro de la lógica; el I/O vive en `cli.js`.
- **Errores exclusivos en `app.js`**: solo `app.js` captura y muestra errores al usuario.
- **Nombrado**: `camelCase` para funciones/variables, `SCREAMING_SNAKE_CASE` para constantes.
- **Export**: `export function` / `export const` (ESM) — sin `module.exports`.
- **Compromiso de trazabilidad**: cada feature → un commit → documentación en `docs/`.

## Límites duros (reglas que NO se pueden romper)

1. **Prohibido `process.exit()`** dentro de las librerías de `src/lib/`.
2. **Prohibidas variables globales mutables** fuera de los módulos autorizados
   (únicamente constantes inmutables en `src/consts/`).
3. **Prohibido `try/catch` dentro de funciones auxiliares** de `src/lib/`, salvo que sea
   para capturar y **re-lanzar un error descriptivo** (nunca para tragarse el error).
4. **Prohibido `async` y método `run` en `app.js`**: el juego se orquesta de forma
   síncrona; la entrada por teclado se lee de forma síncrona en `cli.js`.
5. **Prohibido que `app.js` contenga lógica de negocio**: solo composición y errores.