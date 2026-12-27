"use client";

import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { InfoRow } from "@/components/common/infoRow";
import type { UnifiedListGridCardProps } from "@/components/unified-list-grid";
import { formTypePersian } from "@/constants/formDictionaries";
import type { AdminReviewsListItem } from "./types";

const primaryBtnSx = {
  height: "40px",
  borderRadius: "12px",
  bgcolor: "#1758BA",
  fontWeight: 700,
  fontSize: "14px",
  flex: { xs: "1 1 100%", sm: "1 1 auto" },
  minWidth: { sm: 0 },
  boxShadow: "none",
  "&.MuiButtonBase-root:hover": { bgcolor: "#0F4C8A", boxShadow: "none" },
} as const;

const outlinedBtnSx = {
  height: "40px",
  borderRadius: "12px",
  fontWeight: 700,
  fontSize: "14px",
  flex: { xs: "1 1 100%", sm: "1 1 auto" },
  minWidth: { sm: 0 },
  color: "#1758BA",
  borderColor: "#1758BA",
  boxShadow: "none",
  "&:hover": { borderColor: "#0F4C8A", bgcolor: "rgba(23, 88, 186, 0.04)" },
} as const;

export default function AdminReviewsListCard({
  data,
}: UnifiedListGridCardProps<AdminReviewsListItem>) {
  const router = useRouter();
  const typeLabel = formTypePersian[data.type] ?? data.type;

  return (
    <div
      dir="rtl"
      className="flex flex-col gap-3 w-full rounded-2xl border border-[#DDE1E6] bg-white p-5 shadow-sm"
    >
      <InfoRow label="نام" value={data.name} bold />
      <InfoRow label="نوع" value={typeLabel} bold />

      <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button
          type="button"
          variant="contained"
          disableElevation
          onClick={() => router.push(`/admin-reviews/${data.id}/form`)}
          sx={primaryBtnSx}
        >
          رسیدگی به فرم
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={() => router.push(`/admin-reviews/${data.id}/report`)}
          sx={outlinedBtnSx}
        >
          رسیدگی به گزارش
        </Button>
      </div>
    </div>
  );
}
