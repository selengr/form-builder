"use client";

import { useEffect } from "react";
import type { DesignerSidebarData } from "@/components/builder/DesignerSidebar";
import useActionDesigner from "@/hooks/useActionDesigner";
import useActionElements from "@/hooks/useActionElements";
import { idGenerator } from "@/lib/idGenerator";
import type { FormElementInstance } from "@/types/FormElements";
import type { BuilderLogChangeStatusItem } from "@/templates/builder/logChangeStatus";
import AdminReviewFormBuilder from "./AdminReviewFormBuilder";

function parseLogChangeStatusList(
  raw: unknown,
): BuilderLogChangeStatusItem[] {
  if (!Array.isArray(raw)) return [];
  return raw as BuilderLogChangeStatusItem[];
}

export default function AdminReviewFormBuilderWrapper({
  data,
  formBuilderId,
}: {
  data: Record<string, unknown>;
  formBuilderId: number;
}) {
  const setElements = useActionElements();
  const {
    setQuestionGroups,
    addStartPage,
    addFinishPage,
    setFormName,
    setFormSetting,
  } = useActionDesigner();

  useEffect(() => {
    if (!data) return;

    const questionGroups = data.questionGroups as
      | { questionGroupId: number; questions: FormElementInstance[] }[]
      | undefined;

    const questionGroupIds =
      questionGroups?.map((g) => g.questionGroupId) || [];
    setQuestionGroups(questionGroupIds);
    setFormSetting(data.formSettingModel);

    const allQuestions = questionGroups?.flatMap((g) => g.questions) || [];
    const cleanedQuestions = allQuestions.map((q: FormElementInstance) => {
      const { questionPropertyList, optionList, spectralPlaceList, ...rest } =
        q;
      return rest;
    });
    setElements(cleanedQuestions);

    if (data.startPageMsg) {
      addStartPage({
        questionId: idGenerator(),
        questionType: "TitleFieldStart",
        startPageMsg: data.startPageMsg,
      } as FormElementInstance);
    }

    const endPageList = data.endPageList as { endPageId: number }[] | undefined;
    if (endPageList && endPageList.length > 0) {
      const endPage = endPageList[0];
      const { endPageId, ...rest } = endPage as { endPageId: number };
      addFinishPage({
        questionId: endPageId,
        questionType: "TitleFieldFinish",
        ...rest,
      } as FormElementInstance);
    }

    setFormName(data.name as string);
  }, [
    data,
    setQuestionGroups,
    setFormSetting,
    setElements,
    addStartPage,
    addFinishPage,
    setFormName,
  ]);

  const logChangeStatusList = parseLogChangeStatusList(data.logChangeStatusList);

  return (
    <AdminReviewFormBuilder
      data={data as DesignerSidebarData}
      formBuilderId={formBuilderId}
      logChangeStatusList={logChangeStatusList}
    />
  );
}
