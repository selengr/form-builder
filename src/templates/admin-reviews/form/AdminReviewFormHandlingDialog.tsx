"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import type { AdminReviewFormHandlingAction } from "./adminReviewFormHandling";

export default function AdminReviewFormHandlingDialog({
  open,
  action,
  loading,
  onClose,
  onConfirm,
}: {
  open: boolean;
  action: AdminReviewFormHandlingAction | null;
  loading: boolean;
  onClose: () => void;
  onConfirm: (comment: string) => void;
}) {
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (open) setComment("");
  }, [open]);

  const handleClose = () => {
    if (loading) return;
    setComment("");
    onClose();
  };

  const handleConfirm = () => {
    onConfirm(comment.trim());
  };

  if (!action) return null;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      dir="rtl"
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: "20px", px: 0.5 } }}
    >
      <DialogTitle sx={{ fontWeight: 800, fontSize: 18, pb: 1 }}>
        {action.modalTitle}
      </DialogTitle>
      <DialogContent>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2, lineHeight: 1.7 }}
        >
          در صورت نیاز توضیح خود را برای سازنده فرم بنویسید. ارسال بدون متن هم
          امکان‌پذیر است.
        </Typography>
        <TextField
          fullWidth
          multiline
          minRows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="توضیحات (اختیاری)"
          disabled={loading}
          sx={{
            "& .MuiInputBase-root": {
              borderRadius: "12px",
            },
          }}
        />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button
          variant="outlined"
          onClick={handleClose}
          disabled={loading}
          sx={{
            borderRadius: "12px",
            minWidth: 100,
            borderColor: "#DDE1E6",
            color: "#393939",
          }}
        >
          انصراف
        </Button>
        <Button
          variant="contained"
          disableElevation
          loading={loading}
          onClick={handleConfirm}
          sx={{
            borderRadius: "12px",
            minWidth: 140,
            fontWeight: 700,
            bgcolor: action.accent,
            boxShadow: "none",
            "&:hover": { bgcolor: action.accent, opacity: 0.92 },
          }}
        >
          {action.confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
