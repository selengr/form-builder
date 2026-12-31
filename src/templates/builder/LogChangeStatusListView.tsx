"use client";

import { Box, Chip, Typography } from "@mui/material";
import { IoArrowBack } from "react-icons/io5";

import ReviewLogTypeIcon from "./ReviewLogTypeIcon";
import {
  BuilderLogChangeStatusItem,
  formatLogChangeAtDate,
  getLogChangeMsgTypeMeta,
  getLogChangeStatusLabel,
  sortLogChangeStatusList,
  statusChangeAccent,
} from "./logChangeStatus";

export type LogChangeStatusListDensity = "modal" | "sidebar";

function LogChangeEntry({
  log,
  isLast,
  density,
}: {
  log: BuilderLogChangeStatusItem;
  isLast: boolean;
  density: LogChangeStatusListDensity;
}) {
  const compact = density === "sidebar";
  const meta = getLogChangeMsgTypeMeta(log.msgType);
  const dateLabel = formatLogChangeAtDate(log.atDate);
  const accent = statusChangeAccent(log.newStatus);
  const comment = log.adminReviewsComment?.trim();
  const iconSize = compact ? 20 : 24;
  const titleSize = compact ? 12 : 13;
  const gapBlock = compact ? 1 : 1.25;

  return (
    <Box
      component="article"
      dir="rtl"
      sx={{
        width: "100%",
        pb: isLast ? 0 : compact ? 1.5 : 2,
        ...(compact
          ? {
              pr: 1,
              borderRight: isLast ? "none" : "2px solid #DDE1E6",
            }
          : {}),
      }}
    >
      <Box
        sx={{
          width: "100%",
          boxSizing: "border-box",
          borderRadius: compact ? "14px" : "16px",
          border: "1px solid #DDE1E6",
          bgcolor: "#FAFAFA",
          p: compact ? 1.25 : 2,
          position: "relative",
          textAlign: "right",
        }}
      >
        {dateLabel ? (
          <Chip
            size="small"
            label={dateLabel}
            sx={{
              position: "absolute",
              top: compact ? 8 : 10,
              insetInlineEnd: compact ? 8 : 10,
              height: compact ? 22 : 24,
              fontWeight: 600,
              fontSize: compact ? 10 : 11,
              bgcolor: "#fff",
              border: "1px solid #DDE1E6",
              color: "#525252",
            }}
          />
        ) : null}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            width: "100%",
            gap: gapBlock,
            pt: dateLabel ? (compact ? 2.75 : 3.25) : 0,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: compact ? 0.75 : 1,
              width: "100%",
            }}
          >
            <ReviewLogTypeIcon msgType={log.msgType} size={iconSize} />
            {log.msgType?.toUpperCase() === "CUSTOM_SMS" ? (
              <Typography
                component="span"
                sx={{
                  fontWeight: 700,
                  fontSize: compact ? 11 : 12,
                  color: meta.accent,
                  letterSpacing: 0.4,
                  textTransform: "uppercase",
                  textDecoration: "underline",
                  textUnderlineOffset: 3,
                }}
              >
                {log.msgType}
              </Typography>
            ) : null}
            <Typography
              component="span"
              sx={{ fontWeight: 700, color: "#161616", fontSize: titleSize }}
            >
              تغییر وضعیت
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: 0.5,
              width: "100%",
            }}
          >
            <Chip
              size="small"
              label={getLogChangeStatusLabel(log.lastStatus)}
              sx={{
                fontWeight: 600,
                height: compact ? 24 : undefined,
                fontSize: compact ? 11 : undefined,
                bgcolor: "#F4F4F4",
                border: "1px solid #DDE1E6",
              }}
            />
            <IoArrowBack
              size={compact ? 12 : 14}
              style={{ color: accent, flexShrink: 0 }}
              aria-hidden
            />
            <Chip
              size="small"
              label={getLogChangeStatusLabel(log.newStatus)}
              sx={{
                fontWeight: 700,
                height: compact ? 24 : undefined,
                fontSize: compact ? 11 : undefined,
                bgcolor: `${accent}12`,
                color: accent,
                border: `1px solid ${accent}33`,
              }}
            />
          </Box>

          {comment ? (
            <Box
              sx={{
                width: "100%",
                boxSizing: "border-box",
                p: compact ? 1.25 : 1.5,
                borderRadius: compact ? "10px" : "12px",
                bgcolor: "#fff",
                border: "1px solid #DDE1E6",
                textAlign: "right",
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  fontWeight: 700,
                  color: "#6F6F6F",
                  mb: 0.5,
                  fontSize: compact ? 11 : 12,
                }}
              >
                پیام ادمین
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#393939",
                  lineHeight: 1.6,
                  fontSize: compact ? 12 : 14,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {comment}
              </Typography>
            </Box>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}

export default function LogChangeStatusListView({
  logs,
  density = "modal",
  emptyMessage = "رویدادی ثبت نشده است.",
}: {
  logs: BuilderLogChangeStatusItem[];
  density?: LogChangeStatusListDensity;
  emptyMessage?: string;
}) {
  const sorted = sortLogChangeStatusList(logs);

  if (sorted.length === 0) {
    return (
      <Typography
        variant="body2"
        color="text.secondary"
        textAlign="center"
        sx={{ py: density === "sidebar" ? 1.5 : 2, fontSize: density === "sidebar" ? 12 : 14 }}
      >
        {emptyMessage}
      </Typography>
    );
  }

  return (
    <Box
      dir="rtl"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        width: "100%",
        gap: 0,
      }}
    >
      {sorted.map((log, index) => (
        <LogChangeEntry
          key={log.id}
          log={log}
          isLast={index === sorted.length - 1}
          density={density}
        />
      ))}
    </Box>
  );
}