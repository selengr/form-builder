"use client";

import { DndContext } from "@dnd-kit/core";
import { memo } from "react";
import type { DesignerSidebarData } from "@/components/builder/DesignerSidebar";
import AdminReviewDesigner from "./AdminReviewDesigner";

interface AdminReviewFormBuilderProps {
  data: DesignerSidebarData;
  formBuilderId: number;
}

const AdminReviewFormBuilder = memo(function AdminReviewFormBuilder({
  data,
  formBuilderId,
}: AdminReviewFormBuilderProps) {
  return (
    <DndContext>
      <AdminReviewDesigner data={data} formBuilderId={formBuilderId} />
    </DndContext>
  );
});

export default AdminReviewFormBuilder;
