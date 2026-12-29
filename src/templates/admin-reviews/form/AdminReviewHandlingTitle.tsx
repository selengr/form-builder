"use client";

import { Box, Typography } from "@mui/material";

export default function AdminReviewHandlingTitle({
  variant = "sidebar",
}: {
  variant?: "sidebar" | "mobile";
}) {
  const isSidebar = variant === "sidebar";

  return (
    <Box width="100%">
      <Typography
        component="p"
        sx={{
          width: "100%",
          fontSize: isSidebar ? "12px" : "13px",
          minHeight: isSidebar ? 40 : 48,
          lineHeight: 1.4,
          color: "#1758BA",
          fontWeight: 400,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          pb: 1,
          borderBottom: "3px solid #1758BA",
          borderRadius: "3px 3px 0 0",
          userSelect: "none",
        }}
      >
        رسیدگی
      </Typography>
    </Box>
  );
}