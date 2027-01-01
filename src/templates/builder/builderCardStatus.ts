import { formStatusPersian } from "@/constants/formDictionaries";

const REJECTED_STATUSES = new Set(["NOT_APPROVED", "REJECTED"]);

/** فرم در حالت CREATE یا REVISION — ویرایش و ثبت نهایی فعال. */
export function builderFormIsEditable(formStatus: string | undefined | null): boolean {
  return formStatus === "CREATE" || formStatus === "REVISION";
}

/** وضعیت‌هایی که مثل «ایجاد شده» رفتار می‌کنند (ویرایش آبی، بدون تنظیمات سبز). */
export function builderStatusActsAsCreate(status: string): boolean {
  return builderFormIsEditable(status);
}

/** مخفی کردن هر دو دکمه ویرایش (آبی و سبز). */
export function builderStatusHidesEditControls(status: string): boolean {
  return status === "ADMIN_PROCESSING" || REJECTED_STATUSES.has(status);
}

export function getBuilderCardStatusLabel(status: string): string {
  return formStatusPersian[status] ?? status;
}