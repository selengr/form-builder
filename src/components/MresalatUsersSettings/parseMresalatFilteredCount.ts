export function parseMresalatFilteredCount(data: unknown): number | null {
  if (!data || typeof data !== 'object') return null;

  const root = data as Record<string, unknown>;
  const direct = toCount(root.filteredCount);
  if (direct != null) return direct;

  const nested = root.data;
  if (nested && typeof nested === 'object') {
    return toCount((nested as Record<string, unknown>).filteredCount);
  }

  return null;
}

function toCount(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return Math.max(0, Math.floor(value));
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    if (Number.isFinite(n)) return Math.max(0, Math.floor(n));
  }
  return null;
}