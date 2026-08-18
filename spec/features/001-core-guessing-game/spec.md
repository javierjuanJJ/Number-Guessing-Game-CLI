# Spec — 001 Core Guessing Game

**Estado:** Aprobada para implementación
**Feature:** `001-core-guessing-game`
**Depende de:** `spec/constitution/*`

---

## 1. Resumen

Implementar la mecánica base del juego de adivinanza: el sistema invita al jugador,
genera un número secreto aleatorio entre 1 y 100, le permite elegir una dificultad que
define cuántos intentos tiene y, en un bucle, le pide adivinanzas dando feedback de
"mayor"/"menor" hasta que acierta o se queda sin intentos.

Esta feature **no** incluye: rejugar, temporizador, pistas ni récords (feature `002`).

## 2. Historias de usuario

| ID   | Historia                                                                 |
|------|--------------------------------------------------------------------------|
| H-01 | Como jugador, quiero ver un mensaje de bienvenida y las reglas al iniciar |
| H-02 | Como jugador, quiero que se genere un número secreto aleatorio 1..100    |
| H-03 | Como jugador, quiero elegir dificultad (Fácil/Medio/Difícil)             |
| H-04 | Como jugador, quiero introducir mis intentos y recibir feedback          |
| H-05 | Como jugador, quiero ver el resultado final de la ronda (victoria/derrota) |

## 3. Reglas de juego

### 3.1 Número secreto

- Entero aleatorio en el rango **inclusivo** `[1, 100]`.

### 3.2 Dificultad

| Opción | Dificultad | Intentos |
|--------|------------|----------|
| 1      | Fácil      | 10       |
| 2      | Medio      | 5        |
| 3      | Difícil    | 3        |

- Opción inválida → el sistema muestra un error claro y vuelve a pedir la opción.

### 3.3 Bucle de adivinanza

- En cada turno se muestra: intento actual / totales, y el prompt de entrada.
- Solo se aceptan enteros dentro del rango `[1, 100]`.
- Entrada inválida (texto, decimal, fuera de rango) → mensaje de error claro y
  **no** consume intento.
- Si el intento es **menor** que el secreto → `"El número es MAYOR."`
- Si el intento es **mayor** que el secreto → `"El número es MENOR."`
- Si el intento **acierta** → victoria.

### 3.4 Fin de ronda

- **Victoria:** cuando el intento es igual al secreto.
- **Derrota:** cuando se agotan los intentos sin acertar; se revela el secreto.

## 4. Flujo de la aplicación

```
INICIO
  ├─ Mostrar bienvenida y reglas
  ├─ Pedir dificultad (1..3)  ── inválida ─▶ error ──▶ repetir
  ├─ Generar número secreto (1..100)
  ├─ Bucle (mientras haya intentos y no acierte):
  │     ├─ Pedir intento  ── inválido ─▶ error ──▶ repetir (sin consumir)
  │     ├─ Comparar con el secreto
  │     ├─ Acertó? ── sí ─▶ VICTORIA ─▶ FIN
  │     └─ No ──▶ feedback MAYOR/MENOR ──▶ consumir intento
  ├─ ¿Intentos agotados? ──▶ DERROTA (revelar secreto) ─▶ FIN
  └─ FIN
```

## 5. Criterios de aceptación

- [ ] **AC-01:** `npm start` muestra bienvenida y reglas antes de cualquier input.
- [ ] **AC-02:** el secreto siempre está en `[1, 100]` (verificable con tests).
- [ ] **AC-03:** cada dificultad otorga exactamente 10/5/3 intentos.
- [ ] **AC-04:** una opción de dificultad inválida no rompe el juego y repite el prompt.
- [ ] **AC-05:** el feedback de mayor/menor es correcto y no consume intento en inputs inválidos.
- [ ] **AC-06:** la derrota revela el número secreto.
- [ ] **AC-07:** al final de la ronda el juego se detiene de forma limpia (aún sin opción de rejugar).
- [ ] **AC-08:** `src/app.js` orquesta y es el único gestor de errores global; no hay `async` ni método `run`.

## 6. Casos límite

- Entrada vacía (solo Enter).
- Entrada con espacios (`" 42 "`).
- Entrada con ceros a la izquierda (`"042"`).
- Entrada fuera de rango (`0`, `101`).
- Entrada no numérica (`"hola"`, `"4.5"`, `"4,5"`).
- Rango exacto: adivinar `1` o `100`.

## 7. Criterios de salida (Definition of Done)

- [ ] Todos los criterios de aceptación cumplidos.
- [ ] `src/consts/game.consts.js` define rango, dificultades y mensajes.
- [ ] `src/lib/cli.js`, `src/lib/gameLogic.js` implementan la mecánica.
- [ ] `src/app.js` orquesta la ronda sin lógica de negocio.
- [ ] Tests (si existen) pasan con `npm test`.
- [ ] Commit atómico: `feature-001: core guessing game`.
- [ ] Documentación en `docs/001-core-guessing-game.md`.