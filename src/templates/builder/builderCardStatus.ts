import { formStatusPersian } from "@/constants/formDictionaries";

const REJECTED_STATUSES = new Set(["NOT_APPROVED", "REJECTED"]);

/** وضعیت‌هایی که مثل «ایجاد شده» رفتار می‌کنند (ویرایش آبی، بدون تنظیمات سبز). */
export function builderStatusActsAsCreate(status: string): boolean {
  return status === "CREATE" || status === "REVISION";
}

/** مخفی کردن هر دو دکمه ویرایش (آبی و سبز). */
export function builderStatusHidesEditControls(status: string): boolean {
  return status === "ADMIN_PROCESSING" || REJECTED_STATUSES.has(status);
}

export function getBuilderCardStatusLabel(status: string): string {
  if (status === "ADMIN_PROCESSING") {
    return "در انتظار بررسی ادمین";
  }
  if (REJECTED_STATUSES.has(status)) {
    return "رد";
  }
  if (status === "READY_TO_PUBLISH") {
    return "تایید";
  }
  if (status === "REVISION") {
    return formStatusPersian.CREATE;
  }
  return formStatusPersian[status] ?? status;
}