"use client";

import { memo, useMemo } from "react";
import useDesigner from "@/hooks/useDesigner";
import useElements from "@/hooks/useElements";
import AdminReviewQuestionGroup from "./AdminReviewQuestionGroup";

const AdminReviewKanbanBoard = memo(function AdminReviewKanbanBoard() {
  const elements = useElements();
  const { questionGroups } = useDesigner();

  const itemsByGroup = useMemo(() => {
    return elements?.reduce(
      (
        acc: Record<number, typeof elements>,
        question: { questionGroupId?: number },
      ) => {
        const groupId = question.questionGroupId;
        if (groupId == null) return acc;
        if (!acc[groupId]) {
          acc[groupId] = [];
        }
        acc[groupId].push(question);
        return acc;
      },
      {},
    );
  }, [elements]);

  return (
    <div className="flex h-full min-h-0 flex-col w-full gap-4 box-border">
      {questionGroups?.map((group: number) => (
        <AdminReviewQuestionGroup
          key={group}
          group={group}
          questions={itemsByGroup?.[group] ?? []}
        />
      ))}
    </div>
  );
});

export default AdminReviewKanbanBoard;
