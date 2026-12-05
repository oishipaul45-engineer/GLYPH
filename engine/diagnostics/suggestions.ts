export function distance(a: string, b: string): number {
  const rows = Array.from(
    { length: a.length + 1 },
    () => Array<number>(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) rows[i][0] = i;
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] +
          (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }

  return rows[a.length][b.length];
}

export function suggest(
  input: string,
  candidates: string[]
): string | undefined {
  const ranked = candidates
    .map(name => ({
      name,
      score: distance(input, name)
    }))
    .sort((a, b) => a.score - b.score);

  const best = ranked[0];

  return best && best.score <= 2
    ? best.name
    : undefined;
}
