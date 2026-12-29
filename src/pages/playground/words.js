// A real word count over the lines on screen, so every number shown is computed, not written by hand.
export const DEFAULT_LINES = ['view view cart', 'view cart paid', 'paid view cart'];
export const MAX_WORDS = 5;

export const split = line => line.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).slice(0, MAX_WORDS).map(w => w.slice(0, 8));
export const reducerFor = word => [...word].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 2; // same word, same reducer

export const tokensOf = lines => lines.flatMap((line, p) => split(line).map((word, i) => ({ id: `${p}-${i}`, p, i, word })));

// Put tokens in columns, one under the other.
export function stack(tokens, column) {
  const rows = [];
  return tokens.map(t => {
    const col = column(t);
    rows[col] = (rows[col] ?? -1) + 1;
    return { ...t, col, row: rows[col] };
  });
}

// Tokens with the same group key land on one square that carries the total; the others fade into it.
export function merge(placed, key) {
  const totals = new Map();
  for (const t of placed) totals.set(key(t), (totals.get(key(t)) ?? 0) + (t.n ?? 1));
  const lead = new Map();
  const rows = [];
  return placed.map(t => {
    const k = key(t);
    if (lead.has(k)) return { ...t, ...lead.get(k), gone: true };
    rows[t.col] = (rows[t.col] ?? -1) + 1;
    const at = { col: t.col, row: rows[t.col] };
    lead.set(k, at);
    return { ...t, ...at, n: totals.get(k) };
  });
}

export const byWord = (a, b) => a.word.localeCompare(b.word) || a.p - b.p || a.i - b.i;
