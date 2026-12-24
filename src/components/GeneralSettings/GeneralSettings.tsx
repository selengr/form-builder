'use client';
import { z } from 'zod';
import { toast } from 'sonner';
import { useForm, useWatch } from 'react-hook-form';
import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { IoShareSocialSharp } from 'react-icons/io5';
import { useQueryClient } from '@tanstack/react-query';
import { LuCopy, LuRefreshCcw } from 'react-icons/lu';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Typography } from '@mui/material';
import FormProvider, { RHFCheckBox, RHFTextField } from '../hook-form';

// components
import { SwitchButton } from '../Switch/SwitchButton';
import SoloReportRequiredDialog from '../PublishSettingsDialog/SoloReportRequiredDialog';
import Share from '../share-media/Share';
import CopyToClipboardButton from '../clipboard-button/CopyToClipBoardButton';
import { publishPublicMethodAction } from '@actions/publish/publicMethod';

const DEFAULT_LINK = `${process.env.NEXT_PUBLIC_MBZ_DOMAIN}form`;

function parseCapacityPublicLink(value: unknown) {
  if (value === '' || value === null || value === undefined) return undefined;
  if (typeof value === 'number') return Number.isNaN(value) ? undefined : value;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed === '') return undefined;
    const parsed = Number(trimmed);
    return Number.isNaN(parsed) ? undefined : parsed;
  }
  return undefined;
}

const propertiesSchema = z.object({
  link: z
    .string()
    .trim()
    .transform((value) => value.replace(/\s+/g, ' '))
    .pipe(z.string()),
  publicationMainPageMethod: z.boolean(),
  capacityPublicLink: z.preprocess(
    (value) => parseCapacityPublicLink(value),
    z
      .number({
        required_error: 'ظرفیت را وارد کنید',
        invalid_type_error: 'ظرفیت را وارد کنید',
      })
      .min(0, 'ظرفیت نمی‌تواند منفی باشد'),
  ),
  showReportForResponder: z.boolean(),
});

type PropertiesFormSchemaType = z.infer<typeof propertiesSchema>;

interface GeneralSettingsProps {
  handleOpen: () => void;
  formId: string | number;
  formData: {
    publicLink: string;
    formPublishSetting: {
      capacityPublicLink: number;
      publicationMainPageMethod: boolean
    },
    isCreatedSoloReport: boolean | null
    showReportForResponder: boolean | null
  };
}

const IconButtonContainer = ({ children }: { children: React.ReactNode }) => (
  <Box
    sx={{
      padding: { xs: '8px', sm: '8px 15px' },
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid #1758BA',
      borderRadius: '10px',
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: 'rgba(23, 88, 186, 0.08)',
      },
    }}>
    {children}
  </Box>
);

