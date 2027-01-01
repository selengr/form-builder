"use client";

import { handlingSoloReportAction } from "@actions/admin-reviews/handlingSoloReportAction";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { AdminReviewSoloReportHandlingAction } from "./adminReviewSoloReportHandling";

export function useAdminReviewSoloReportHandling(formBuilderId: number) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [activeAction, setActiveAction] =
    useState<AdminReviewSoloReportHandlingAction | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const openDialog = useCallback((action: AdminReviewSoloReportHandlingAction) => {
    setActiveAction(action);
    setDialogOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    if (pending) return;
    setDialogOpen(false);
    setActiveAction(null);
  }, [pending]);

  const submit = useCallback(
    async (
      action: AdminReviewSoloReportHandlingAction,
      adminReviewComment: string,
    ) => {
      setPending(true);
      const res = await handlingSoloReportAction({
        formBuilderId,
        statusEnum: action.statusEnum,
        adminReviewComment,
      });
      setPending(false);

      if (!res.success) {
        toast.error(res.message || "خطا در ثبت وضعیت خرده‌گزارش");
        return;
      }

      toast.success(action.successToast);
      setDialogOpen(false);
      setActiveAction(null);
      router.push("/admin-reviews");
    },
    [formBuilderId, router],
  );

  const handleConfirm = useCallback(
    (comment: string) => {
      if (!activeAction) return;
      void submit(activeAction, comment);
    },
    [activeAction, submit],
  );

  return {
    pending,
    activeAction,
    dialogOpen,
    openDialog,
    closeDialog,
    handleConfirm,
  };
}