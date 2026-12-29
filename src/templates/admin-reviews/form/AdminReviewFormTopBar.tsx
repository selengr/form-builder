"use client";

import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import useDesigner from "@/hooks/useDesigner";

const ADMIN_REVIEWS_LIST_PATH = "/admin-reviews";

const backButtonSx = {
  backgroundColor: "#1758BA",
  fontWeight: 500,
  fontSize: 14,
  borderRadius: "12px",
  height: { xs: 32, lg: 32 },
  minWidth: { xs: 125, lg: 132 },
  boxShadow: "none",
  "&:hover": { backgroundColor: "#134a9e" },
} as const;

export default function AdminReviewFormTopBar({
  formTitle,
}: {
  formTitle?: string;
}) {
  const router = useRouter();
  const { formName } = useDesigner();
  const title = formTitle || formName || "رسیدگی به فرم";

  const handleBack = () => {
    router.push(ADMIN_REVIEWS_LIST_PATH);
  };

  return (
    <>
      <div
        dir="rtl"
        className="hidden lg:flex items-center justify-between w-full px-1 pb-3 pr-5 pt-1 shrink-0"
      >
        <h1 className="text-[16px] font-bold text-[#161616] truncate max-w-[325px]">
          {title}
        </h1>
        <Button
          type="button"
          variant="contained"
          disableElevation
          onClick={handleBack}
          sx={backButtonSx}
        >
          بازگشت
        </Button>
      </div>

      <div
        dir="rtl"
        className="flex lg:hidden items-center justify-between w-full px-1 pb-3 shrink-0 relative"
      >
        <h1 className="absolute left-1/2 -translate-x-1/2 text-[16px] font-bold text-[#2A2A2A] truncate max-w-[50%] text-center">
          {title}
        </h1>
        <div className="flex-1" />
        <Button
          type="button"
          variant="contained"
          disableElevation
          onClick={handleBack}
          sx={backButtonSx}
        >
          بازگشت
        </Button>
      </div>
    </>
  );
}