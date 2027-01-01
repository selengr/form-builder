"use client";

import LogChangeStatusListView from "@/templates/builder/LogChangeStatusListView";
import {
  BuilderLogChangeStatusItem,
  filterSoloReportLogChangeStatusList,
} from "@/templates/builder/logChangeStatus";

export default function AdminReviewSoloReportHistoryPanel({
  logChangeStatusList,
}: {
  logChangeStatusList: BuilderLogChangeStatusItem[];
}) {
  const soloLogs = filterSoloReportLogChangeStatusList(logChangeStatusList);

  return (
    <LogChangeStatusListView
      logs={soloLogs}
      density="sidebar"
      emptyMessage="لاگ خرده‌گزارش ثبت نشده است."
    />
  );
}