"use client";

import LogChangeStatusListView from "@/templates/builder/LogChangeStatusListView";
import {
  BuilderLogChangeStatusItem,
  filterFormLogChangeStatusList,
} from "@/templates/builder/logChangeStatus";

export default function AdminReviewFormHistoryPanel({
  logChangeStatusList,
}: {
  logChangeStatusList: BuilderLogChangeStatusItem[];
}) {
  const formLogs = filterFormLogChangeStatusList(logChangeStatusList);

  return (
    <LogChangeStatusListView
      logs={formLogs}
      density="sidebar"
      emptyMessage="لاگ فرمی ثبت نشده است."
    />
  );
}