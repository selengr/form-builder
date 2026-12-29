"use client";

import { Box, IconButton, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import useDesigner from "@/hooks/useDesigner";

const ADMIN_REVIEWS_LIST_PATH = "/admin-reviews";

export default function AdminReviewFormTopBar({
  formTitle,
}: {
  formTitle?: string;
}) {
  const router = useRouter();
  const { formName } = useDesigner();
  const title = formTitle || formName || "رسیدگی به فرم";

  return (
    <Box
      sx={{
        width: "100%",
        flexShrink: 0,
        pb: 1,
      }}
    >
      <Box
        className="relative flex h-[52px] w-full items-center justify-center rounded-lg bg-[#F7F7FF] px-2"
        dir="rtl"
      >
        <IconButton
          sx={{ position: "absolute", left: "8px" }}
          onClick={() => router.push(ADMIN_REVIEWS_LIST_PATH)}
          aria-label="بازگشت"
        >
          <MdOutlineKeyboardArrowRight color="#292D32" size={22} />
        </IconButton>
        <Typography
          fontSize={16}
          fontWeight={700}
          color="#161616"
          className="truncate px-12"
        >
          {title}
        </Typography>
      </Box>
    </Box>
  );
}
