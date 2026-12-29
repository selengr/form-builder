"use client";

import { DndContext } from "@dnd-kit/core";
import { memo } from "react";
import type { DesignerSidebarData } from "@/components/builder/DesignerSidebar";
import AdminReviewDesigner from "./AdminReviewDesigner";

interface AdminReviewFormBuilderProps {
  data: DesignerSidebarData;
}

const AdminReviewFormBuilder = memo(function AdminReviewFormBuilder({
  data,
}: AdminReviewFormBuilderProps) {
  return (
    <DndContext>
      <AdminReviewDesigner data={data} />
    </DndContext>
  );
});

export default AdminReviewFormBuilder;
