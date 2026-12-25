'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import { Box } from '@mui/material';
import { toast } from 'sonner';
import FormProvider from '../hook-form';
import { mresalatMethodCountAction } from '@actions/publish/mresalatMethodCount';
import { mresalatMethodAddCartAction } from '@actions/publish/mresalatMethodAddCart';
import {
  buildMresalatAddCartPayload,
  buildMresalatMethodCountPayload,
  defaultMresalatSelectedCount,
  hasMresalatActiveFilter,
  isMresalatDateRangeInvalid,
  type MresalatMethodCountPayload,
} from './buildMresalatMethodCountPayload';
import { parseMresalatFilteredCount } from './parseMresalatFilteredCount';
import MresalatFilterFields from './MresalatFilterFields';
import MresalatReviewPanel from './MresalatReviewPanel';
import MresalatSettingsFooter from './MresalatSettingsFooter';
import { mresalatPropertiesSchema, type MresalatFormData } from './mresalatFormSchema';
import { useMresalatProfileCombos } from './useMresalatProfileCombos';
import { savePublishSettingsResume } from '../PublishSettingsDialog/publishSettingsResume';

function MresalatUsersSettings({
  handleOpen,
  formId,
  formData,
}: {
  handleOpen: () => void;
  formId: string | number;
  formData?: MresalatFormData;
}) {
  const { push } = useRouter();
  const methods = useForm({
    resolver: zodResolver(mresalatPropertiesSchema),
    mode: 'onChange',
    defaultValues: {
      city: '',
      education: '',
      startDate: '',
      endDate: '',
      gender: '',
      job: '',
      maritalStatus: '',
      showReportForResponder: false,
    },
  });

  const { reset, getValues, setValue, formState: { isSubmitting } } = methods;
  const [isShowReportForResponder, setIsShowReportForResponder] = useState(false);
  const [openShowReportForResponderDialog, setOpenShowReportForResponderDialog] = useState(false);
  const [cityIds, setCityIds] = useState<string[]>([]);
  const [filtersLocked, setFiltersLocked] = useState(false);
  const [filteredCount, setFilteredCount] = useState<number | null>(null);
  const [selectedCount, setSelectedCount] = useState(0);
  const [countLoading, setCountLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [sliderAdjusted, setSliderAdjusted] = useState(false);
  const [zeroCountMessage, setZeroCountMessage] = useState<string | null>(null);
  const [lockedCountPayload, setLockedCountPayload] = useState<MresalatMethodCountPayload | null>(null);

  const education = useWatch({ control: methods.control, name: 'education' });
  const gender = useWatch({ control: methods.control, name: 'gender' });
  const job = useWatch({ control: methods.control, name: 'job' });
  const maritalStatus = useWatch({ control: methods.control, name: 'maritalStatus' });
  const startDate = useWatch({ control: methods.control, name: 'startDate' });
  const endDate = useWatch({ control: methods.control, name: 'endDate' });

  const { educationOptions, jobOptions, educationLoading, jobLoading } = useMresalatProfileCombos();

  const filterValues = useMemo(
    () => ({
      cityIds,
      education,
      gender,
      job,
      maritalStatus,
      startDate,
      endDate,
    }),
    [cityIds, education, gender, job, maritalStatus, startDate, endDate],
  );

  const hasActiveFilter = useMemo(() => hasMresalatActiveFilter(filterValues), [filterValues]);
  const dateRangeInvalid = useMemo(() => isMresalatDateRangeInvalid(startDate, endDate), [startDate, endDate]);

  const sliderMarks = useMemo(() => {
    if (filteredCount == null) return [];
    return [
      { value: 0, label: '0' },
      { value: filteredCount, label: String(filteredCount) },
    ];
  }, [filteredCount]);

  const showSliderBlock = filteredCount != null && filteredCount > 0 && filtersLocked;
  const reviewResultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!zeroCountMessage && !showSliderBlock) return;
    const frame = requestAnimationFrame(() => {
      reviewResultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [zeroCountMessage, showSliderBlock]);

  const canAddToCart = Boolean(
    filtersLocked && lockedCountPayload && filteredCount && filteredCount > 0 && sliderAdjusted && selectedCount > 0,
  );

  const resetReviewState = () => {
    setFiltersLocked(false);
    setFilteredCount(null);
    setSelectedCount(0);
    setSliderAdjusted(false);
    setZeroCountMessage(null);
    setLockedCountPayload(null);
  };

  const handleReview = async () => {
    const payload = buildMresalatMethodCountPayload({
      formId,
      ...filterValues,
    });

    if (!payload) {
      toast.error('شناسه فرم معتبر نیست');
      return;
    }

    setZeroCountMessage(null);
    setCountLoading(true);
    const result = await mresalatMethodCountAction(payload);
    setCountLoading(false);

    if (!result.success) {
      toast.error(result.message || 'شمارش اعضا انجام نشد');
      return;
    }

    const count = parseMresalatFilteredCount(result.data);
    if (count == null) {
      toast.error('پاسخ سرور شامل filteredCount نیست');
      return;
    }

    if (count === 0) {
      setZeroCountMessage('با توجه به ویژگی‌های انتخاب‌شده، تعداد عضو کافی وجود ندارد.');
      return;
    }

    setFilteredCount(count);
    setSelectedCount(defaultMresalatSelectedCount(count));
    setSliderAdjusted(false);
    setLockedCountPayload(payload);
    setFiltersLocked(true);
  };

  const handleAddToCart = async () => {
    if (!lockedCountPayload || !canAddToCart) return;

    if (selectedCount <= 0) {
      toast.error('تعداد انتخاب‌شده باید بیشتر از صفر باشد');
      return;
    }

    const showReportForResponder = getValues('showReportForResponder');
    const cartBody = buildMresalatAddCartPayload(lockedCountPayload, selectedCount, showReportForResponder);
    setCartLoading(true);
    const result = await mresalatMethodAddCartAction(cartBody);
    setCartLoading(false);

    if (!result.success) {
      toast.error(result.message || 'افزودن به سبد خرید انجام نشد');
      return;
    }

    toast.success('با موفقیت به سبد خرید افزوده شد.', {
      className: 'max-w-[300px]',
      duration: 6000,
      action: {
        label: 'مشاهده سبد خرید',
        onClick: () => {
          push('/purchase-order');
        },
      },
    });
    handleOpen();
    reset();
    setCityIds([]);
    resetReviewState();
    setIsShowReportForResponder(false);
  };

  const handleShowReportForResponder = () => {
    if (formData?.isCreatedSoloReport) {
      const currentValue = getValues('showReportForResponder');
      const next = !currentValue;
      setValue('showReportForResponder', next, { shouldDirty: false });
      setIsShowReportForResponder(next);
      return;
    }
    setOpenShowReportForResponderDialog(true);
  };

  const handleReportTemplateRedirection = () => {
    setOpenShowReportForResponderDialog(false);
    savePublishSettingsResume(formId, 'mresalat');
    push(`/reports/create-solo/${formId}`);
  };

  const sliderValueLabelFormat = (val: number) => {
    const isMark = sliderMarks.some((mark) => mark.value === val);
    return <Box>{isMark ? <MdOutlineKeyboardArrowDown size={25} /> : <span>{val}</span>}</Box>;
  };

  const handleDialogCancel = () => {
    handleOpen();
    reset();
    setCityIds([]);
    resetReviewState();
    setIsShowReportForResponder(false);
  };

  return (
    <FormProvider methods={methods}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          paddingX: 1.5,
          direction: 'ltr',
          width: '100%',
          bgcolor: '#F7F7FF',
          borderRadius: '8px',
          padding: 2,
          marginY: 2,
          gap: 1,
        }}>
        <MresalatFilterFields
          cityIds={cityIds}
          onCityIdsChange={setCityIds}
          filtersLocked={filtersLocked}
          educationOptions={educationOptions}
          jobOptions={jobOptions}
          educationLoading={educationLoading}
          jobLoading={jobLoading}
        />
        <MresalatReviewPanel
          ref={reviewResultsRef}
          filtersLocked={filtersLocked}
          countLoading={countLoading}
          hasActiveFilter={hasActiveFilter}
          dateRangeInvalid={dateRangeInvalid}
          onRefreshFilters={resetReviewState}
          onReview={handleReview}
          zeroCountMessage={zeroCountMessage}
          showSliderBlock={showSliderBlock}
          filteredCount={filteredCount ?? 0}
          selectedCount={selectedCount}
          onSelectedCountChange={setSelectedCount}
          onSliderAdjusted={() => setSliderAdjusted(true)}
          sliderMarks={sliderMarks}
          sliderValueLabelFormat={sliderValueLabelFormat}
          onShowReportForResponder={handleShowReportForResponder}
          isShowReportForResponder={isShowReportForResponder}
        />
      </Box>
      <MresalatSettingsFooter
        canAddToCart={canAddToCart}
        cartLoading={cartLoading}
        onAddToCart={handleAddToCart}
        isSubmitting={isSubmitting}
        onCancel={handleDialogCancel}
        reportDialogOpen={openShowReportForResponderDialog}
        onReportDialogClose={() => setOpenShowReportForResponderDialog(false)}
        onReportTemplateRedirection={handleReportTemplateRedirection}
      />
    </FormProvider>
  );
}

export default MresalatUsersSettings;