export default function GeneralSettings({ handleOpen, formId, formData }: GeneralSettingsProps) {
  const { push } = useRouter()
  const FINAL_LINK = `${DEFAULT_LINK}/${formData.publicLink}`;
  const [isShowReportForResponder, setIsShowReportForResponder] = useState<boolean>(formData?.showReportForResponder || false);
  const [openShowReportForResponderDialog, setOpenShowReportForResponderDialog] = useState<boolean>(false);

  const queryClient = useQueryClient();
  const methods = useForm<PropertiesFormSchemaType>({
    resolver: zodResolver(propertiesSchema),
    mode: 'all',
    defaultValues: {
      link: FINAL_LINK,
      publicationMainPageMethod: formData?.formPublishSetting?.publicationMainPageMethod || false,
      capacityPublicLink: 0,
      showReportForResponder: formData?.showReportForResponder || false,
    },
  });

  const {
    handleSubmit,
    reset,
    setValue,
    getValues,
    control,
    formState: { isSubmitting, isDirty },
  } = methods;

  const capacityPublicLink = useWatch({ control, name: 'capacityPublicLink' }) ?? 0;
  const isCartSubmit = capacityPublicLink > 0;
  const canSubmit = isDirty && !isSubmitting;

  const onSubmit = useCallback(
    async (values: PropertiesFormSchemaType) => {
      try {
        const res = await publishPublicMethodAction({
          formId: Number(formId),
          publicationMainPageMethod: values.publicationMainPageMethod,
          capacityPublicLink: values.capacityPublicLink,
          showReportForResponder: values.showReportForResponder,
        });

        if (!res.success) {
          toast.error(res.message || 'خطای نامشخص در پاسخ سرور.');
          return;
        }

        queryClient.invalidateQueries({ queryKey: ['datas_builder_query'] });
        if (values.capacityPublicLink) {
          toast.success('با موفقیت به سبد خرید افزوده شد.', {
            className: `max-w-[300px]`,
            duration: 6000,
            action: {
              label: 'مشاهده سبد خرید',
              onClick: () => {
                push('/purchase-order');
              },
            },
          });
        } else {
          toast.success('اعمال تغییرات با موفقیت به انجام شد.');
        }
        handleOpen();
        reset();
      } catch (error: any) {
        toast.error(error?.message || 'انجام عملیات با خطا مواجه شد');
      }
    },
    [formId, handleOpen, reset, queryClient, push],
  );

  const handleCancel = useCallback(() => {
    handleOpen();
    reset();
    setIsShowReportForResponder(Boolean(formData?.showReportForResponder));
  }, [handleOpen, reset, formData?.showReportForResponder]);

  const handleShowReportForResponder = () => {
    if (formData.isCreatedSoloReport) {
      const currentValue = getValues("showReportForResponder");
      setValue('showReportForResponder', !currentValue, { shouldDirty: true });
      setIsShowReportForResponder((prev) => !prev)
    } else {
      setOpenShowReportForResponderDialog(true)
    }
  }

  const toggleConfirm = () => {
    setOpenShowReportForResponderDialog((prev) => !prev)
  }

  const handleRedirection = () => {
    push(`/reports/create-solo/${formId}`)
  }

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          paddingX: { xs: 1, md: 1.5 },
          direction: 'ltr',
          width: '100%',
          gap: 1,
        }}>
        <Box display='flex' gap={1} mt={4}>
          <IconButtonContainer>
            <LuRefreshCcw className="text-[1.25rem] md:text-[1.35rem] mx-2 md:m-0" color='#1758BA' />
          </IconButtonContainer>

          <RHFTextField
            name='link'
            fullWidth
            InputProps={{
              readOnly: true,
            }}
            sx={{
              '& .MuiInputBase-root': {
                borderRadius: '10px',
                fontWeight: '600',
              },
            }}
          />

          <CopyToClipboardButton link={FINAL_LINK} icon={<LuCopy className="text-[1.25rem] md:text-[1.35rem] mx-2 md:m-0" color='#1758BA' />} />

          <IconButtonContainer>
            <Share
              shareData={{
                title: 'لینک سایا',
                text: 'لینک سایا',
                url: FINAL_LINK,
              }}>
              <IoShareSocialSharp className="text-[1.25rem] md:text-[1.35rem] mx-2 md:m-0" color='#1758BA' />
            </Share>
          </IconButtonContainer>
        </Box>

        <Box display='flex' alignItems='center' justifyContent='space-between' gap={{ xs: 2, md: 2 }} mt={1}>
          <Box display='flex' flexDirection='column' gap={1} flex={1}>
            <Typography fontWeight={700} fontSize='14px'>
              ظرفیت:
            </Typography>
            {/*<Typography fontWeight={400} fontSize='12px' color='text.secondary'>*/}
            {/*  ظرفیت از پیش موجود 100 نفر*/}
            {/*</Typography>*/}
            <RHFTextField
              type='number'
              name='capacityPublicLink'
              inputProps={{ min: 0, style: { textAlign: 'center' } }}
              sx={{
                '& .MuiInputBase-root': {
                  borderRadius: '10px',
                  fontWeight: 600,
                  height: 42,
                },
              }}
            />
          </Box>

          <Box flex={1} mt={3}>
            <Typography fontSize='11px' lineHeight={1.6} textAlign='justify' color='text.secondary'>
              دسترسی به پرسشنامه از طریق پیوند به مقدار ظرفیت تعیین‌شده برای عموم آزاد است و پس از اتمام ظرفیت، دسترسی تا زمان افزودن ظرفیت مجدد محدود خواهد شد.
            </Typography>
          </Box>
        </Box>

        <Box display='flex' flexDirection='column' gap={2} mt={2}>
          <Box display='flex' alignItems='center'>
            <RHFCheckBox name='publicationMainPageMethod' label={undefined} />
            <Typography fontSize='12px' color='text.primary'>
              در صفحه عمومی سایا قابل مشاهده باشد.
            </Typography>
          </Box>

          <Box display='flex' justifyContent='space-between' alignItems='center'>
            <Typography variant='subtitle2' fontWeight={500} fontSize='14px'>
              نمایش نتیجه به پاسخ دهنده
            </Typography>
            <SwitchButton
              onChange={handleShowReportForResponder}
              checked={isShowReportForResponder}
              sx={{
                '& .MuiInputBase-root': {
                  borderRadius: '10px',
                  fontWeight: 600,
                  height: 42,
                },
              }}
            />
          </Box>

        </Box>
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
          px: 2,
          width: '100%',
          mt: 3,
          marginBottom: '16px',
        }}>
        <Button
          type='submit'
          fullWidth
          variant='contained'
          disabled={!canSubmit}
          loading={isSubmitting}
          sx={{
            bgcolor: 'primary.main',
            height: { xs: 45, md: 52 },
            color: 'white',
            fontSize: { xs: '13px', sm: '16px' },
            fontWeight: 700,
            borderRadius: '10px',
            boxShadow: 'none',
            '&:hover, &:active': {
              bgcolor: 'primary.dark',
              boxShadow: 'none',
            },
            '&.Mui-disabled': {
              bgcolor: 'action.disabledBackground',
              color: 'action.disabled',
            },
          }}>
          {isCartSubmit ? 'افزودن به سبد خرید' : 'اعمال تغییرات'}
        </Button>

        <Button
          disabled={isSubmitting}
          type='button'
          fullWidth
          variant='outlined'
          onClick={handleCancel}
          sx={{
            height: { xs: 45, md: 52 },
            fontWeight: 700,
            borderRadius: '10px',
            fontSize: { xs: '13px', sm: '16px' },
            color: 'primary.main',
            borderColor: 'primary.main',
            '&:hover': {
              bgcolor: 'action.hover',
              borderColor: 'primary.main',
            },
            '&.Mui-disabled': {
              borderColor: '#d9d9d9',
              color: '#b0b0b0',
            },
          }}>
          بستن
        </Button>
      </Box>

      <ConfirmDialog
        content='تا زمانی که قالب گزارش انفرادی نساخته باشید نمیتواند این تیک را بزند '
        open={openShowReportForResponderDialog}
        title='اخطار'
        onClose={toggleConfirm}
        cancelText='انصراف'
        action={
          <Button type='submit' fullWidth disableRipple variant='contained'
            sx={{ ...buttonStylesAlert }}
            onClick={handleRedirection}
          >
            برو به قالب گزارش
          </Button>
        }
      />
    </FormProvider>
  );
}
