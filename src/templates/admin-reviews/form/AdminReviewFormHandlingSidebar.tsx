"use client";

import type { ReactNode } from "react";
import { BUILDER_SIDEBAR_WIDTH } from "@/constants/builderSidebar";
import AdminReviewFormHandlingCards from "./AdminReviewFormHandlingCards";
import AdminReviewFormHandlingDialog from "./AdminReviewFormHandlingDialog";
import AdminReviewHandlingTitle from "./AdminReviewHandlingTitle";
import { useAdminReviewFormHandling } from "./useAdminReviewFormHandling";

const SIDEBAR_BOX_CLASS =
  "bg-white rounded-[20px] border border-[#DDE1E6] flex flex-col overflow-hidden select-none";

function HandlingSidebarBox({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${SIDEBAR_BOX_CLASS} ${className}`}>
      <div
        className="flex flex-col gap-2 p-2 overflow-y-auto flex-1"
        style={{ scrollbarWidth: "thin" }}
      >
        {children}
      </div>
    </div>
  );
}

export default function AdminReviewFormHandlingSidebar({
  formBuilderId,
  children,
}: {
  formBuilderId: number;
  children: ReactNode;
}) {
  const {
    pending,
    activeAction,
    dialogOpen,
    openDialog,
    closeDialog,
    handleConfirm,
  } = useAdminReviewFormHandling(formBuilderId);

  const cards = (
    <AdminReviewFormHandlingCards pending={pending} onSelect={openDialog} />
  );

  return (
    <>
      <div className="flex flex-1 min-h-0 w-full flex-col lg:flex-row gap-3">
        <div className="lg:hidden shrink-0 w-full flex flex-col gap-2">
          <div className="px-10">
            <AdminReviewHandlingTitle variant="mobile" />
          </div>
          <HandlingSidebarBox className="mx-0">{cards}</HandlingSidebarBox>
        </div>

        <div
          className="flex-1 min-h-0 overflow-y-auto lg:pr-2 pb-4"
          style={{ scrollbarWidth: "thin" }}
        >
          {children}
        </div>

        <div className={`hidden lg:flex flex-col shrink-0 ${BUILDER_SIDEBAR_WIDTH}`}>
          <div className={`${BUILDER_SIDEBAR_WIDTH} sticky top-4 flex flex-col`}>
            <div className="px-10 shrink-0">
              <AdminReviewHandlingTitle variant="sidebar" />
            </div>
            <HandlingSidebarBox>{cards}</HandlingSidebarBox>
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