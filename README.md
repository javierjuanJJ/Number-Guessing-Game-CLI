# Number Guessing Game CLI

Juego de adivinanza de números por línea de comandos (CLI) en **Node.js** puro —
**cero dependencias de runtime** — desarrollado bajo la metodología
**Spec Driven Development (SDD)**: la especificación vive en `spec/` y cada feature
se implementa, testea y documenta de forma atómica.

![Node](https://img.shields.io/badge/node-%3E%3D18-339933) ![License](https://img.shields.io/badge/license-MIT-blue) ![Tests](https://img.shields.io/badge/tests-19%20passing-brightgreen)

## Índice

1. [Descripción](#descripción)
2. [Funcionamiento](#funcionamiento)
3. [Estructura del proyecto](#estructura-del-proyecto)
4. [Requisitos de instalación](#requisitos-de-instalación)
5. [Instalación](#instalación)
6. [Dominio de datos](#dominio-de-datos)
7. [Referencia de comandos y entradas](#referencia-de-comandos-y-entradas)
8. [Ejemplos de uso](#ejemplos-de-uso)
9. [Tests](#tests)
10. [Licencia y contribución](#licencia-y-contribución)

## Descripción

El programa genera un número secreto entero entre **1 y 100** y el jugador debe
adivinarlo con un número de intentos que depende de la **dificultad** elegida.
Incluye temporizador, **pistas opcionales** que no consumen intento y **récords
persistentes** por dificultad en un archivo JSON.

Es un juego interactivo: no usa argumentos de línea de comandos; toda la interacción
se hace por `stdin`/`stdout`.

## Funcionamiento

```
entrada (stdin)            procesamiento                 salida (stdout)
━━━━━━━━━━━━━━━━━━━      ━━━━━━━━━━━━━━━━━━            ━━━━━━━━━━━━━━━━━━
dificultad (1/2/3)  →    secreto 1..100         →       bienvenida + reglas
'intentos' (nº 1..100)  → feedback MAYOR/MENOR  →       prompt 'Tu intento: N/M'
'pista' | 'hint'       → pista aleatoria        →       mensaje coloreado
'records'              → carga high-scores.json →       tabla de récords
(s/n) al terminar      → nueva ronda / salir    →       tiempo + aviso récord
```

1. Bienvenida y reglas.
2. Prompt de dificultad: `1` Fácil (10 intentos), `2` Medio (5 intentos),
   `3` Difícil (3 intentos), o `records` para consultar los récords actuales.
3. Bucle de adivinanza: cada turno muestra `Intento N/M` y pide un número
   entre 1 y 100, respondiendo **MAYOR** / **MENOR**. Escribir `pista` (o `hint`)
   muestra una pista sin consumir intento (4 tipos: paridad, rango, múltiplo y
   decena; cada uno una vez por partida).
4. Al **acertar**: mensaje de victoria, tiempo empleado y, si se bate el récord
   de esa dificultad, aviso destacado y guardado en `high-scores.json`.
   Al **agotar intentos**: derrota y revelación del número secreto.
5. ¿Rejugar? (`s`/`si`/`y`/`yes` o `n`/`no`).

**Limitaciones:**
- El proceso termina con código de salida `0` incluso ante errores de entrada o
  fin de entrada (EOF); el error se muestra al jugador sin romper la ejecución.
- No existen flags (`--help`, `--version`, etc.): cualquier argumento se ignora.
- Los récords solo se guardan tras una **victoria**; las derrotas no registran marca.

## Estructura del proyecto

```
.
├── package.json            Metadatos, scripts start/test, Node >=18, MIT
├── README.md               Este documento
├── .gitignore              node_modules/, high-scores.json, *.log
├── spec/
│   ├── constitution/       Misión, stack técnico y roadmap (SDD)
│   └── features/           Spec, plan y checklist por feature
├── src/
│   ├── app.js              Orquestador único + gestión global de errores
│   ├── consts/
│   │   └── game.consts.js  Rango, dificultades y mensajes (inmutables)
│   └── lib/
│       ├── cli.js          Imprimir, leer y validar input del usuario
│       ├── gameLogic.js    Secreto, dificultad, feedback, resultados
│       ├── timer.js        Medición y formateo del tiempo
│       ├── hints.js        Generación de pistas (4 tipos)
│       └── scoreBoard.js   Carga/guarda/consulta récords JSON
├── test/                   Tests unitarios (node:test)
└── docs/                   Documentación de implementación y revert
```

```mermaid
flowchart TD
    A[Inicio: bienvenida + reglas] --> B{Elegir dificultad}
    B -->|records| R[Mostrar tabla de récords]
    R --> B
    B -->|1 Fácil / 2 Medio / 3 Difícil| C[Arranca temporizador + genera secreto]
    C --> D{¿Pista o intento?}
    D -->|pista / hint| H[Pista aleatoria sin consumir intento]
    H --> D
    D -->|número 1..100| F[Evaluar feedback]
    F -->|MAYOR / MENOR con intentos restantes| D
    F -->|acierto| W[Victoria: tiempo + ¿nuevo récord?]
    W -->|sí| S[Guardar high-scores.json + aviso]
    W -->|no| P{¿Jugar otra vez?}
    F -->|sin intentos| L[Derrota: revelar secreto]
    L --> P
    S --> P
    P -->|s / y| B
    P -->|n| Z[Fin]
```

## Requisitos de instalación

| Requisito     | Valor                              |
|---------------|------------------------------------|
| Runtime       | Node.js **>= 18** (recomendado LTS)|
| SO            | Linux, macOS, Windows (CLI estándar)|
| Dependencias  | Ninguna (runtime y test nativos)   |

## Instalación

No hay dependencias que instalar. Solo clona el repositorio:

```bash
git clone <repo-url>
cd number-guessing-game-cli
npm start        # arranca el juego
```

También es posible ejecutarlo directamente:

```bash
node src/app.js
```

## Dominio de datos

**Entradas (stdin, una línea por prompt):**

| Prompt                  | Valores aceptados                                        | Normalización      |
|-------------------------|----------------------------------------------------------|--------------------|
| Dificultad              | `1`, `2`, `3` o `records`                                | `trim()` + `lowercase` |
| Intento (`Tu intento: N/M`) | entero entre `1` y `100`, o `pista` / `hint`        | `trim()` + `lowercase` (pistas) |
| ¿Jugar otra vez?        | `s`, `si`, `y`, `yes` (rejugar) · `n`, `no` (salir)      | `trim()` + `lowercase` |

**Salidas (stdout):** mensajes con color ANSI — `bold` títulos, `verde` éxito,
`rojo` error, `cian` información.

**Persistencia:** `high-scores.json` en la raíz del proyecto (ignorado en git).
Un archivo inexistente o **corrupto** se maneja como "sin récords" sin interrumpir
el juego.

```json
{
  "easy":   { "attempts": 4, "elapsedMs": 15200, "timestamp": 1730000000000 },
  "medium": { "attempts": 2, "elapsedMs": 8900,  "timestamp": 1730000000000 },
  "hard":   null
}
```

Mejor récord = **menos intentos**; a igualdad de intentos, menor tiempo.

## Referencia de comandos y entradas

### Comandos

| Comando             | Acción                                |
|---------------------|---------------------------------------|
| `npm start`         | Arranca el juego (`node src/app.js`)  |
| `node src/app.js`   | Ídem, directo                         |
| `npm test`          | Ejecuta los tests (`node --test`)     |

Sin argumentos el juego arranca directamente. No hay help/version: `--help`,
`-h`, `--version` o cualquier flag se **ignora** (sin error de parseo).

### Matriz de pruebas verificadas

Pruebas ejecutadas contra el programa real (v1.0.0, Node v24):

| Escenario | Entrada | Resultado esperado | Resultado real | Estado |
|-----------|---------|--------------------|----------------|--------|
| Sin argumentos | — | Bienvenida + error controlado en EOF, exit 0 | Correcto | ✔ |
| Flags `--help`/`-h`/`--version`/`--foo` | flag | Se ignoran; arranca el juego, exit 0 | Correcto | ✔ |
| Dificultad inválida | `0`, `4`, `abc`, vacío | 4 errores "Opción inválida"; sigue el menú | 4 errores | ✔ |
| Dificultad válida | `3` (Difícil) | 3 intentos, derrota y secreto revelado | Correcto | ✔ |
| Dificultad con espacios | `  2  ` | Acepta tras `trim` (Medio, 5 intentos) | Correcto | ✔ |
| `records` sin récords | `records` | "Aún no hay récords guardados" | Correcto | ✔ |
| `records` con récords | `RECORDS` (mayúsculas) | Tabla `--- RÉCORDS ---` (case-insensitive) | Correcto | ✔ |
| Intento inválido | vacío, `0`, `101`, `abc`, `5.5` | 5 errores "Entrada inválida"; continúa | 5 errores | ✔ |
| Intentos límite | `1`, `100` | Sin errores de validación | Correcto | ✔ |
| Pista | `pista`, `hint`, ` PISTA ` | Pista mostrada sin consumir intento | Correcto | ✔ |
| Pistas agotadas | 5.ª pista | "Ya usaste todas las pistas disponibles." | Correcto | ✔ |
| Victoria (strategy) | búsqueda binaria en Fácil | Gana, muestra tiempo y "¡Nuevo récord!" | Correcto | ✔ |
| Persistencia | victoria | Se crea/actualiza `high-scores.json` | Correcto | ✔ |
| JSON corrupto | file dañado | Se tolera; "sin récords"; juego continúa | Correcto | ✔ |
| Rejugar inválido | `x` | "Respuesta inválida" y re-prompt hasta `n` | Correcto | ✔ |
| EOF a mitad de partida | `1\n5\n` | Error controlado, exit 0 | Correcto | ✔ |
| Dificultad Media | `2` + 5 fallos | Pierde tras `Intento 5/5` | Correcto | ✔ |

## Ejemplos de uso

**Ganar en Fácil** (la búsqueda binaria encuentra el secreto en ≤7 intentos):

```
$ npm start
=== NÚMERO MÁGICO ===
Bienvenido al juego de adivinanza de números.
REGLAS:
- Pienso en un número entero entre 1 y 100.
...
Elige dificultad (1=Fácil, 2=Medio, 3=Difícil): 1
Intento 1/10
Tu intento: 50
El número es MENOR.
Intento 2/10
Tu intento: 25
El número es MAYOR.
Intento 3/10
Tu intento: 37
¡CORRECTO! Ganaste.
Tiempo: 3.2s
¡Nuevo récord en dificultad Fácil con 3 intentos!
¿Quieres jugar otra vez? (s/n): n
```

**Pedir pista y consultar récords:**

```
Elige dificultad (1=Fácil, 2=Medio, 3=Difícil): records
--- RÉCORDS ---
  easy: 3 intentos, 3.2s
  medium: sin récord
  hard: sin récord
Elige dificultad (1=Fácil, 2=Medio, 3=Difícil): 3
Intento 1/3
Tu intento: pista
El número es PAR.
Intento 1/3
```

## Tests

```bash
npm test
```

19 tests unitarios con `node:test` (sin dependencias): lógica del juego,
pistas (incluidos bordes 1 y 100), récords y temporizador. El CLI por sí mismo
fue además verificado manualmente con las pruebas de la matriz anterior.

## Documentación

Consulta [`docs/README.md`](docs/README.md) para el índice de documentación por
feature (decisiones de diseño y cómo revertir cada feature).

## Licencia y contribución

Licencia **MIT** (`package.json`). Proyecto educativo de arquitectura: antes de
contribuir, revisa la metodología SDD en [`spec/constitution/mission.md`](spec/constitution/mission.md),
el stack y límites duros en [`spec/constitution/tech-stack.md`](spec/constitution/tech-stack.md).