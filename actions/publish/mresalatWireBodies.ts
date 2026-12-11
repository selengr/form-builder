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

export type MresalatMethodAddCartPayload = MresalatMethodCountPayload & {
  showReportForResponder: boolean;
  selectedCount: number;
};

export function toMresalatMethodCountWireBody(payload: MresalatMethodCountPayload) {
  return {
    formId: payload.formId,
    cityIdList: payload.cityIdList,
    ...(payload.education ? { education: payload.education } : {}),
    ...(payload.gender ? { gender: payload.gender } : {}),
    ...(payload.job ? { job: payload.job } : {}),
    ...(payload.maritalStatus ? { maritalStatus: payload.maritalStatus } : {}),
    ...(payload.startDate ? { startDate: payload.startDate } : {}),
    ...(payload.endDate ? { endDate: payload.endDate } : {}),
  };
}

export function toMresalatAddCartWireBody(payload: MresalatMethodAddCartPayload) {
  return {
    formId: payload.formId,
    cityIdList: payload.cityIdList,
    ...(payload.education ? { education: payload.education } : {}),
    ...(payload.gender ? { gender: payload.gender } : {}),
    ...(payload.job ? { job: payload.job } : {}),
    ...(payload.maritalStatus ? { maritalStatus: payload.maritalStatus } : {}),
    ...(payload.startDate ? { startDate: payload.startDate } : {}),
    ...(payload.endDate ? { endDate: payload.endDate } : {}),
    showReportForResponder: payload.showReportForResponder,
    selectedCount: payload.selectedCount,
  };
}