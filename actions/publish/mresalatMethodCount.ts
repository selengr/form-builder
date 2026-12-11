'use server';

import { api } from '@/services/axios/actionWapper';
import { toMresalatMethodCountWireBody, type MresalatMethodCountPayload } from './mresalatWireBodies';

export type MresalatMethodCountBody = MresalatMethodCountPayload;

export async function mresalatMethodCountAction(body: MresalatMethodCountBody) {
  return api.post<Record<string, unknown>>('/form-publish-setting/mresalat-method-count', toMresalatMethodCountWireBody(body));
}