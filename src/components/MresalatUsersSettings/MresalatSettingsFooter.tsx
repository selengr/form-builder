'use client';

import { Box, Button } from '@mui/material';
import ConfirmDialog from '@/components/confirm-dialog';
import MresalatButtonBusyLabel from './MresalatButtonBusyLabel';
import { mresalatCancelOutlinedSx, mresalatContainedPrimarySx, mresalatReportDialogActionSx } from './mresalatUiStyles';

export default function MresalatSettingsFooter({
  canAddToCart,
  cartLoading,
  onAddToCart,
  isSubmitting,
  onCancel,
  reportDialogOpen,
  onReportDialogClose,
  onReportTemplateRedirection,
}: {
  canAddToCart: boolean;
  cartLoading: boolean;
  onAddToCart: () => void;
  isSubmitting: boolean;
  onCancel: () => void;
  reportDialogOpen: boolean;
  onReportDialogClose: () => void;
  onReportTemplateRedirection: () => void;
}) {
  return (
    <>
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
        <Button
          type='button'
          fullWidth
          variant='contained'
          disabled={!canAddToCart || cartLoading}
          onClick={onAddToCart}
          sx={mresalatContainedPrimarySx}>
          <MresalatButtonBusyLabel busy={cartLoading} busyText='در حال افزودن…'>
            افزودن به سبد خرید
          </MresalatButtonBusyLabel>
        </Button>
        <Button
          disabled={isSubmitting}
          type='button'
          fullWidth
          className='text-[16px] text-[#1758BA]'
          sx={mresalatCancelOutlinedSx}
          variant='outlined'
          onClick={onCancel}>
          انصراف
        </Button>
      </Box>
      {reportDialogOpen && (
        <ConfirmDialog
          content='تا زمانی که قالب گزارش انفرادی نساخته باشید نمی‌توانید این تیک را بزنید'
          open={reportDialogOpen}
          title='اخطار'
          onClose={onReportDialogClose}
          cancelText='انصراف'
          action={
            <Button
              type='button'
              fullWidth
              disableRipple
              variant='contained'
              sx={mresalatReportDialogActionSx}
              onClick={onReportTemplateRedirection}>
              برو به قالب گزارش
            </Button>
          }
        />
      )}
    </>
  );
}