"use client";

import { Box, Typography } from "@mui/material";

/** Matches `DesignerTabsNew` sidebar tab: 40% width, aligned like «پرسشنامه». */
const TAB_WIDTH = "40%";

export default function AdminReviewHandlingTitle({
  variant = "sidebar",
}: {
  variant?: "sidebar" | "mobile";
}) {
  const isSidebar = variant === "sidebar";

  return (
    <Box
      width="100%"
      sx={{
        minHeight: isSidebar ? 40 : 48,
      }}
    >
      <Typography
        component="p"
        sx={{
          width: TAB_WIDTH,
          maxWidth: TAB_WIDTH,
          marginLeft: "auto",
          minHeight: isSidebar ? 40 : 48,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          pb: 1,
          fontSize: isSidebar ? "12px" : "13px",
          lineHeight: 1.4,
          color: "#1758BA",
          fontWeight: 400,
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