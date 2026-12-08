'use server';

import { api } from '@/services/axios/actionWapper';

export type MresalatMethodCountInput = {
  formId: string;
  cityIdList: number[];
  education?: string;
  gender?: string;
  job?: string;
  maritalStatus?: string;
  startDate?: string;
  endDate?: string;
};

export async function mresalatMethodCountAction(body: MresalatMethodCountInput) {
  return api.post<Record<string, unknown>>('/form-publish-setting/mresalat-method-count', {
    formId: String(body.formId),
    cityIdList: Array.isArray(body.cityIdList) ? body.cityIdList : [],
    ...(body.education ? { education: body.education } : {}),
    ...(body.gender ? { gender: body.gender } : {}),
    ...(body.job ? { job: body.job } : {}),
    ...(body.maritalStatus ? { maritalStatus: body.maritalStatus } : {}),
    ...(body.startDate ? { startDate: body.startDate } : {}),
    ...(body.endDate ? { endDate: body.endDate } : {}),
  });
}