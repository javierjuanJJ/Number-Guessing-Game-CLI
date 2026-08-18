export const HINT_TYPES = Object.freeze(['parity', 'range', 'multiple', 'decade']);

export function buildHintByType(secret, type) {
  switch (type) {
    case 'parity':
      return secret % 2 === 0 ? 'El número es PAR.' : 'El número es IMPAR.';
    case 'range':
      return `El número está entre ${buildRangeMessage(secret)}.`;
    case 'multiple': {
      const multiples = [2, 3, 5, 7].filter((n) => secret % n === 0);
      if (multiples.length === 0) return 'No es múltiplo de 2, 3, 5 ni 7.';
      return `El número es múltiplo de ${multiples.join(', ')}.`;
    }
    case 'decade': {
      const decade = Math.floor(secret / 10);
      if (decade === 0) return 'El número es menor que 10.';
      if (decade === 10) return 'El número está entre 100 y 100.';
      return `El dígito de las decenas es ${decade}.`;
    }
    default:
      return '';
  }
}

export function pickRandomHint(secret, usedTypes) {
  const available = HINT_TYPES.filter((type) => !usedTypes.includes(type));
  if (available.length === 0) return null;
  const type = available[Math.floor(Math.random() * available.length)];
  return { type, message: buildHintByType(secret, type) };
}

function buildRangeMessage(secret) {
  if (secret < 26) return '1 y 25';
  if (secret < 51) return '26 y 50';
  if (secret < 76) return '51 y 75';
  return '76 y 100';
}