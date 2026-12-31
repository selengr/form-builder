"use client";

import { DndContext } from "@dnd-kit/core";
import { memo } from "react";
import type { DesignerSidebarData } from "@/components/builder/DesignerSidebar";
import type { BuilderLogChangeStatusItem } from "@/templates/builder/logChangeStatus";
import AdminReviewDesigner from "./AdminReviewDesigner";

interface AdminReviewFormBuilderProps {
  data: DesignerSidebarData;
  formBuilderId: number;
  logChangeStatusList: BuilderLogChangeStatusItem[];
}

const AdminReviewFormBuilder = memo(function AdminReviewFormBuilder({
  data,
  formBuilderId,
  logChangeStatusList,
}: AdminReviewFormBuilderProps) {
  return (
    <DndContext>
      <AdminReviewDesigner
        data={data}
        formBuilderId={formBuilderId}
        logChangeStatusList={logChangeStatusList}
      />
    </DndContext>
  );
});

export default AdminReviewFormBuilder;
