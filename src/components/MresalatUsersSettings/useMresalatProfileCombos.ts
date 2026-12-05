'use client';

/**
 * ─── Jira / داخلی (موقت تا ثبت در ابزار شرکت) ───
 * تاریخ شروع: 1404/09/01 (2025-11-22)
 * نام تسک: توسعه تب «اعضای ام‌رسالت» در تنظیمات انتشار فرم (بیلدر)
 * Task (EN): Mresalat member allocation tab in form publish settings
 *
 * وضعیت: در حال انجام — تست و تکمیل ماژول‌ها
 * برآورد: ۲ هفته (۱۴ روز کاری) — روز ۵
 *
 * Subtasks:
 * [x] ST-1  فعال‌سازی تب + کمبوی درختی استان/شهر (API geo، انتخاب کل استان یا شهرهای تکی)
 * [x] ST-2  کمبوهای تحصیلات و شغل از API (caption از بک‌اند)
 * [ ] ST-3  جنسیت و بازه سنی (+ نگاشت سنی به startDate/endDate برای API)
 * [ ] ST-4  POST mresalat-method-count و نمایش تعداد فیلترشده / ظرفیت باقی‌مانده
 * [ ] ST-5  اسلایدر انتخاب تعداد + سوییچ «نمایش نتیجه به پاسخ‌دهنده»
 * [ ] ST-6  تأیید و کسر ظرفیت / افزودن به سبد (add-cart) + پیام خطای ظرفیت — تست یکپارچه
 * ─────────────────────────────────────────────
 */

import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getMresalatEducationComboAction, getMresalatJobComboAction } from '@actions/publish/mresalatProfileCombo';

export type ProfileComboOption = {
  value: string;
  label: string;
};

function readProfileComboList(raw: unknown): ProfileComboOption[] {
  const source =
    raw && typeof raw === 'object' && 'dataList' in raw
      ? (raw as { dataList?: unknown }).dataList
      : raw;

  if (!Array.isArray(source)) return [];

  return source.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const row = item as Record<string, unknown>;
    const value = row.value == null ? '' : String(row.value);
    const caption = typeof row.caption === 'string' ? row.caption.trim() : '';
    if (!value || !caption || caption === 'null') return [];

    return [{ value, label: caption }];
  });
}

async function fetchEducationCombo(): Promise<ProfileComboOption[]> {
  const result = await getMresalatEducationComboAction();
  if (!result.success) {
    throw new Error(result.message || 'تحصیلات دریافت نشد');
  }
  return readProfileComboList(result.data);
}

async function fetchJobCombo(): Promise<ProfileComboOption[]> {
  const result = await getMresalatJobComboAction();
  if (!result.success) {
    throw new Error(result.message || 'شغل‌ها دریافت نشد');
  }
  return readProfileComboList(result.data);
}

export function useMresalatProfileCombos() {
  const educationQuery = useQuery({
    queryKey: ['mresalat-education-combo'],
    queryFn: fetchEducationCombo,
    staleTime: 5 * 60_000,
  });

  const jobQuery = useQuery({
    queryKey: ['mresalat-job-combo'],
    queryFn: fetchJobCombo,
    staleTime: 5 * 60_000,
  });

  useEffect(() => {
    if (educationQuery.isError) {
      toast.error(
        educationQuery.error instanceof Error ? educationQuery.error.message : 'تحصیلات دریافت نشد',
      );
    }
  }, [educationQuery.isError, educationQuery.error]);

  useEffect(() => {
    if (jobQuery.isError) {
      toast.error(jobQuery.error instanceof Error ? jobQuery.error.message : 'شغل‌ها دریافت نشد');
    }
  }, [jobQuery.isError, jobQuery.error]);

  return {
    educationOptions: educationQuery.data ?? [],
    jobOptions: jobQuery.data ?? [],
    educationLoading: educationQuery.isPending,
    jobLoading: jobQuery.isPending,
  };
}