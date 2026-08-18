import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_SCORES = Object.freeze({ easy: null, medium: null, hard: null });

export function getScoreBoardPath() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  return path.join(__dirname, '..', '..', 'high-scores.json');
}

export function loadScoreBoard() {
  try {
    const filePath = getScoreBoardPath();
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveScoreBoard(scores) {
  fs.writeFileSync(getScoreBoardPath(), `${JSON.stringify(scores, null, 2)}\n`, 'utf8');
}

export function isNewRecord(scores, difficulty, attempts, elapsedMs) {
  const best = scores[difficulty];
  if (!best) return true;
  if (attempts < best.attempts) return true;
  if (attempts === best.attempts && elapsedMs < best.elapsedMs) return true;
  return false;
}

export function updateScoreBoard(scores, difficulty, attempts, elapsedMs) {
  return {
    ...DEFAULT_SCORES,
    ...scores,
    [difficulty]: {
      attempts,
      elapsedMs,
      timestamp: Date.now()
    }
  };
}

export function formatScoreBoard(scores) {
  const lines = ['--- RÉCORDS ---'];
  for (const id of Object.keys(DEFAULT_SCORES)) {
    const record = scores[id];
    if (!record) {
      lines.push(`  ${id}: sin récord`);
      continue;
    }
    const seconds = (record.elapsedMs / 1000).toFixed(1);
    lines.push(`  ${id}: ${record.attempts} intentos, ${seconds}s`);
  }
  return lines.join('\n');
}