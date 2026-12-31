"use client";

import { Box, Tab, Tabs } from "@mui/material";

interface AdminReviewSidebarTabsProps {
  value: number;
  onChange: (value: number) => void;
  variant?: "sidebar" | "mobile";
}

export default function AdminReviewSidebarTabs({
  value,
  onChange,
  variant = "sidebar",
}: AdminReviewSidebarTabsProps) {
  const isSidebar = variant === "sidebar";

  return (
    <Box width="100%">
      <Tabs
        value={value}
        onChange={(_, newValue) => onChange(newValue)}
        TabIndicatorProps={{
          style: { backgroundColor: "#1758BA" },
        }}
        sx={{
          "&.MuiTabs-root": {
            width: "100%",
            minHeight: isSidebar ? 40 : 48,
          },
          "& .MuiTabs-indicator": {
            height: "3px",
            borderRadius: "3px 3px 0 0",
          },
          "& .MuiTab-root": {
            fontSize: isSidebar ? "12px" : "13px",
            minHeight: isSidebar ? 40 : 48,
            color: "#9EA3AC",
            fontWeight: 400,
            paddingBottom: 1,
            width: "50%",
            maxWidth: "50%",
            flex: "1 1 50%",
          },
          "& .Mui-selected": {
            color: "#1758BA !important",
            fontWeight: 400,
          },
          "& .MuiTabs-flexContainer": {
            display: "flex",
            flexDirection: "row-reverse",
            justifyContent: "space-between",
            width: "100%",
          },
        }}
      >
        <Tab label="رسیدگی" disableRipple />
        <Tab label="تاریخچه" disableRipple />
      </Tabs>
    </Box>
  );
}