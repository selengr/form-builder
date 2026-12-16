'use client';

import { forwardRef, type ReactNode } from 'react';
import { Alert, Box, Button, Typography } from '@mui/material';
import { SwitchButton } from '../Switch/SwitchButton';
import { MyRangeSlider } from '../Slider/RangeSlider';
import MresalatButtonBusyLabel from './MresalatButtonBusyLabel';
import { mresalatContainedPrimarySx, mresalatRefreshOutlinedSx } from './mresalatUiStyles';

type SliderMark = { value: number; label: string };

type MresalatReviewPanelProps = {
  filtersLocked: boolean;
  countLoading: boolean;
  hasActiveFilter: boolean;
  dateRangeInvalid: boolean;
  onRefreshFilters: () => void;
  onReview: () => void;
  zeroCountMessage: string | null;
  showSliderBlock: boolean;
  filteredCount: number;
  selectedCount: number;
  onSelectedCountChange: (count: number) => void;
  onSliderAdjusted: () => void;
  sliderMarks: SliderMark[];
  sliderValueLabelFormat: (val: number) => ReactNode;
  onShowReportForResponder: () => void;
  isShowReportForResponder: boolean;
};

const MresalatReviewPanel = forwardRef<HTMLDivElement, MresalatReviewPanelProps>(function MresalatReviewPanel(
  {
    filtersLocked,
    countLoading,
    hasActiveFilter,
    dateRangeInvalid,
    onRefreshFilters,
    onReview,
    zeroCountMessage,
    showSliderBlock,
    filteredCount,
    selectedCount,
    onSelectedCountChange,
    onSliderAdjusted,
    sliderMarks,
    sliderValueLabelFormat,
    onShowReportForResponder,
    isShowReportForResponder,
  },
  ref,
) {
  return (
    <>
      <Box width='100%' mt={3} mb={1.5} px={{ xs: 0, sm: 0.5 }}>
        {filtersLocked ? (
          <Button
            fullWidth
            variant='outlined'
            disabled={countLoading}
            onClick={onRefreshFilters}
            sx={mresalatRefreshOutlinedSx}>
            تازه‌سازی
          </Button>
        ) : (
          <Button
            fullWidth
            variant='contained'
            disabled={!hasActiveFilter || countLoading || dateRangeInvalid}
            onClick={onReview}
            sx={mresalatContainedPrimarySx}>
            <MresalatButtonBusyLabel busy={countLoading} busyText='در حال بررسی…'>
              بررسی
            </MresalatButtonBusyLabel>
          </Button>
        )}
      </Box>

      <Box ref={ref} width='100%' sx={{ scrollMarginTop: 8 }}>
        {zeroCountMessage && (
          <Alert severity='error' sx={{ borderRadius: '10px', width: '100%' }}>
            {zeroCountMessage}
          </Alert>
        )}

        {showSliderBlock && (
          <Box display='flex' flexDirection='column' justifyContent='center' alignItems='center' gap='16px' width='100%' px={2}>
            <Typography fontSize='13px' fontWeight='700' mt={2} textAlign='center'>
              از تعداد {filteredCount.toLocaleString('fa-IR')} نفر عضو یافت شده، شما {selectedCount.toLocaleString('fa-IR')} نفر را انتخاب کرده‌اید.
            </Typography>
            <MyRangeSlider
              marks={sliderMarks}
              value={selectedCount}
              onChange={(_, value) => {
                onSliderAdjusted();
                onSelectedCountChange(Array.isArray(value) ? value[0] : value);
              }}
              valueLabelDisplay='auto'
              valueLabelFormat={sliderValueLabelFormat}
              step={1}
              min={0}
              max={filteredCount}
            />
          </Box>
        )}

        <Box display='flex' justifyContent='space-between' alignItems='center' width='100%' px={{ xs: 0, sm: 0.5 }} mt={showSliderBlock ? 1 : 0}>
          <Typography variant='subtitle2' fontWeight={500} fontSize='14px' color='#393939'>
            نمایش نتیجه به پاسخ دهنده
          </Typography>
          <SwitchButton
            onChange={onShowReportForResponder}
            checked={isShowReportForResponder}
            disabled={filtersLocked && !showSliderBlock}
          />
        </Box>
      </Box>
    </>
  );
});

export default MresalatReviewPanel;