/** Seed of a free play board. It is part of the address, so a reload keeps the board. */
export function randomSeed(): string {
  return String(Math.floor(Math.random() * 1_000_000))
}
