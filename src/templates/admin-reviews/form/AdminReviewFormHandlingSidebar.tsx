"use client";

import { useState, type ReactNode } from "react";
import { BUILDER_SIDEBAR_WIDTH } from "@/constants/builderSidebar";
import type { BuilderLogChangeStatusItem } from "@/templates/builder/logChangeStatus";
import AdminReviewFormHandlingCards from "./AdminReviewFormHandlingCards";
import AdminReviewFormHandlingDialog from "./AdminReviewFormHandlingDialog";
import AdminReviewFormHistoryPanel from "./AdminReviewFormHistoryPanel";
import AdminReviewSidebarTabs from "./AdminReviewSidebarTabs";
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
        className="flex flex-col gap-2 p-2 overflow-y-auto flex-1 max-h-[min(70vh,520px)]"
        style={{ scrollbarWidth: "thin" }}
      >
        {children}
      </div>
    </div>
  );
}

export default function AdminReviewFormHandlingSidebar({
  formBuilderId,
  logChangeStatusList,
  children,
}: {
  formBuilderId: number;
  logChangeStatusList: BuilderLogChangeStatusItem[];
  children: ReactNode;
}) {
  const [sidebarTab, setSidebarTab] = useState(0);

  const {
    pending,
    activeAction,
    dialogOpen,
    openDialog,
    closeDialog,
    handleConfirm,
  } = useAdminReviewFormHandling(formBuilderId);

  const sidebarBody =
    sidebarTab === 0 ? (
      <AdminReviewFormHandlingCards pending={pending} onSelect={openDialog} />
    ) : (
      <AdminReviewFormHistoryPanel logChangeStatusList={logChangeStatusList} />
    );

  return (
    <>
      <div className="flex flex-1 min-h-0 w-full flex-col lg:flex-row gap-3">
        <div className="lg:hidden shrink-0 w-full flex flex-col gap-2">
          <div className="px-10">
            <AdminReviewSidebarTabs
              variant="mobile"
              value={sidebarTab}
              onChange={setSidebarTab}
            />
          </div>
          <HandlingSidebarBox className="mx-0">{sidebarBody}</HandlingSidebarBox>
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
              <AdminReviewSidebarTabs
                variant="sidebar"
                value={sidebarTab}
                onChange={setSidebarTab}
              />
            </div>
            <HandlingSidebarBox>{sidebarBody}</HandlingSidebarBox>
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