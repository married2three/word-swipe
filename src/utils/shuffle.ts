export function shuffleGrid(grid: string[][]): string[][] {
  const size = grid.length;
  const letters = grid.flat();
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  const out: string[][] = [];
  for (let r = 0; r < size; r++) {
    out.push(letters.slice(r * size, (r + 1) * size));
  }
  return out;
}