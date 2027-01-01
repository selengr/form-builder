"use client";

import { memo } from "react";
import type { BuilderLogChangeStatusItem } from "@/templates/builder/logChangeStatus";
import AdminReviewSoloReportHandlingSidebar from "./AdminReviewSoloReportHandlingSidebar";
import AdminReviewSoloReportList from "./AdminReviewSoloReportList";
import AdminReviewSoloReportTopBar from "./AdminReviewSoloReportTopBar";

const AdminReviewSoloReportDesigner = memo(function AdminReviewSoloReportDesigner({
  formBuilderId,
  formName,
  logChangeStatusList,
}: {
  formBuilderId: number;
  formName?: string;
  logChangeStatusList: BuilderLogChangeStatusItem[];
}) {
  return (
    <div className="w-full h-full flex flex-col px-2 lg:px-4 pt-2 min-h-0">
      <AdminReviewSoloReportTopBar formName={formName} />

      <AdminReviewSoloReportHandlingSidebar
        formBuilderId={formBuilderId}
        logChangeStatusList={logChangeStatusList}
      >
        <AdminReviewSoloReportList formBuilderId={formBuilderId} />
      </AdminReviewSoloReportHandlingSidebar>
    </div>
  );
});

export default AdminReviewSoloReportDesigner;