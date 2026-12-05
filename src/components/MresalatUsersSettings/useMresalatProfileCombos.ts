'use client';

/**
 * 05/12
 * Add Mresalat member allocation tab in form publish settings (builder)
 * Status: in progress — testing and completing the modules
 * estimated: 2 weeks – Day 5
 *
 * Task:
 * Add Mresalat member allocation tab in form publish settings (builder)
 *
 * Subtasks:
 * - [x] Enable tab; state/city tree combo (geo APIs; select whole state or individual cities)
 * - [x] Education and job combos from API (display backend caption as-is)
 * - [ ] Gender and age range filters (map age range to startDate/endDate for API)
 * - [ ] Integrate mresalat-method-count; show filtered count and remaining capacity
 * - [ ] Selection slider + “show result to responder” toggle
 * - [ ] Confirm capacity / add-to-cart flow + over-capacity error — end-to-end test
 *
 * (Temporary tracker — remove after Jira/Filen registration.)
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