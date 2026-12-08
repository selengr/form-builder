'use client';

import { useMemo } from 'react';
import DateObject from 'react-date-object';
import RmdpDatePicker from 'react-multi-date-picker';
import persian_fa from 'react-date-object/locales/persian_fa';
import persian from 'react-date-object/calendars/persian';
import { Box, IconButton } from '@mui/material';
import { CgClose } from 'react-icons/cg';
import { fromMresalatApiDate, toMresalatApiDate } from './mresalatApiDate';

const MRESALAT_DATE_PICKER_Z_INDEX = 15000;

const dateInputClass =
  'h-[56px] max-w-full w-full pl-3 pr-10 border-[1px] border-neutral-300 rounded-[10px] text-center font-bold bg-white box-border';

function toPickerDate(apiValue: string | undefined): DateObject | undefined {
  if (!apiValue?.trim()) return undefined;
  const parsed = new DateObject({
    date: fromMresalatApiDate(apiValue),
    format: 'YYYY/MM/DD',
    calendar: persian,
    locale: persian_fa,
  });
  return parsed.isValid ? parsed : undefined;
}

type MresalatJalaliDateInputProps = {
  value: string;
  onChange: (apiValue: string) => void;
  minApiValue?: string;
  inputClass?: string;
  disabled?: boolean;
};

export default function MresalatJalaliDateInput({
  value,
  onChange,
  minApiValue,
  inputClass,
  disabled = false,
}: MresalatJalaliDateInputProps) {
  const pickerValue = useMemo(() => toPickerDate(value), [value]);
  const minDate = useMemo(() => toPickerDate(minApiValue), [minApiValue]);
  const hasValue = Boolean(value?.trim());

  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      <RmdpDatePicker
        disabled={disabled}
        value={pickerValue}
        minDate={minDate}
        calendar={persian}
        locale={persian_fa}
        highlightToday={false}
        portal
        zIndex={MRESALAT_DATE_PICKER_Z_INDEX}
        containerClassName='w-full rmdp-prime'
        containerStyle={{ width: '100%' }}
        style={{ width: '100%', height: 56 }}
        inputClass={inputClass ?? dateInputClass}
        onChange={(picked) => {
          if (!picked) {
            onChange('');
            return;
          }
          const date = picked instanceof DateObject ? picked : new DateObject(picked);
          onChange(toMresalatApiDate(date.format('YYYY/MM/DD')));
        }}
      />
      {hasValue && !disabled && (
        <IconButton
          type='button'
          size='small'
          aria-label='پاک کردن تاریخ'
          onMouseDown={(event) => event.preventDefault()}
          onClick={(event) => {
            event.stopPropagation();
            onChange('');
          }}
          sx={{
            position: 'absolute',
            right: 6,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 32,
            height: 32,
            bgcolor: '#F4F6F8',
            border: '1px solid #E5E7EB',
            '&:hover': { bgcolor: '#EEF2F6' },
          }}>
          <CgClose size={16} color='#637381' />
        </IconButton>
      )}
    </Box>
  );
}