"use client";

import { useState, type ReactNode } from "react";
import { BUILDER_SIDEBAR_WIDTH } from "@/constants/builderSidebar";
import type { BuilderLogChangeStatusItem } from "@/templates/builder/logChangeStatus";
import AdminReviewSidebarTabs from "../form/AdminReviewSidebarTabs";
import AdminReviewSoloReportHandlingCards from "./AdminReviewSoloReportHandlingCards";
import AdminReviewSoloReportHandlingDialog from "./AdminReviewSoloReportHandlingDialog";
import AdminReviewSoloReportHistoryPanel from "./AdminReviewSoloReportHistoryPanel";
import { useAdminReviewSoloReportHandling } from "./useAdminReviewSoloReportHandling";

const SIDEBAR_BOX_CLASS =
  "bg-white rounded-[20px] border border-[#DDE1E6] flex flex-col overflow-hidden select-none";

function SidebarBox({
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

export default function AdminReviewSoloReportHandlingSidebar({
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
  } = useAdminReviewSoloReportHandling(formBuilderId);

  const sidebarBody =
    sidebarTab === 0 ? (
      <AdminReviewSoloReportHandlingCards pending={pending} onSelect={openDialog} />
    ) : (
      <AdminReviewSoloReportHistoryPanel logChangeStatusList={logChangeStatusList} />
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
          <SidebarBox className="mx-0">{sidebarBody}</SidebarBox>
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
            <SidebarBox>{sidebarBody}</SidebarBox>
          </div>
        </div>
      </div>

      <AdminReviewSoloReportHandlingDialog
        open={dialogOpen}
        action={activeAction}
        loading={pending}
        onClose={closeDialog}
        onConfirm={handleConfirm}
      />
    </>
  );
}