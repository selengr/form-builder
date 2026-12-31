/** دیباگ موقت — فقط فیلد logChangeStatusList از کارت لیست بیلدر */
export function debugLogChangeStatusList(
  source: string,
  row: Record<string, unknown> | { id: string | number },
) {
  if (typeof window === 'undefined') return;

  const r = row as Record<string, unknown>;
  const hasField = Object.prototype.hasOwnProperty.call(r, 'logChangeStatusList');
  const list = r.logChangeStatusList;

  console.log(`[logChangeStatusList] ${source}`, {
    formId: r.id,
    fieldExists: hasField,
    isArray: hasField ? Array.isArray(list) : undefined,
    length: Array.isArray(list) ? list.length : undefined,
    logChangeStatusList: hasField ? list : undefined,
  });
}

export function debugLogChangeStatusListForPage(rows: Record<string, unknown>[]) {
  if (typeof window === 'undefined' || rows.length === 0) return;

  console.log(
    '[logChangeStatusList] /builder — همهٔ کارت‌های این صفحه',
    rows.map((r) => {
      const hasField = Object.prototype.hasOwnProperty.call(r, 'logChangeStatusList');
      const list = r.logChangeStatusList;
      return {
        formId: r.id,
        fieldExists: hasField,
        isArray: hasField ? Array.isArray(list) : undefined,
        length: Array.isArray(list) ? list.length : undefined,
        logChangeStatusList: hasField ? list : undefined,
      };
    }),
  );
}