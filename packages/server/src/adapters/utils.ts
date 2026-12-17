const FORBIDDEN = new Set([
  "__proto__",
  "constructor",
  "prototype",
]);

export function mergeJson(current: Record<string, unknown>, incoming: Record<string, unknown>): string {
  const result = structuredClone(current);

  for (const [path, value] of Object.entries(incoming)) {
    const parts = path.split(".");

    if (parts.some((p) => p === "" || FORBIDDEN.has(p))) {
      throw new Error(`Invalid field: "${path}"`);
    }

    let node: Record<string, unknown> = result;

    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i]!;

      if (!Object.hasOwn(node, part)) {
        throw new Error(`Unknown field: "${path}"`);
      }

      const next = node[part];

      if (typeof next !== "object" || next === null || Array.isArray(next)) {
        const where = parts
          .slice(0, i + 1)
          .join(".");

        throw new Error(`Cannot descend into non-object at "${where}"`);
      }

      node = next as Record<string, unknown>;
    }

    const leaf = parts.at(-1)!;

    if (!Object.hasOwn(node, leaf)) {
      throw new Error(`Unknown field: "${path}"`);
    }

    node[leaf] = value;
  }

  return `${JSON.stringify(result, null, 2)}\n`;
}
