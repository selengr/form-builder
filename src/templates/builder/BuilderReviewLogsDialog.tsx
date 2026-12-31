"use client";

import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  Stack,
  Typography,
} from "@mui/material";
import { IoArrowBack } from "react-icons/io5";

import {
  BuilderLogChangeStatusItem,
  formatLogChangeAtDate,
  getLogChangeMsgTypeMeta,
  getLogChangeStatusLabel,
  sortLogChangeStatusList,
  statusChangeAccent,
} from "./logChangeStatus";

function LogChangeEntry({
  log,
  isLast,
}: {
  log: BuilderLogChangeStatusItem;
  isLast: boolean;
}) {
  const meta = getLogChangeMsgTypeMeta(log.msgType);
  const Icon = meta.icon;
  const dateLabel = formatLogChangeAtDate(log.atDate);
  const accent = statusChangeAccent(log.newStatus);
  const comment = log.adminReviewsComment?.trim();

  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.5,
        position: "relative",
        pb: isLast ? 0 : 2.5,
      }}
    >
      <Box
        sx={{
          width: 44,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box
          title={meta.label}
          aria-label={meta.label}
          sx={{
            width: 44,
            height: 44,
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: meta.softBg,
            color: meta.accent,
            border: `2px solid ${meta.accent}22`,
            boxShadow: `0 6px 16px ${meta.accent}18`,
            zIndex: 1,
          }}
        >
          <Icon size={22} />
        </Box>
        {!isLast ? (
          <Box
            sx={{
              flex: 1,
              width: 3,
              mt: 0.75,
              borderRadius: 4,
              bgcolor: "linear-gradient(180deg, #DDE4F0 0%, #EEF2F8 100%)",
              background: "linear-gradient(180deg, #C5D4EA 0%, #E8EEF6 100%)",
              minHeight: 24,
            }}
          />
        ) : null}
      </Box>

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          borderRadius: "18px",
          border: "1px solid #E3E8F0",
          bgcolor: "#FAFBFE",
          p: 2,
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(23, 88, 186, 0.06)",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            right: 0,
            left: 0,
            height: 4,
            background: `linear-gradient(90deg, ${meta.accent}, ${accent})`,
          },
        }}
      >
        {dateLabel ? (
          <Chip
            size="small"
            label={dateLabel}
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
              height: 26,
              fontWeight: 700,
              fontSize: 11,
              bgcolor: "#fff",
              border: "1px solid #E0E6EF",
              color: "#4A5568",
            }}
          />
        ) : null}

        <Stack spacing={1} sx={{ pt: dateLabel ? 3.5 : 0.5 }}>
          {log.msgType?.toUpperCase() === "CUSTOM_SMS" ? (
            <Typography
              component="span"
              sx={{
                fontWeight: 800,
                fontSize: 13,
                color: meta.accent,
                letterSpacing: 0.5,
                textTransform: "uppercase",
                textDecoration: "underline",
                textUnderlineOffset: 4,
              }}
            >
              {log.msgType}
            </Typography>
          ) : null}

          <Typography
            variant="body2"
            sx={{ fontWeight: 700, color: "#1A202C", fontSize: 13 }}
          >
            تغییر وضعیت
          </Typography>

          <Stack
            direction="row"
            flexWrap="wrap"
            alignItems="center"
            gap={0.75}
            sx={{ mt: 0.25 }}
          >
            <Chip
              size="small"
              label={getLogChangeStatusLabel(log.lastStatus)}
              sx={{
                fontWeight: 600,
                bgcolor: "#F1F4F9",
                border: "1px solid #DCE3EE",
              }}
            />
            <IoArrowBack
              size={14}
              style={{ color: accent, flexShrink: 0, transform: "rotate(180deg)" }}
              aria-hidden
            />
            <Chip
              size="small"
              label={getLogChangeStatusLabel(log.newStatus)}
              sx={{
                fontWeight: 700,
                bgcolor: `${accent}14`,
                color: accent,
                border: `1px solid ${accent}44`,
              }}
            />
          </Stack>

          {comment ? (
            <Box
              sx={{
                mt: 1,
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#fff",
                border: "1px dashed #CBD5E1",
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  fontWeight: 800,
                  color: "#64748B",
                  mb: 0.5,
                }}
              >
                پیام ادمین
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#334155",
                  lineHeight: 1.7,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {comment}
              </Typography>
            </Box>
          ) : null}
        </Stack>
      </Box>
    </Box>
  );
}

export default function BuilderReviewLogsDialog({
  open,
  onClose,
  formName,
  logs,
}: {
  open: boolean;
  onClose: () => void;
  formName?: string;
  logs: BuilderLogChangeStatusItem[];
}) {
  const sorted = sortLogChangeStatusList(logs);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      dir="rtl"
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: "22px",
          overflow: "hidden",
          maxHeight: "90vh",
        },
      }}
    >
      <Box
        sx={{
          px: 3,
          pt: 2.5,
          pb: 2,
          background: "linear-gradient(135deg, #1758BA 0%, #2D7CE8 55%, #5B9BF5 100%)",
          color: "#fff",
        }}
      >
        <Typography fontWeight={800} fontSize={18}>
          تاریخچه رسیدگی
        </Typography>
        {formName ? (
          <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.92 }}>
            {formName}
          </Typography>
        ) : null}
      </Box>

      <DialogContent
        sx={{
          px: 2.5,
          py: 2.5,
          maxHeight: "min(440px, 52vh)",
          overflowY: "auto",
        }}
      >
        {sorted.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            sx={{ py: 3 }}
          >
            رویدادی ثبت نشده است.
          </Typography>
        ) : (
          <Stack spacing={0}>
            {sorted.map((log, index) => (
              <LogChangeEntry
                key={log.id}
                log={log}
                isLast={index === sorted.length - 1}
              />
            ))}
          </Stack>
        )}
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pb: 2.5, px: 3, pt: 0 }}>
        <Button
          variant="contained"
          disableElevation
          onClick={onClose}
          fullWidth
          sx={{
            borderRadius: "12px",
            maxWidth: 280,
            fontWeight: 700,
            bgcolor: "#1758BA",
            boxShadow: "none",
            py: 1.1,
          }}
        >
          بستن
        </Button>
      </DialogActions>
    </Dialog>
  );
}