'use server';

import { api } from '@/services/axios/actionWapper';

export type MresalatMethodAddCartBody = {
  formId: number;
  cityIdList: number[];
  education?: string;
  gender?: string;
  job?: string;
  maritalStatus?: string;
  startDate?: string;
  endDate?: string;
  showReportForResponder: boolean;
  selectedCount: number;
};

export async function mresalatMethodAddCartAction(body: MresalatMethodAddCartBody) {
  return api.post<Record<string, unknown>>('/form-publish-setting/mresalat-method-add-cart', {
    formId: body.formId,
    cityIdList: Array.isArray(body.cityIdList) ? body.cityIdList : [],
    ...(body.education ? { education: body.education } : {}),
    ...(body.gender ? { gender: body.gender } : {}),
    ...(body.job ? { job: body.job } : {}),
    ...(body.maritalStatus ? { maritalStatus: body.maritalStatus } : {}),
    ...(body.startDate ? { startDate: body.startDate } : {}),
    ...(body.endDate ? { endDate: body.endDate } : {}),
    showReportForResponder: body.showReportForResponder,
    selectedCount: body.selectedCount,
  });
}