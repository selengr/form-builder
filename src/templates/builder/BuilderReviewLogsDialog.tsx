"use client";

import { CgClose } from "react-icons/cg";
import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";

import LogChangeStatusListView from "./LogChangeStatusListView";
import type { BuilderLogChangeStatusItem } from "./logChangeStatus";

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
  return (
    <Dialog open={open} onClose={onClose} dir="rtl" sx={dialogSx}>
      <Box
        dir="rtl"
        sx={{ display: "flex", justifyContent: "flex-start", alignItems: "center" }}
      >
        <IconButton aria-label="بستن" onClick={onClose} sx={{ m: 1, mt: 1.5 }}>
          <CgClose color="#404040" size="1.5rem" />
        </IconButton>
      </Box>

      <DialogContent
        dir="rtl"
        sx={{
          px: 3,
          pt: 0,
          pb: 3,
          maxHeight: "min(480px, 62vh)",
          overflowY: "auto",
          direction: "rtl",
          textAlign: "right",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          "&.MuiDialogContent-root": { direction: "rtl" },
        }}
      >
        <Typography
          fontSize="20px"
          fontWeight={700}
          color="#161616"
          textAlign="center"
          sx={{ mb: formName ? 0.5 : 2 }}
        >
          تاریخچه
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

        <LogChangeStatusListView logs={logs} density="modal" />
      </DialogContent>
    </Dialog>
  );
}