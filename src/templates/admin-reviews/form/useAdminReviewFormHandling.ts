"use client";

import { handlingFormStatusAction } from "@actions/admin-reviews/handlingFormStatusAction";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { AdminReviewFormHandlingAction } from "./adminReviewFormHandling";
import type { AdminReviewFormHandlingStatusEnum } from "./adminReviewFormHandling";

export function useAdminReviewFormHandling(formBuilderId: number) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [activeAction, setActiveAction] =
    useState<AdminReviewFormHandlingAction | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const openDialog = useCallback((action: AdminReviewFormHandlingAction) => {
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
      statusEnum: AdminReviewFormHandlingStatusEnum,
      adminReviewComment: string,
    ) => {
      setPending(true);
      const res = await handlingFormStatusAction({
        formBuilderId,
        statusEnum,
        adminReviewComment,
      });
      setPending(false);

      if (!res.success) {
        toast.error(res.message || "خطا در ثبت وضعیت فرم");
        return;
      }

      toast.success("وضعیت فرم با موفقیت ثبت شد.");
      setDialogOpen(false);
      setActiveAction(null);
      router.push("/admin-reviews");
    },
    [formBuilderId, router],
  );

  const handleConfirm = useCallback(
    (comment: string) => {
      if (!activeAction) return;
      void submit(activeAction.statusEnum, comment);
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