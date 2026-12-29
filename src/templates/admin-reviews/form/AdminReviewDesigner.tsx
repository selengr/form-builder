"use client";

import { memo, useCallback, useEffect, useState } from "react";
import CreateFieldDialog from "@/components/builder/CreateFieldDialog";
import type { DesignerSidebarData } from "@/components/builder/DesignerSidebar";
import DesignerSidebar from "@/components/builder/DesignerSidebar";
import useDesigner from "@/hooks/useDesigner";
import LogicBoard from "@/templates/builder/logic/LogicBoard";
import { DesignerTabsNew } from "@/templates/builder/TabComponent";
import AdminReviewFormHandlingPanel from "./AdminReviewFormHandlingPanel";
import AdminReviewFormTopBar from "./AdminReviewFormTopBar";
import AdminReviewKanbanBoard from "./AdminReviewKanbanBoard";

interface AdminReviewDesignerProps {
  data: DesignerSidebarData;
  formBuilderId: number;
}

const AdminReviewDesigner = memo(function AdminReviewDesigner({
  data,
  formBuilderId,
}: AdminReviewDesignerProps) {
  const [selectedTab, setSelectedTab] = useState(1);
  const { formName } = useDesigner();
  const [formTitle, setFormTitle] = useState("");
  const readOnly = true;
  const isQuestionnaireTab = selectedTab === 1;

  const handleTabChange = useCallback((tab: number) => {
    setSelectedTab(tab);
  }, []);

  useEffect(() => {
    if (formName) setFormTitle(formName);
  }, [formName]);

  const noop = useCallback(() => {}, []);

  const renderMainContent = () => {
    if (isQuestionnaireTab) {
      return <AdminReviewKanbanBoard />;
    }
    return (
      <LogicBoard
        disabled={readOnly}
        onEditCalculator={noop}
        onEditCondition={noop}
      />
    );
  };

  return (
    <div className="w-full h-full flex flex-col px-2 lg:px-4 pt-2 min-h-0">
      <CreateFieldDialog />
      <AdminReviewFormTopBar formTitle={formTitle} />

      <div className="lg:hidden shrink-0 px-10">
        <DesignerTabsNew
          variant="mobile"
          value={selectedTab}
          onChange={handleTabChange}
        />
      </div>

      <div className="flex flex-1 min-h-0 gap-3 lg:flex-row flex-col">
        <div
          className="flex-1 min-h-0 overflow-y-auto lg:pr-2 pb-4"
          style={{ scrollbarWidth: "thin" }}
        >
          {renderMainContent()}
        </div>

        <div className="hidden lg:flex flex-col shrink-0">
          <div className="px-10">
            <DesignerTabsNew
              variant="sidebar"
              value={selectedTab}
              onChange={handleTabChange}
            />
          </div>
          <DesignerSidebar
            data={data}
            disabled={readOnly}
            selectedTab={selectedTab}
            onCreateCalculator={noop}
            onCreateCondition={noop}
          />
        </div>
      </div>

      <AdminReviewFormHandlingPanel formBuilderId={formBuilderId} />
    </div>
  );
});

export default AdminReviewDesigner;
