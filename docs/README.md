# Docs — Índice de documentación

Documentación de implementación y revert de cada feature del proyecto.

| Feature                       | Documento                                  |
|-------------------------------|--------------------------------------------|
| 001 Core Guessing Game        | [docs/001-core-guessing-game.md](./001-core-guessing-game.md) |
| 002 Game Enhancements         | [docs/002-game-enhancements.md](./002-game-enhancements.md)  |

## Cómo usar esta documentación

Cada documento explica:

1. **Resumen** de la feature.
2. **Archivos** creados o modificados.
3. **Decisiones de diseño** (por qué se hizo así).
4. **Flujo** controlado por `src/app.js`.
5. **Límites duros** respetados.
6. **Cómo volver atrás** (revertir el commit de la feature).
7. **Comprobación rápida** con escenarios de validación.

## Regla de oro

La **spec** (`spec/features/`) es la fuente de verdad. Si un comportamiento cambia,
primero se actualiza la spec, después el código, y por último esta documentación.