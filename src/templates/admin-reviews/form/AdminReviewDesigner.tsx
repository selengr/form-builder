"use client";

import { memo, useEffect, useState } from "react";
import CreateFieldDialog from "@/components/builder/CreateFieldDialog";
import type { DesignerSidebarData } from "@/components/builder/DesignerSidebar";
import useDesigner from "@/hooks/useDesigner";
import type { BuilderLogChangeStatusItem } from "@/templates/builder/logChangeStatus";
import AdminReviewFormHandlingSidebar from "./AdminReviewFormHandlingSidebar";
import AdminReviewFormTopBar from "./AdminReviewFormTopBar";
import AdminReviewKanbanBoard from "./AdminReviewKanbanBoard";

interface AdminReviewDesignerProps {
  data: DesignerSidebarData;
  formBuilderId: number;
  logChangeStatusList: BuilderLogChangeStatusItem[];
}

const AdminReviewDesigner = memo(function AdminReviewDesigner({
  formBuilderId,
  logChangeStatusList,
}: AdminReviewDesignerProps) {
  const { formName } = useDesigner();
  const [formTitle, setFormTitle] = useState("");

  useEffect(() => {
    if (formName) setFormTitle(formName);
  }, [formName]);

  return (
    <div className="w-full h-full flex flex-col px-2 lg:px-4 pt-2 min-h-0">
      <CreateFieldDialog />
      <AdminReviewFormTopBar formTitle={formTitle} />

      <AdminReviewFormHandlingSidebar
        formBuilderId={formBuilderId}
        logChangeStatusList={logChangeStatusList}
      >
        <AdminReviewKanbanBoard />
      </AdminReviewFormHandlingSidebar>
    </div>
  );
});

export default AdminReviewDesigner;