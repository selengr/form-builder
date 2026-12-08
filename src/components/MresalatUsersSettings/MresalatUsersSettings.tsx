'use client';
import { z } from 'zod';
import { useMemo, useState } from 'react';
import MresalatPayloadPreview from './MresalatPayloadPreview';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import { Box, Button, MenuItem, Typography } from '@mui/material';
import { toast } from 'sonner';
import { mresalatMethodCountAction } from '@actions/publish/mresalatMethodCount';
import { MyRangeSlider } from '../Slider/RangeSlider';
import FormProvider, { RHFSelect } from '../hook-form';
import StateCityTreeCombo from './StateCityTreeCombo';
import MresalatBirthDateRangeField from './MresalatBirthDateRangeField';
import { useMresalatProfileCombos } from './useMresalatProfileCombos';
import { buildMresalatMethodCountPayload, hasMresalatActiveFilter } from './buildMresalatMethodCountPayload';
import { parseMresalatFilteredCount } from './parseMresalatFilteredCount';

const selectFieldSx = {
  '& .MuiInputBase-root': {
    bgcolor: '#fff',
  },
};

const MRESALAT_GENDER_OPTIONS = [
  { value: 'MALE', label: 'مرد' },
  { value: 'FEMALE', label: 'زن' },
] as const;

const MRESALAT_MARITAL_STATUS_OPTIONS = [
  { value: 'SINGLE', label: 'مجرد' },
  { value: 'MARRIED', label: 'متاهل' },
] as const;

const reviewButtonSx = {
  bgcolor: '#1758BA',
  height: '48px',
  color: 'white',
  fontSize: { xs: '13px', sm: '15px' },
  fontWeight: '700',
  borderRadius: '10px',
  boxShadow: 'none',
  '&.MuiButtonBase-root:hover, &.MuiButtonBase-root:active': {
    bgcolor: '#1758BA',
    boxShadow: 'none',
  },
};

const propertiesSchema = z
  .object({
    city: z.string().optional(),
    education: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    gender: z.string().optional(),
    job: z.string().optional(),
    maritalStatus: z.string().optional(),
    show: z.boolean().default(false).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.endDate && !data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'ابتدا تاریخ «از» را انتخاب کنید',
        path: ['endDate'],
      });
    }
    if (data.startDate && data.endDate && data.endDate < data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'تاریخ «تا» نمی‌تواند قبل از «از» باشد',
        path: ['endDate'],
      });
    }
  });

type propertiesFormSchemaType = z.infer<typeof propertiesSchema>;

