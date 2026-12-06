'use client';

import { useMemo } from 'react';
import DateObject from 'react-date-object';
import RmdpDatePicker from 'react-multi-date-picker';
import persian_fa from 'react-date-object/locales/persian_fa';
import persian from 'react-date-object/calendars/persian';
import { fromMresalatApiDate, toMresalatApiDate } from './mresalatApiDate';

/** MUI Dialog modal z-index is ~1300; calendar must sit above it when portaled. */
const MRESALAT_DATE_PICKER_Z_INDEX = 15000;

/** Match MUI select / state-city trigger (minHeight 56). */
const dateInputClass =
  'h-[56px] max-w-full w-full px-3 border-[1px] border-neutral-300 rounded-[10px] text-center font-bold bg-white box-border';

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
};

export default function MresalatJalaliDateInput({ value, onChange, minApiValue, inputClass }: MresalatJalaliDateInputProps) {
  const pickerValue = useMemo(() => toPickerDate(value), [value]);
  const minDate = useMemo(() => toPickerDate(minApiValue), [minApiValue]);

  return (
    <RmdpDatePicker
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
  );
}