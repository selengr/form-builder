"use client";

import { memo, useEffect, useState } from "react";
import CreateFieldDialog from "@/components/builder/CreateFieldDialog";
import type { DesignerSidebarData } from "@/components/builder/DesignerSidebar";
import useDesigner from "@/hooks/useDesigner";
import AdminReviewFormHandlingSidebar from "./AdminReviewFormHandlingSidebar";
import AdminReviewFormTopBar from "./AdminReviewFormTopBar";
import AdminReviewKanbanBoard from "./AdminReviewKanbanBoard";

interface AdminReviewDesignerProps {
  data: DesignerSidebarData;
  formBuilderId: number;
}

const AdminReviewDesigner = memo(function AdminReviewDesigner({
  formBuilderId,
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

      <AdminReviewFormHandlingSidebar formBuilderId={formBuilderId}>
        <AdminReviewKanbanBoard />
      </AdminReviewFormHandlingSidebar>
    </div>
  );
});

export default AdminReviewDesigner;