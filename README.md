# Number Guessing Game CLI

Juego de adivinanza de números por línea de comandos (CLI) en **Node.js** puro
(sin dependencias externas), desarrollado bajo la metodología **Spec Driven
Development (SDD)**: la especificación vive en `spec/` y cada feature se
implementa, testea y documenta de forma atómica.

## Requisitos

- Node.js v18+ (recomendado LTS).

## Instalación

No requiere instalar dependencias de runtime. Solo clona el repositorio.

## Uso

```bash
npm start
```

Flujo del juego:

1. Bienvenida y reglas.
2. Eliges dificultad:
   - `1` = Fácil (10 intentos)
   - `2` = Medio (5 intentos)
   - `3` = Difícil (3 intentos)
   - `records` = ver los récords actuales y volver a elegir.
3. Intentas adivinar el número secreto (1..100).
   - Escribe `pista` (o `hint`) para pedir una pista opcional (no consume intento).
4. Al acertar se muestra el tiempo empleado y si batiste un récord.
5. Al terminar puedes jugar otra ronda (`s`) o salir (`n`).

Los récords por dificultad se guardan en `high-scores.json` (en la raíz) y
persisten entre ejecuciones.

## Comandos

| Comando     | Acción                                      |
|-------------|---------------------------------------------|
| `npm start` | Arranca el juego (`node src/app.js`)        |
| `npm test`  | Ejecuta los tests (`node --test`)           |

## Estructura

```
spec/constitution/      Misión, stack técnico y roadmap
spec/features/          Specs, planes y checklist por feature
src/app.js              Orquestador único + gestión global de errores
src/consts/             Constantes inmutables
src/lib/                Librerías atómicas/puras (cli, gameLogic, timer, hints, scoreBoard)
test/                   Tests con node:test
docs/                   Documentación de implementación y revert por feature
```

## Documentación

Consulta [`docs/README.md`](docs/README.md) para el índice de documentación por
feature, incluyendo decisiones de diseño y cómo revertir cada feature.