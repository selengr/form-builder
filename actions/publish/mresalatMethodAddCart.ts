'use server';

import { api } from '@/services/axios/actionWapper';
import { toMresalatAddCartWireBody, type MresalatMethodAddCartPayload } from './mresalatWireBodies';

export type MresalatMethodAddCartBody = MresalatMethodAddCartPayload;

export async function mresalatMethodAddCartAction(body: MresalatMethodAddCartBody) {
  return api.post<Record<string, unknown>>(
    '/form-publish-setting/mresalat-method-add-cart',
    toMresalatAddCartWireBody(body),
  );
}