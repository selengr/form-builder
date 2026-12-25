import type { TabValues } from './PublishSettingsTabValue';

const STORAGE_KEY = 'psya_publish_settings_resume';
const TTL_MS = 30 * 60 * 1000;

type ResumePayload = {
  formId: string;
  tab: TabValues;
  at: number;
};

const VALID_TABS: TabValues[] = ['general', 'individual', 'group', 'mresalat'];

export function savePublishSettingsResume(formId: string | number, tab: TabValues) {
  if (typeof window === 'undefined') return;
  const payload: ResumePayload = {
    formId: String(formId),
    tab,
    at: Date.now(),
  };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function peekPublishSettingsResume(formId: string | number): TabValues | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as ResumePayload;
    if (String(data.formId) !== String(formId)) return null;
    if (!data.at || Date.now() - data.at > TTL_MS) return null;
    if (!VALID_TABS.includes(data.tab)) return null;
    return data.tab;
  } catch {
    return null;
  }
}

export function clearPublishSettingsResume() {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(STORAGE_KEY);
}