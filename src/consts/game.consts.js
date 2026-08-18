export const GAME_RANGE = Object.freeze({ min: 1, max: 100 });

export const DIFFICULTIES = Object.freeze({
  easy: Object.freeze({ id: 'easy', name: 'Fácil', attempts: 10, option: 1 }),
  medium: Object.freeze({ id: 'medium', name: 'Medio', attempts: 5, option: 2 }),
  hard: Object.freeze({ id: 'hard', name: 'Difícil', attempts: 3, option: 3 })
});

export const DIFFICULTY_OPTIONS = Object.freeze({
  1: 'easy',
  2: 'medium',
  3: 'hard'
});

export const MESSAGES = Object.freeze({
  welcome:
    '=== NÚMERO MÁGICO ===\n' +
    'Bienvenido al juego de adivinanza de números.',
  rules:
    'REGLAS:\n' +
    '- Pienso en un número entero entre 1 y 100.\n' +
    '- Elige una dificultad que define cuántos intentos tienes.\n' +
    '- En cada turno escribe tu intento y te diré si es MAYOR o MENOR.\n' +
    '- Si lo aciertas, ganas. Si agotas los intentos, pierdes.',
  difficultyPrompt: 'Elige dificultad (1=Fácil, 2=Medio, 3=Difícil): ',
  difficultyInvalid: 'Opción inválida. Elige 1, 2 o 3 (o escribe "records" para ver récords).',
  guessPromptHeader: 'Intento {current}/{total}',
  guessPrompt: 'Tu intento: ',
  guessInvalid: 'Entrada inválida. Escribe un número entero entre 1 y 100.',
  higher: 'El número es MAYOR.',
  lower: 'El número es MENOR.',
  winPrompt: '¡CORRECTO! Ganaste.',
  losePrompt: 'Te quedaste sin intentos. Perdiste.',
  revealSecret: 'El número secreto era {secret}.'
});