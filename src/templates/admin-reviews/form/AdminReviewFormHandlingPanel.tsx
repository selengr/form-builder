"use client";

import { handlingFormStatusAction } from "@actions/admin-reviews/handlingFormStatusAction";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import {
  IoCheckmarkCircle,
  IoCloseCircle,
  IoRefreshCircle,
} from "react-icons/io5";
import { toast } from "sonner";
import AdminReviewFormHandlingDialog from "./AdminReviewFormHandlingDialog";
import {
  ADMIN_REVIEW_FORM_HANDLING_ACTIONS,
  type AdminReviewFormHandlingAction,
  type AdminReviewFormHandlingStatusEnum,
} from "./adminReviewFormHandling";

const ICONS = {
  accept: IoCheckmarkCircle,
  reject: IoCloseCircle,
  revision: IoRefreshCircle,
} as const;

export default function AdminReviewFormHandlingPanel({
  formBuilderId,
}: {
  formBuilderId: number;
}) {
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

  return (
    <>
      <div
        dir="rtl"
        className="shrink-0 w-full border-t border-[#E8E8E8] bg-white pt-3 pb-4 px-2 lg:px-4"
      >
        <div className="rounded-2xl border border-[#DDE1E6] bg-[#F8FAFC] p-3 md:p-4">
          <p className="text-[13px] font-bold text-[#6F6F6F] mb-3 px-1">
            تصمیم رسیدگی به فرم
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {ADMIN_REVIEW_FORM_HANDLING_ACTIONS.map((action) => {
              const Icon = ICONS[action.iconKey];
              return (
                <button
                  key={action.statusEnum}
                  type="button"
                  disabled={pending}
                  onClick={() => openDialog(action)}
                  className="group flex items-center gap-3 rounded-xl border-2 px-3 py-3 text-right transition-all hover:shadow-md disabled:opacity-60"
                  style={{
                    backgroundColor: action.softBg,
                    borderColor: action.borderColor,
                  }}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm"
                    style={{ color: action.accent }}
                  >
                    <Icon size={26} />
                  </span>
                  <span className="flex flex-col gap-0.5 min-w-0">
                    <span
                      className="text-[15px] font-extrabold leading-tight"
                      style={{ color: action.accent }}
                    >
                      {action.label}
                    </span>
                    <span className="text-[11px] font-medium text-[#6F6F6F] truncate">
                      ثبت {action.label.toLowerCase()} فرم
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AdminReviewFormHandlingDialog
        open={dialogOpen}
        action={activeAction}
        loading={pending}
        onClose={closeDialog}
        onConfirm={handleConfirm}
      />
    </>
  );
}
