"use client";

import Image from "next/image";
import { memo, useCallback, useMemo } from "react";
import useActionOpenDialog from "@/hooks/useActionOpenDialog";
import useActionQuestionLoading from "@/hooks/useActionQuestionLoading";
import useActionSelectedElement from "@/hooks/useActionSelectedElement";
import useElements from "@/hooks/useElements";
import { AxiosApi } from "@/services/axios/AxiosApi";

const AdminReviewQuestionViewButton = memo(
  function AdminReviewQuestionViewButton({
    questionId,
    index,
  }: {
    questionId: number;
    index: number;
  }) {
    const elements = useElements();
    const setOpenDialog = useActionOpenDialog();
    const setSelectedElement = useActionSelectedElement();
    const setQuestionLoading = useActionQuestionLoading();

    const realPositionInElements = useMemo(
      () =>
        elements.findIndex(
          (el: { questionId?: number }) => el.questionId === questionId,
        ),
      [elements, questionId],
    );

    const openQuestionModal = useCallback(async () => {
      setOpenDialog(true);
      setQuestionLoading(true);
      try {
        const { data } = await AxiosApi.get(
          `/question/admin-find/${questionId}`,
        );
        setQuestionLoading(false);
        setSelectedElement({
          fieldElement: data,
          position: {
            apiPosition: index,
            realPosition: realPositionInElements,
          },
        });
      } catch {
        setOpenDialog(false);
        setQuestionLoading(false);
      }
    }, [
      questionId,
      index,
      realPositionInElements,
      setOpenDialog,
      setQuestionLoading,
      setSelectedElement,
    ]);

    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          void openQuestionModal();
        }}
        className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-[10px] hover:bg-[#F7F7FF] transition-colors z-50"
        aria-label="مشاهده"
        title="مشاهده"
      >
        <Image
          src="/images/home-page/ic_view-eye.svg"
          alt=""
          width={20}
          height={20}
          unoptimized
        />
      </button>
    );
  },
);

export default AdminReviewQuestionViewButton;
