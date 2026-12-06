export function toMresalatApiDate(pickerValue: string): string {
  return pickerValue.trim().replace(/\//g, '-');
}

export function fromMresalatApiDate(apiValue: string): string {
  return apiValue.trim().replace(/-/g, '/');
}