"use client";

import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { InfoRow } from "@/components/common/infoRow";
import type { UnifiedListGridCardProps } from "@/components/unified-list-grid";
import { formTypePersian } from "@/constants/formDictionaries";
import type { AdminReviewsListItem } from "./types";

const btnBase = {
  height: "42px",
  borderRadius: "12px",
  fontWeight: 700,
  fontSize: { xs: "13px", sm: "14px" },
  flex: { xs: "1 1 100%", sm: "1 1 0" },
  minWidth: { sm: 0 },
  boxShadow: "none",
  whiteSpace: "nowrap",
} as const;

export default function AdminReviewsListCard({
  data,
}: UnifiedListGridCardProps<AdminReviewsListItem>) {
  const router = useRouter();
  const typeLabel = formTypePersian[data.type] ?? data.type;
  const base = `/admin-reviews/${data.id}`;

  return (
    <div
      dir="rtl"
      className="flex flex-col gap-3 w-full rounded-2xl border border-[#DDE1E6] bg-white p-5 shadow-sm"
    >
      <InfoRow label="نام" value={data.name} bold />
      <InfoRow label="نوع" value={typeLabel} bold />

      <div className="mt-1 grid grid-cols-1 sm:grid-cols-3 gap-2 w-full">
        <Button
          type="button"
          variant="contained"
          disableElevation
          onClick={() => router.push(`${base}/form`)}
          sx={{
            ...btnBase,
            bgcolor: "#1758BA",
            color: "#fff",
            "&.MuiButtonBase-root:hover": {
              bgcolor: "#0F4C8A",
              boxShadow: "none",
            },
          }}
        >
          رسیدگی به فرم
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={() => router.push(`${base}/report`)}
          sx={{
            ...btnBase,
            color: "#0D7A6E",
            borderColor: "#2CDFC9",
            bgcolor: "rgba(44, 223, 201, 0.06)",
            "&:hover": {
              borderColor: "#1FB8A8",
              bgcolor: "rgba(44, 223, 201, 0.12)",
            },
          }}
        >
          خرده‌گزارش
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={() => router.push(`${base}/invitation`)}
          sx={{
            ...btnBase,
            color: "#6B4FA0",
            borderColor: "#C4B5FD",
            bgcolor: "rgba(139, 92, 246, 0.06)",
            "&:hover": {
              borderColor: "#A78BFA",
              bgcolor: "rgba(139, 92, 246, 0.1)",
            },
          }}
        >
          دعوتنامه
        </Button>
      </div>
    </div>
  );
}
