"use client";

import { IoCheckmarkCircle, IoRefreshCircle } from "react-icons/io5";
import {
  ADMIN_REVIEW_SOLO_REPORT_HANDLING_ACTIONS,
  type AdminReviewSoloReportHandlingAction,
} from "./adminReviewSoloReportHandling";

const ICONS = {
  accept: IoCheckmarkCircle,
  revision: IoRefreshCircle,
} as const;

export default function AdminReviewSoloReportHandlingCards({
  pending,
  onSelect,
}: {
  pending: boolean;
  onSelect: (action: AdminReviewSoloReportHandlingAction) => void;
}) {
  return (
    <div dir="rtl" className="flex flex-col gap-2 w-full">
      {ADMIN_REVIEW_SOLO_REPORT_HANDLING_ACTIONS.map((action) => {
        const Icon = ICONS[action.iconKey];
        return (
          <button
            key={action.statusEnum}
            type="button"
            disabled={pending}
            onClick={() => onSelect(action)}
            className="w-full flex items-center gap-3 h-[52px] rounded-xl px-2 flex-row-reverse border shadow-sm text-right transition-colors hover:brightness-[0.98] disabled:opacity-60"
            style={{
              backgroundColor: action.softBg,
              borderColor: action.borderColor,
            }}
          >
            <span
              className="bg-white rounded-[10px] h-9 w-9 flex justify-center items-center shrink-0"
              style={{ color: action.accent }}
            >
              <Icon size={22} />
            </span>
            <p
              className="text-right pr-1 text-[13px] md:text-sm font-semibold flex-1"
              style={{ color: action.accent }}
            >
              {action.label}
            </p>
          </button>
        );
      })}
    </div>
  );
}