import { z } from 'zod';

export const MRESALAT_GENDER_OPTIONS = [
  { value: 'MALE', label: 'مرد' },
  { value: 'FEMALE', label: 'زن' },
] as const;

export const MRESALAT_MARITAL_STATUS_OPTIONS = [
  { value: 'SINGLE', label: 'مجرد' },
  { value: 'MARRIED', label: 'متاهل' },
] as const;

export const mresalatPropertiesSchema = z.object({
  city: z.string().optional(),
  education: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  gender: z.string().optional(),
  job: z.string().optional(),
  maritalStatus: z.string().optional(),
  showReportForResponder: z.boolean().default(false),
});

export type MresalatPropertiesFormValues = z.infer<typeof mresalatPropertiesSchema>;

export type MresalatFormData = {
  isCreatedSoloReport?: boolean | null;
};