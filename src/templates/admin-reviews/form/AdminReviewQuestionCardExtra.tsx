"use client";

import { memo } from "react";
import AdminReviewQuestionViewButton from "./AdminReviewQuestionViewButton";

const AdminReviewQuestionCardExtra = memo(
  function AdminReviewQuestionCardExtra({
    questionId,
    index,
  }: {
    questionId: number;
    index: number;
  }) {
    return (
      <AdminReviewQuestionViewButton questionId={questionId} index={index} />
    );
  },
);

export default AdminReviewQuestionCardExtra;
