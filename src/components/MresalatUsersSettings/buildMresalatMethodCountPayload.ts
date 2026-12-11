export function resolveMresalatFormId(formId: string | number | undefined | null): number | null {
  if (formId == null || formId === '') return null;
  const parsed = typeof formId === 'number' ? formId : Number(String(formId).trim());
  if (!Number.isFinite(parsed)) return null;
  return parsed;
}

export type MresalatMethodCountPayload = {
  formId: number;
  cityIdList: number[];
  education?: string;
  gender?: string;
  job?: string;
  maritalStatus?: string;
  startDate?: string;
  endDate?: string;
};

export function buildMresalatMethodCountPayload(input: {
  formId: string | number;
  cityIds: string[];
  education?: string;
  gender?: string;
  job?: string;
  maritalStatus?: string;
  startDate?: string;
  endDate?: string;
}): MresalatMethodCountPayload | null {
  const formId = resolveMresalatFormId(input.formId);
  if (formId == null) return null;

  const payload: MresalatMethodCountPayload = {
    formId,
    cityIdList: input.cityIds.map((id) => Number(id)).filter((n) => !Number.isNaN(n)),
  };

  if (input.education) payload.education = input.education;
  if (input.gender) payload.gender = input.gender;
  if (input.job) payload.job = input.job;
  if (input.maritalStatus) payload.maritalStatus = input.maritalStatus;
  if (input.startDate) payload.startDate = input.startDate;
  if (input.endDate) payload.endDate = input.endDate;

  return payload;
}

export function isMresalatDateRangeInvalid(startDate?: string, endDate?: string): boolean {
  const start = startDate?.trim() ?? '';
  const end = endDate?.trim() ?? '';
  if (!end) return false;
  if (!start) return true;
  return end < start;
}

export type MresalatMethodAddCartPayload = MresalatMethodCountPayload & {
  showReportForResponder: boolean;
  selectedCount: number;
};

export function defaultMresalatSelectedCount(filteredCount: number): number {
  if (filteredCount <= 0) return 0;
  if (filteredCount === 1) return 1;
  return Math.floor(filteredCount / 2);
}

export function buildMresalatAddCartPayload(
  countPayload: MresalatMethodCountPayload,
  selectedCount: number,
  showReportForResponder = false,
): MresalatMethodAddCartPayload {
  return {
    ...countPayload,
    showReportForResponder: Boolean(showReportForResponder),
    selectedCount: Math.max(0, Math.floor(selectedCount)),
  };
}

export function hasMresalatActiveFilter(input: {
  cityIds: string[];
  education?: string;
  gender?: string;
  job?: string;
  maritalStatus?: string;
  startDate?: string;
  endDate?: string;
}): boolean {
  if (input.cityIds.length > 0) return true;
  return Boolean(
    input.education?.trim() ||
      input.gender?.trim() ||
      input.job?.trim() ||
      input.maritalStatus?.trim() ||
      input.startDate?.trim() ||
      input.endDate?.trim(),
  );
}