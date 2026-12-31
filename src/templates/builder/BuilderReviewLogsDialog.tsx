"use client";

import { CgClose } from "react-icons/cg";
import {
  Box,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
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

const dialogSx = {
  overflow: "hidden",
  scrollbarWidth: "none",
  "& .MuiPaper-root": {
    borderRadius: "24px",
    margin: "10px",
    width: "100%",
    maxWidth: "520px",
    overflow: "hidden",
    direction: "rtl",
  },
  "& .MuiDialog-container": {
    backdropFilter: "blur(4px)",
    backgroundColor: "hsl(0deg 0% 100% / 50%)",
  },
} as const;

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
          width: 42,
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
            width: 42,
            height: 42,
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: meta.softBg,
            color: meta.accent,
            zIndex: 1,
          }}
        >
          <Icon size={21} />
        </Box>
        {!isLast ? (
          <Box
            sx={{
              flex: 1,
              width: 2,
              mt: 0.75,
              borderRadius: 4,
              bgcolor: "#DDE1E6",
              minHeight: 20,
            }}
          />
        ) : null}
      </Box>

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          borderRadius: "16px",
          border: "1px solid #DDE1E6",
          bgcolor: "#FAFAFA",
          p: 2,
          position: "relative",
        }}
      >
        {dateLabel ? (
          <Chip
            size="small"
            label={dateLabel}
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              height: 24,
              fontWeight: 600,
              fontSize: 11,
              bgcolor: "#fff",
              border: "1px solid #DDE1E6",
              color: "#525252",
            }}
          />
        ) : null}

        <Stack spacing={1} sx={{ pt: dateLabel ? 3.25 : 0 }}>
          {log.msgType?.toUpperCase() === "CUSTOM_SMS" ? (
            <Typography
              component="span"
              sx={{
                fontWeight: 700,
                fontSize: 12,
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

          <Typography variant="body2" sx={{ fontWeight: 700, color: "#161616", fontSize: 13 }}>
            تغییر وضعیت
          </Typography>

          <Stack direction="row" flexWrap="wrap" alignItems="center" gap={0.75}>
            <Chip
              size="small"
              label={getLogChangeStatusLabel(log.lastStatus)}
              sx={{
                fontWeight: 600,
                bgcolor: "#F4F4F4",
                border: "1px solid #DDE1E6",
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
                bgcolor: `${accent}12`,
                color: accent,
                border: `1px solid ${accent}33`,
              }}
            />
          </Stack>

          {comment ? (
            <Box
              sx={{
                mt: 0.5,
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#fff",
                border: "1px solid #DDE1E6",
              }}
            >
              <Typography
                variant="caption"
                sx={{ display: "block", fontWeight: 700, color: "#6F6F6F", mb: 0.5 }}
              >
                پیام ادمین
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#393939",
                  lineHeight: 1.65,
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
    <Dialog open={open} onClose={onClose} dir="rtl" sx={dialogSx}>
      <Box sx={{ display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
        <IconButton aria-label="بستن" onClick={onClose} sx={{ m: 1, mt: 1.5 }}>
          <CgClose color="#404040" size="1.5rem" />
        </IconButton>
      </Box>

      <DialogContent
        sx={{
          px: 3,
          pt: 0,
          pb: 3,
          maxHeight: "min(480px, 62vh)",
          overflowY: "auto",
        }}
      >
        <Typography
          fontSize="20px"
          fontWeight={700}
          color="#161616"
          textAlign="center"
          sx={{ mb: formName ? 0.5 : 2 }}
        >
          تاریخچه رسیدگی
        </Typography>
        {formName ? (
          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            sx={{ mb: 2.5, fontWeight: 600 }}
          >
            {formName}
          </Typography>
        ) : null}

        {sorted.length === 0 ? (
          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ py: 2 }}>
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
    </Dialog>
  );
}