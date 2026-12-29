// The hash Kafka's Java client uses for keyed records: murmur2, made positive, then the remainder.
export function murmur2(str) {
  const d = new TextEncoder().encode(str);
  const m = 0x5bd1e995, n = d.length;
  let h = (0x9747b28c ^ n) | 0, i = 0;
  for (; i + 4 <= n; i += 4) {
    let k = d[i] | (d[i + 1] << 8) | (d[i + 2] << 16) | (d[i + 3] << 24);
    k = Math.imul(k, m); k ^= k >>> 24; k = Math.imul(k, m);
    h = Math.imul(h, m) ^ k;
  }
  const r = n - i;
  if (r >= 3) h ^= d[i + 2] << 16;
  if (r >= 2) h ^= d[i + 1] << 8;
  if (r >= 1) { h ^= d[i]; h = Math.imul(h, m); }
  h ^= h >>> 13; h = Math.imul(h, m); h ^= h >>> 15;
  return h | 0;
}

export const partitionFor = (key, partitions) => (murmur2(key) & 0x7fffffff) % partitions;
