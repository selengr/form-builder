"use client";

import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";

export default function ReviewComingSoon({
  title,
  backHref = "/admin-reviews",
}: {
  title: string;
  backHref?: string;
}) {
  return (
    <Box
      dir="rtl"
      sx={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        px: 2,
      }}
    >
      <Typography variant="h6" fontWeight={700} textAlign="center">
        {title}
      </Typography>
      <Typography variant="body1" color="text.secondary" fontWeight={600}>
        Coming soon
      </Typography>
      <Button
        component={Link}
        href={backHref}
        variant="outlined"
        sx={{
          mt: 1,
          borderRadius: "12px",
          borderColor: "#1758BA",
          color: "#1758BA",
          fontWeight: 700,
        }}
      >
        بازگشت به لیست
      </Button>
    </Box>
  );
}
