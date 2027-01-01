import type { IconType } from "react-icons";
import {
  IoDocumentTextOutline,
  IoMailOutline,
  IoStatsChartOutline,
  IoChatbubbleEllipsesOutline,
} from "react-icons/io5";

import { getBuilderCardStatusLabel } from "./builderCardStatus";

export interface BuilderLogChangeStatusAtDate {
  year?: string;
  month?: string;
  day?: string;
}

export interface BuilderLogChangeStatusItem {
  id: number;
  msgType: string;
  lastStatus?: string;
  newStatus?: string;
  adminReviewsComment?: string | null;
  atDate?: BuilderLogChangeStatusAtDate;
}

export type LogChangeMsgTypeMeta = {
  label: string;
  icon: IconType;
  accent: string;
  softBg: string;
};

const DEFAULT_MSG_META: LogChangeMsgTypeMeta = {
  label: "رویداد",
  icon: IoChatbubbleEllipsesOutline,
  accent: "#5C6BC0",
  softBg: "#EEF0FB",
};

export function getLogChangeMsgTypeMeta(msgType: string): LogChangeMsgTypeMeta {
  const key = msgType?.trim().toUpperCase() ?? "";

  switch (key) {
    case "FORM":
      return {
        label: "فرم",
        icon: IoDocumentTextOutline,
        accent: "#1758BA",
        softBg: "#E8F1FC",
      };
    case "INVITATION":
      return {
        label: "دعوتنامه",
        icon: IoMailOutline,
        accent: "#7B1FA2",
        softBg: "#F3E8F8",
      };
    case "SOLO_REPORT":
    case "REPORT":
      return {
        label: "خرده‌گزارش",
        icon: IoStatsChartOutline,
        accent: "#00838F",
        softBg: "#E0F4F6",
      };
    case "CUSTOM_SMS":
    case "SMS":
      return {
        label: msgType,
        icon: IoChatbubbleEllipsesOutline,
        accent: "#E65100",
        softBg: "#FFF3E8",
      };
    default:
      return { ...DEFAULT_MSG_META, label: msgType || DEFAULT_MSG_META.label };
  }
}

export function getLogChangeStatusLabel(status?: string): string {
  if (!status) return "—";
  return getBuilderCardStatusLabel(status);
}

export function formatLogChangeAtDate(at?: BuilderLogChangeStatusAtDate): string | null {
  if (!at?.year) return null;
  const month = String(at.month ?? "").padStart(2, "0");
  const day = String(at.day ?? "").padStart(2, "0");
  return `${at.year}/${month}/${day}`;
}

export function sortLogChangeStatusList(
  list: BuilderLogChangeStatusItem[],
): BuilderLogChangeStatusItem[] {
  return [...list].sort((a, b) => (b.id ?? 0) - (a.id ?? 0));
}

export function hasBuilderReviewLogs(
  list: BuilderLogChangeStatusItem[] | undefined | null,
): boolean {
  return Array.isArray(list) && list.length > 0;
}

export function filterFormLogChangeStatusList(
  list: BuilderLogChangeStatusItem[] | undefined | null,
): BuilderLogChangeStatusItem[] {
  if (!Array.isArray(list)) return [];
  return list.filter((item) => item.msgType?.trim().toUpperCase() === "FORM");
}

export function filterSoloReportLogChangeStatusList(
  list: BuilderLogChangeStatusItem[] | undefined | null,
): BuilderLogChangeStatusItem[] {
  if (!Array.isArray(list)) return [];
  return list.filter((item) => {
    const t = item.msgType?.trim().toUpperCase();
    return t === "SOLO_REPORT" || t === "REPORT";
  });
}

export function statusChangeAccent(newStatus?: string): string {
  switch (newStatus) {
    case "READY_TO_PUBLISH":
      return "#1B7F4B";
    case "NOT_APPROVED":
    case "REJECTED":
      return "#C62828";
    case "REVISION":
      return "#E65100";
    case "ADMIN_PROCESSING":
      return "#5C6BC0";
    default:
      return "#1758BA";
  }
}