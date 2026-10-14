/**
 * 0 ile (max - 1) arasında, kriptografik olarak güvenli rastgele tam sayı.
 * Modulo yanlılığını önlemek için "rejection sampling" kullanır.
 */
export function secureRandomInt(max: number): number {
  if (max <= 0) throw new Error("max 0'dan büyük olmalı");
  const limit = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  let value: number;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % max;
}

/** Fisher-Yates ile diziyi karıştırır. Orijinal diziyi değiştirmez. */
export function secureShuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** -maxDegrees ile +maxDegrees arasında, 0.1 hassasiyetli rastgele eğim açısı. */
export function randomTilt(maxDegrees = 4): number {
  const steps = maxDegrees * 20 + 1;
  return (secureRandomInt(steps) - maxDegrees * 10) / 10;
}