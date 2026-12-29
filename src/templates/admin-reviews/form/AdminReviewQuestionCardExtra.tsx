"use client";

import { memo, useMemo } from "react";
import useElements from "@/hooks/useElements";
import QuestionMenu from "@/templates/builder/kanban/QuestionPopUpMenu";

const AdminReviewQuestionCardExtra = memo(
  function AdminReviewQuestionCardExtra({
    questionId,
    index,
  }: {
    questionId: number;
    index: number;
  }) {
    const elements = useElements();
    const questionCurrentIndex = useMemo(
      () =>
        elements.findIndex(
          (el: { questionId?: number }) => el.questionId === questionId,
        ),
      [elements, questionId],
    );

    return (
      <QuestionMenu
        index={index}
        questionID={questionId}
        position={questionCurrentIndex}
      />
    );
  },
);

export default AdminReviewQuestionCardExtra;
