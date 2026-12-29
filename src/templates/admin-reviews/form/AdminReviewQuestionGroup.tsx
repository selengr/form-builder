"use client";

import { memo, useMemo } from "react";
import { QuestionCardContent } from "@/templates/builder/kanban/QuestionCard";
import type { FormElementInstance } from "@/types/FormElements";
import AdminReviewQuestionCardExtra from "./AdminReviewQuestionCardExtra";

type Props = {
  group: number;
  questions: FormElementInstance[];
};

const AdminReviewQuestionGroup = memo(function AdminReviewQuestionGroup({
  group,
  questions = [],
}: Props) {
  const safeQuestions = Array.isArray(questions) ? questions : [];

  const sortedQuestions = useMemo(
    () =>
      [...safeQuestions].sort((a, b) => (a.position ?? 0) - (b.position ?? 0)),
    [safeQuestions],
  );

  return (
    <div
      dir="rtl"
      className="flex flex-col w-full h-full min-h-0 rounded-2xl border border-[#DDE1E6] bg-[#F8FAFC] overflow-hidden"
      data-group-id={group}
    >
      <div className="flex flex-col gap-3 p-3 md:p-4 overflow-y-auto min-h-0">
        {sortedQuestions.map((question, index) => (
          <div key={question.questionId} className="relative w-full">
            <QuestionCardContent
              question={question}
              index={index}
              showActions={false}
            />
            <AdminReviewQuestionCardExtra
              questionId={question.questionId}
              index={index}
            />
          </div>
        ))}
      </div>
    </div>
  );
});

export default AdminReviewQuestionGroup;
