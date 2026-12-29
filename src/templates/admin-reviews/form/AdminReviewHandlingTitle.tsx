"use client";

import { Box, Typography } from "@mui/material";

export default function AdminReviewHandlingTitle({
  variant = "sidebar",
}: {
  variant?: "sidebar" | "mobile";
}) {
  const isSidebar = variant === "sidebar";

  const tabHalfSx = {
    width: "50%",
    flex: "1 1 50%",
    maxWidth: "50%",
    minHeight: isSidebar ? 40 : 48,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    pb: 1,
    fontSize: isSidebar ? "12px" : "13px",
    lineHeight: 1.4,
    color: "#1758BA",
    fontWeight: 400,
    userSelect: "none",
  } as const;

  return (
    <Box
      width="100%"
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "stretch",
        minHeight: isSidebar ? 40 : 48,
      }}
    >
      <Box sx={{ ...tabHalfSx, visibility: "hidden" }} aria-hidden>
        —
      </Box>
      <Typography
        component="p"
        sx={{
          ...tabHalfSx,
          borderBottom: "3px solid #1758BA",
          borderRadius: "3px 3px 0 0",
        }}
      >
        رسیدگی
      </Typography>
    </Box>
  );
}