import { formatMresalatProfileCaption } from '@/lib/mresalatProfileLabels';

export type ComboOption = {
  value: string;
  label: string;
};

export function readCustomComboList(raw: unknown, labelKind?: 'education' | 'job'): ComboOption[] {
  const source =
    raw && typeof raw === 'object' && 'dataList' in raw
      ? (raw as { dataList?: unknown }).dataList
      : raw;

  if (!Array.isArray(source)) return [];

  return source.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const row = item as Record<string, unknown>;
    const value = row.value == null ? '' : String(row.value);
    const caption = typeof row.caption === 'string' ? row.caption.trim() : '';
    if (!value || !caption || caption === 'null') return [];

    const label =
      labelKind != null ? formatMresalatProfileCaption(caption, value, labelKind) : caption;

    return [{ value, label }];
  });
}