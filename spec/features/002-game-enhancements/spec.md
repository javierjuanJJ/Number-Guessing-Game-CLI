# Spec — 002 Game Enhancements

**Estado:** Aprobada para implementación
**Feature:** `002-game-enhancements`
**Depende de:** `001-core-guessing-game` (mecánica base jugable)

---

## 1. Resumen

Sobre la base de la feature `001`, añadir cuatro capacidades:

1. **Rejugar:** volver a jugar otra ronda o salir al terminar una partida.
2. **Temporizador:** medir y mostrar el tiempo exacto que tardó el jugador en acertar.
3. **Pistas (Hints):** ayuda opcional si el jugador se queda atascado.
4. **Récords (High Scores):** mejor puntuación por dificultad, persistida en JSON.

## 2. Historias de usuario

| ID   | Historia                                                                    |
|------|-----------------------------------------------------------------------------|
| H-01 | Como jugador, quiero jugar otra ronda o salir al terminar una partida        |
| H-02 | Como jugador, quiero saber cuánto tiempo tardé en adivinar el número        |
| H-03 | Como jugador, quiero pedir pistas opcionales si estoy atascado               |
| H-04 | Como jugador, quiero que mi mejor puntuación por dificultad quede guardada   |

## 3. Especificación funcional

### 3.1 Rejugar

- Al terminar la ronda (victoria o derrota) se pregunta: **"¿Quieres jugar otra vez? (s/n)"**.
- Entradas aceptadas: `s`, `si`, `y`, `yes` → nueva ronda. `n`, `no` → salida limpia.
- Cualquier otra entrada → mensaje de error claro y se repite la pregunta.
- La nueva ronda parte de cero (nueva dificultad, nuevo secreto).

### 3.2 Temporizador

- El cronómetro arranca justo **después** de elegir dificultad y **antes** del primer intento.
- Se detiene cuando el jugador **acierta** (solo tiene sentido medir victorias).
- El tiempo se muestra formateado de forma legible, p. ej. `12.4s` o `1m 05s`.
- Formato mínimo aceptable: segundos con 1 decimal.

### 3.3 Sistema de Pistas (Hints)

- Las pistas son **opcionales**: nunca se muestran por defecto; el jugador las pide.
- Entrada mágica en el prompt: escribir `pista` (o `hint`) en lugar de un número.
- Cada pista **no** consume intento.
- Tipos de pista disponibles (una vez cada una por partida):

| Tipo      | Ejemplo de mensaje                                        |
|-----------|-----------------------------------------------------------|
| `parity`  | "El número es PAR" / "El número es IMPAR"                 |
| `range`   | "El número está entre 26 y 50"                            |
| `multiple`| "El número es múltiplo de 5" / "No es múltiplo de 2, 3 ni 5" |
| `decade`  | "El dígito de las decenas es 4" / "El número es menor que 10" |

- Si se piden pistas y ya se agotaron todas → mensaje informativo y se continúa jugando.

### 3.4 Récords (High Scores)

- Récord por **dificultad**: `easy`, `medium`, `hard`.
- Criterio de mejor récord: **menor número de intentos**; desempate por menor tiempo.
- Persistencia: archivo `high-scores.json` en la raíz del proyecto.
- Al terminar una **victoria**, si es nuevo récord:
  - se muestra un aviso destacado ("¡Nuevo récord!");
  - se actualiza y persiste el archivo.
- Al terminar una derrota no se registra nada.
- Existe un comando/opción para **ver los récords actuales** (p. ej., escribiendo
  `records` en el prompt de dificultad o un menú).

## 4. Flujo ampliado

```
INICIO
  ├─ Bienvenida + reglas
  ├─ Prompt de dificultad (acepta también "records" para ver récords)
  ├─ Elegida dificultad
  ├─ Arranca temporizador
  ├─ Genera secreto
  ├─ Bucle de adivinanza (añade entrada mágica "pista")
  │     └─ (opcional) mostrar pista sin consumir intento
  ├─ Fin de ronda
  │     ├─ Victoria ──▶ tiempo ⏱ + nuevo récord? ──▶ guardar
  │     └─ Derrota ──▶ revelar secreto
  ├─ ¿Rejugar? (s/n)
  │     ├─ sí ─▶ nueva ronda (desde prompt de dificultad)
  │     └─ no ─▶ salida limpia
  └─ FIN
```

## 5. Criterios de aceptación

- [ ] **AC-01:** al terminar la ronda, "s" inicia una ronda nueva y "n" termina el juego.
- [ ] **AC-02:** la entrada de rejugar inválida no rompe el juego y repite la pregunta.
- [ ] **AC-03:** el temporizador solo se activa en victorias y muestra tiempo legible.
- [ ] **AC-04:** pedir `pista` no consume intento y muestra una pista correcta.
- [ ] **AC-05:** cada tipo de pista se muestra como máximo una vez por partida.
- [ ] **AC-06:** un nuevo récord se detecta, se anuncia y se persiste en `high-scores.json`.
- [ ] **AC-07:** un no-récord (peor marca) no sobrescribe el récord existente.
- [ ] **AC-08:** los récords persisten entre ejecuciones del juego.
- [ ] **AC-09:** `app.js` sigue síncrono (sin `async`, sin `run`) y único gestor de errores.
- [ ] **AC-10:** las librerías nuevas (`timer.js`, `hints.js`, `scoreBoard.js`) respetan los límites duros.

## 6. Casos límite

- Pedir récords con el archivo vacío o inexistente.
- Archivo `high-scores.json` corrupto → mensaje claro, no crash.
- Empate en intentos → gana el de menor tiempo.
- Pistas agotadas → mensaje informativo.
- Rejugar tras victoria y tras derrota.
- Tiempo de 0 segundos (acierto al primer intento).

## 7. Criterios de salida (Definition of Done)

- [ ] Todos los criterios de aceptación cumplidos.
- [ ] Nuevos módulos: `src/lib/timer.js`, `src/lib/hints.js`, `src/lib/scoreBoard.js`.
- [ ] `src/app.js` amplía el flujo sin romper los límites duros.
- [ ] Commit atómico: `feature-002: game enhancements`.
- [ ] Documentación en `docs/002-game-enhancements.md`.