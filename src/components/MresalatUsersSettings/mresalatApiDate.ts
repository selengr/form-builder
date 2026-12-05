/** UI date from DatePicker is `jYYYY/jMM/jDD`; API expects `jYYYY-jMM-jDD`. */
export function toMresalatApiDate(pickerValue: string): string {
  return pickerValue.trim().replace(/\//g, '-');
}

/** For DatePicker `value` prop (slashes). */
export function fromMresalatApiDate(apiValue: string): string {
  return apiValue.trim().replace(/-/g, '/');
}