function MresalatUsersSettings({ handleOpen, formId }: { handleOpen: () => void; formId: string }) {
  const methods = useForm<propertiesFormSchemaType>({
    resolver: zodResolver(propertiesSchema),
    mode: 'onChange',
    defaultValues: {
      city: '',
      education: '',
      startDate: '',
      endDate: '',
      gender: '',
      job: '',
      maritalStatus: '',
      show: false,
    },
  });

  const { handleSubmit, reset, trigger, formState: { isSubmitting } } = methods;
  const [cityIds, setCityIds] = useState<string[]>([]);
  const [filtersLocked, setFiltersLocked] = useState(false);
  const [filteredCount, setFilteredCount] = useState<number | null>(null);
  const [selectedCount, setSelectedCount] = useState(0);
  const [countLoading, setCountLoading] = useState(false);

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

  const sliderMarks = useMemo(() => {
    if (filteredCount == null) return [];
    return [
      { value: 0, label: '0' },
      { value: filteredCount, label: String(filteredCount) },
    ];
  }, [filteredCount]);

  const showSliderBlock = filteredCount != null && filtersLocked;

  async function onSubmit(values: propertiesFormSchemaType) {
    console.log(values);
  }

  const resetReviewState = () => {
    setFiltersLocked(false);
    setFilteredCount(null);
    setSelectedCount(0);
  };

  const handleRefreshFilters = () => {
    resetReviewState();
  };

  const handleReview = async () => {
    const valid = await trigger();
    if (!valid) return;

    const payload = buildMresalatMethodCountPayload({
      formId,
      ...filterValues,
    });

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

    setFilteredCount(count);
    setSelectedCount(count > 0 ? Math.floor(count / 2) : 0);
    setFiltersLocked(true);
  };

  const CustomValueLabel = ({ value }: { value: number }) => {
    const isMark = sliderMarks.some((mark) => mark.value === value);
    return <Box>{isMark ? <MdOutlineKeyboardArrowDown size={25} /> : <span>{value}</span>}</Box>;
  };

  const handleDialogCancel = () => {
    handleOpen();
    reset();
    setCityIds([]);
    resetReviewState();
  };

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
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
        <Box display='flex' gap={1} width='100%'>
          <Box display='flex' flexDirection='column' gap='8px' sx={{ width: { xs: '100%', sm: 'calc(75% - 20px)' }, flexShrink: 0 }}>
            <Typography variant='subtitle2' fontWeight='700'>
              استان و شهر:
            </Typography>
            <StateCityTreeCombo value={cityIds} onChange={setCityIds} disabled={filtersLocked} />
          </Box>
          <Box display='flex' flexDirection='column' gap='8px' sx={{ width: { xs: '100%', sm: 'calc(25% + 20px)' }, flexShrink: 0 }}>
            <Box display='flex' flexDirection='column' gap='8px' width='100%'>
              <Typography variant='subtitle2' fontWeight='700'>
                تحصیلات:
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  direction: 'ltr',
                  width: '100%',
                  paddingX: 0.5,
                  '& .MuiFormControl-root, & .MuiInputBase-root': {
                    borderRadius: '10px',
                  },
                }}>
                <RHFSelect
                  disabled={educationLoading || filtersLocked}
                  fullWidth
                  name='education'
                  sx={selectFieldSx}>
                  <MenuItem value=''>انتخاب کنید</MenuItem>
                  {educationOptions.map((item) => (
                    <MenuItem key={item.value} value={item.value}>
                      {item.label}
                    </MenuItem>
                  ))}
                </RHFSelect>
              </Box>
            </Box>
          </Box>
        </Box>
        <MresalatBirthDateRangeField disabled={filtersLocked} />
        <Box display='flex' gap={1} width='100%' flexWrap='wrap'>
          <Box display='flex' flexDirection='column' gap='8px' width='100%' flex={1} minWidth={{ xs: '100%', sm: 'calc(33% - 6px)' }}>
            <Typography variant='subtitle2' fontWeight='700'>
              جنسیت:
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                direction: 'ltr',
                width: '100%',
                paddingX: 0.5,
                '& .MuiFormControl-root, & .MuiInputBase-root': {
                  borderRadius: '10px',
                },
              }}>
              <RHFSelect disabled={filtersLocked} fullWidth name='gender' sx={selectFieldSx}>
                <MenuItem value=''>انتخاب کنید</MenuItem>
                {MRESALAT_GENDER_OPTIONS.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </RHFSelect>
            </Box>
          </Box>
          <Box display='flex' flexDirection='column' gap='8px' width='100%' flex={1} minWidth={{ xs: '100%', sm: 'calc(33% - 6px)' }}>
            <Typography variant='subtitle2' fontWeight='700'>
              شغل:
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                direction: 'ltr',
                width: '100%',
                paddingX: 0.5,
                '& .MuiFormControl-root, & .MuiInputBase-root': {
                  borderRadius: '10px',
                },
              }}>
              <RHFSelect disabled={jobLoading || filtersLocked} fullWidth name='job' sx={selectFieldSx}>
                <MenuItem value=''>انتخاب کنید</MenuItem>
                {jobOptions.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </RHFSelect>
            </Box>
          </Box>
          <Box display='flex' flexDirection='column' gap='8px' width='100%' flex={1} minWidth={{ xs: '100%', sm: 'calc(33% - 6px)' }}>
            <Typography variant='subtitle2' fontWeight='700'>
              وضعیت تاهل:
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                direction: 'ltr',
                width: '100%',
                paddingX: 0.5,
                '& .MuiFormControl-root, & .MuiInputBase-root': {
                  borderRadius: '10px',
                },
              }}>
              <RHFSelect disabled={filtersLocked} fullWidth name='maritalStatus' sx={selectFieldSx}>
                <MenuItem value=''>انتخاب کنید</MenuItem>
                {MRESALAT_MARITAL_STATUS_OPTIONS.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </RHFSelect>
            </Box>
          </Box>
        </Box>

        <Box width='100%' mt={0.5}>
          {filtersLocked ? (
            <Button fullWidth variant='outlined' disabled={countLoading} onClick={handleRefreshFilters} sx={{ ...reviewButtonSx, bgcolor: '#fff', color: '#1758BA', borderColor: '#1758BA' }}>
              تازه‌سازی
            </Button>
          ) : (
            <Button
              fullWidth
              variant='contained'
              loading={countLoading}
              disabled={!hasActiveFilter || countLoading}
              onClick={handleReview}
              sx={reviewButtonSx}>
              بررسی
            </Button>
          )}
        </Box>

        {showSliderBlock && (
          <Box display='flex' flexDirection='column' justifyContent='center' alignItems='center' gap='16px' width='100%' px={2}>
            <Typography fontSize='13px' fontWeight='700' mt={2} textAlign='center'>
              از تعداد {filteredCount.toLocaleString('fa-IR')} نفر عضو یافت شده، شما {selectedCount.toLocaleString('fa-IR')} نفر را انتخاب کرده‌اید.
            </Typography>
            <MyRangeSlider
              marks={sliderMarks}
              value={selectedCount}
              onChange={(_, value) => setSelectedCount(Array.isArray(value) ? value[0] : value)}
              valueLabelDisplay='auto'
              valueLabelFormat={(val: number) => <CustomValueLabel value={val} />}
              step={1}
              min={0}
              max={filteredCount}
            />
          </Box>
        )}

        <MresalatPayloadPreview formId={formId} cityIds={cityIds} />
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          paddingX: '16px',
          width: '100%',
          marginTop: '24px',
          marginBottom: '15px',
        }}>
        <Button type='submit' fullWidth variant='contained' disabled sx={reviewButtonSx}>
          تایید و کسر از ظرفیت
        </Button>
        <Button
          disabled={isSubmitting}
          type='button'
          fullWidth
          className='text-[16px] text-[#1758BA]'
          sx={{
            height: '54px',
            fontWeight: '700',
            borderRadius: '10px',
            fontSize: '16px',
            color: '#1758BA',
            borderColor: '#1758BA',
            bgcolor: 'white',
            '&.MuiButtonBase-root:hover': {
              bgcolor: 'transparent',
              boxShadow: 'none',
              color: '#1758BA',
            },
          }}
          variant='outlined'
          onClick={handleDialogCancel}>
          انصراف
        </Button>
      </Box>
    </FormProvider>
  );
}

export default MresalatUsersSettings;