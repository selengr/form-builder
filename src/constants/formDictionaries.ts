export const formTypePersian: Record<string, string> = {
  TEST: 'آزمون',
  QUESTION: 'پرسشنامه',
  SURVEY: 'نظرسنجی',
  COMPETITION: 'مسابقه',
  PACKAGING: 'فرم پرکاربرد',
};

export const formStatusPersian: Record<string, string> = {
  CREATE: 'ایجاد شده',
  PUBLISH: 'انتشار یافته',
  UN_PUBLISH: 'عدم انتشار',
  READY_TO_PUBLISH: 'آماده برای انتشار',
  ADMIN_PROCESSING: 'در انتظار بررسی ادمین',
  NOT_APPROVED: 'عدم تأیید',
  REJECTED: 'عدم تأیید',
  REVISION: 'نیاز به اصلاح',
};

export type TFormType =
  | 'TEST'
  | 'QUESTION'
  | 'SURVEY'
  | 'COMPETITION'
  | 'PACKAGING';
