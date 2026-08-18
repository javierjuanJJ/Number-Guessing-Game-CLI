# Roadmap — Number Guessing Game CLI

## Visión general

El proyecto se construye por fases. Cada fase corresponde a **una feature** de
`spec/features/` y termina con un **commit propio** + documentación en `docs/`.

Orden de trabajo:

1. **Fase 0 — Constitución** → `spec/constitution/` (misión, stack, roadmap).
2. **Fase 1 — 001-core-guessing-game** → mecánica base del juego.
3. **Fase 2 — 002-game-enhancements** → rejugar, temporizador, pistas, récords.

---

## Fase 0 — Constitución (base)

**Objetivo:** definir el "por qué", "con qué" y "hacia dónde" del proyecto.

| Entregable                     | Archivo                              |
|--------------------------------|--------------------------------------|
| Propósito y alcance            | `spec/constitution/mission.md`       |
| Stack técnico y límites duros  | `spec/constitution/tech-stack.md`    |
| Plan de fases (este archivo)   | `spec/constitution/roadmap.md`       |

**Criterio de salida:** los tres documentos existen y son coherentes entre sí.

---

## Fase 1 — Feature `001-core-guessing-game`

**Objetivo:** el juego jugable en su forma mínima.

| Historia          | Descripción                                                   |
|-------------------|---------------------------------------------------------------|
| Inicio            | Mensaje de bienvenida + reglas del juego                      |
| Secreto           | Número entero aleatorio entre 1 y 100                         |
| Dificultad        | Fácil (10), Medio (5), Difícil (3 intentos)                   |
| Bucle de intentos | Feedback "mayor" / "menor" por cada fallo                     |
| Fin de ronda      | Victoria al acertar, derrota al agotar intentos               |

**Entregables:** `spec/features/001-core-guessing-game/{spec,plan,tasks}.md`,
implementación en `src/`, commit **feature-001**, doc en `docs/001-core-guessing-game.md`.

**Criterio de salida:** `npm start` permite jugar una ronda completa de principio a fin
y el feedback de mayor/menor funciona correctamente.

---

## Fase 2 — Feature `002-game-enhancements`

**Objetivo:** añadir las features avanzadas sobre la base de la Fase 1.

| Feature          | Descripción                                                       |
|------------------|-------------------------------------------------------------------|
| Rejugar          | Opción de jugar otra ronda o salir al terminar una partida        |
| Temporizador     | Medir y mostrar el tiempo exacto que tardó el jugador en acertar  |
| Pistas (Hints)   | Pistas opcionales si el jugador se atasca (par/impar, múltiplo, rango) |
| Récords          | Mejor puntuación (menos intentos) por dificultad, en archivo JSON |

**Entregables:** `spec/features/002-game-enhancements/{spec,plan,tasks}.md`,
implementación en `src/`, commit **feature-002**, doc en `docs/002-game-enhancements.md`.

**Criterio de salida:** las cuatro features funcionan y los récords persisten entre
ejecuciones del juego.

---

## Fase 3 — Pulido y cierre

- [ ] Revisión de todos los límites duros del stack técnico.
- [ ] `npm start` y `npm test` en verde.
- [ ] README final con instrucciones de uso.
- [ ] Verificación de que `docs/` permite revertir cada feature.

---

## Trazabilidad

| Fase | Carpeta de feature          | Commit sugerido        | Doc en `docs/`                  |
|------|-----------------------------|------------------------|----------------------------------|
| 0    | `spec/constitution/`        | `docs: constitution`   | —                                |
| 1    | `001-core-guessing-game`    | `feature-001: ...`     | `docs/001-core-guessing-game.md` |
| 2    | `002-game-enhancements`     | `feature-002: ...`     | `docs/002-game-enhancements.md`  |

Cada commit debe ser atómico (solo los archivos de su feature) para poder
**revertir o inspeccionar** cualquier feature de forma independiente.