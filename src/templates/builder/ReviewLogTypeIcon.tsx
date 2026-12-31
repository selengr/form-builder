"use client";

import { Box } from "@mui/material";

import { getLogChangeMsgTypeMeta } from "./logChangeStatus";

type ReviewLogTypeIconProps = {
  msgType: string;
  /** اندازهٔ مربع آیکن (پیش‌فرض مودال) */
  boxSize?: number;
  iconSize?: number;
};

export default function ReviewLogTypeIcon({
  msgType,
  boxSize = 42,
  iconSize = 21,
}: ReviewLogTypeIconProps) {
  const meta = getLogChangeMsgTypeMeta(msgType);
  const Icon = meta.icon;

  return (
    <Box
      component="span"
      title={meta.label}
      aria-hidden
      sx={{
        width: boxSize,
        height: boxSize,
        borderRadius: boxSize <= 32 ? "10px" : "12px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        bgcolor: meta.softBg,
        color: meta.accent,
      }}
    >
      <Icon size={iconSize} />
    </Box>
  );
}