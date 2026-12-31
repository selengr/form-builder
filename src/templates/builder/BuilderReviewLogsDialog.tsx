"use client";

import { Button, Dialog, DialogActions, DialogContent, Typography } from "@mui/material";

export default function BuilderReviewLogsDialog({
  open,
  onClose,
  formName,
}: {
  open: boolean;
  onClose: () => void;
  formName?: string;
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      dir="rtl"
      fullWidth
      maxWidth="xs"
      PaperProps={{ sx: { borderRadius: "20px", px: 0.5 } }}
    >
      <DialogContent sx={{ pt: 3, pb: 1, textAlign: "center" }}>
        <Typography fontWeight={800} fontSize={18} gutterBottom>
          لاگ رسیدگی
        </Typography>
        {formName ? (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {formName}
          </Typography>
        ) : null}
        <Typography variant="body1" color="text.secondary" fontWeight={600}>
          Coming soon
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          به زودی
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center", pb: 2.5, px: 3 }}>
        <Button
          variant="contained"
          disableElevation
          onClick={onClose}
          sx={{
            borderRadius: "12px",
            minWidth: 120,
            fontWeight: 700,
            bgcolor: "#1758BA",
            boxShadow: "none",
          }}
        >
          متوجه شدم
        </Button>
      </DialogActions>
    </Dialog>
  );
}