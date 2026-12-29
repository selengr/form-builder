"use client";

import { Button, Typography } from "@mui/material";
import Link from "next/link";

export default function AdminReviewFormError({
  message,
}: {
  message?: string;
}) {
  return (
    <div
      dir="rtl"
      className="flex flex-col items-center justify-center gap-4 min-h-[50vh] p-6"
    >
      <Typography fontWeight={700}>{message || "خطا در دریافت فرم"}</Typography>
      <Button
        component={Link}
        href="/admin-reviews"
        variant="outlined"
        sx={{
          borderRadius: "12px",
          borderColor: "#1758BA",
          color: "#1758BA",
          fontWeight: 700,
        }}
      >
        بازگشت به لیست رسیدگی
      </Button>
    </div>
  );
}
