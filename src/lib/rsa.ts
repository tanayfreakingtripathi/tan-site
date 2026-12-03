export const LIMITS = { headline: 30, description: 90, path: 15 } as const;

// Google counts most CJK/fullwidth characters as 2. Close enough for Latin-script ads.
export function adLength(s: string) {
  let n = 0;
  for (const ch of s) n += /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/.test(ch) ? 2 : 1;
  return n;
}

export function normalize(s: string) {
  return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function findDuplicates(lines: string[]) {
  const seen = new Map<string, number>();
  const dup = new Set<number>();
  lines.forEach((l, i) => {
    const k = normalize(l);
    if (!k) return;
    if (seen.has(k)) {
      dup.add(i);
      dup.add(seen.get(k)!);
    } else seen.set(k, i);
  });
  return dup;
}
