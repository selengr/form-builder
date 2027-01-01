'use client';

import { useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import useDesigner from '@/hooks/useDesigner';
import { usePublishForm } from '@/app/(builder)/builder/_hook/usePublishForm';
import { builderFormIsEditable } from '@/templates/builder/builderCardStatus';

interface UseBuilderPublishOptions {
  isSurvey?: boolean;
  isPackaging?: boolean;
}

export function useBuilderPublish(data?: { typeEnum?: string }) {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const pid = searchParams.get('pid');
  const [openConfirm, setOpenConfirm] = useState(false);
  const { formSetting } = useDesigner();

  const IsSurvey = data?.typeEnum === 'SURVEY';
  const IsPackaging = data?.typeEnum === 'PACKAGING' || data?.typeEnum === "PACKAGING_REQUEST";
  const IsDataCollection = data?.typeEnum === 'DATA_COLLECTION';
  const formIdToUse = IsPackaging && pid ? pid : id;

  const publishMutation = usePublishForm({
    formId: formIdToUse,
    IsSurvey: Boolean(IsSurvey),
    IsPackaging: Boolean(pid),
  });

  const confirmPublish = () => {
    publishMutation.mutate(undefined, {
      onSuccess: () => {
        setOpenConfirm(false);
      },
    });
  };

  const handlePublish = () => setOpenConfirm(true);

  const canPublish = builderFormIsEditable(formSetting.formStatus);

  const isPublishDisabled = publishMutation.isPending || !canPublish;

  const publishLabel = canPublish ? 'ثبت نهایی' : 'منتشر شده';

  return {
    openConfirm,
    setOpenConfirm,
    confirmPublish,
    handlePublish,
    isPublishDisabled,
    isPublishing: publishMutation.isPending,
    publishLabel,
    IsDataCollection,
  };
}
