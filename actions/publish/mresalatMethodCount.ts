'use server';

import { z } from 'zod';
import { api } from '@/services/axios/actionWapper';

const mresalatMethodCountSchema = z.object({
  formId: z.string(),
  cityIdList: z.array(z.number()),
  education: z.string().optional(),
  gender: z.string().optional(),
  job: z.string().optional(),
  maritalStatus: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export type MresalatMethodCountInput = z.infer<typeof mresalatMethodCountSchema>;

export async function mresalatMethodCountAction(input: MresalatMethodCountInput) {
  const parsed = mresalatMethodCountSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false as const,
      message: 'دادهٔ فیلتر معتبر نیست.',
    };
  }

  return api.post<Record<string, unknown>>('/form-publish-setting/mresalat-method-count', parsed.data);
}