'use client';

import { useEffect, useState } from 'react';
import DateObject from 'react-date-object';
import DatePickerSearch from 'react-multi-date-picker';
import persian_fa from 'react-date-object/locales/persian_fa';
import persian from 'react-date-object/calendars/persian';

export function formatDate(date: any) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}/${month}/${day}`;
}

interface Props {
  onChange: (value: string) => void;
  error?: boolean;
  value?: string;
  min?: any;
  max?: any;
  inputClass?: any;
  disabled?: boolean;
}

const normalizeSlashDate = (dateString: string) => dateString.trim().replace(/-/g, '/');

const toPersianDateObject = (dateString: string): DateObject | null => {
  if (!dateString?.trim()) return null;
  const parsed = new DateObject({
    date: normalizeSlashDate(dateString),
    format: 'YYYY/MM/DD',
    calendar: persian,
    locale: persian_fa,
  });
  return parsed.isValid ? parsed : null;
};

export function DatePicker({ onChange, error, value, min, max, inputClass, disabled = false }: Props) {
  const [selectedDay, setSelectedDay] = useState<DateObject | null>(() => (value ? toPersianDateObject(value) : null));

  useEffect(() => {
    if (disabled) {
      setSelectedDay(null);
      return;
    }
    const next = value ? toPersianDateObject(value) : null;
    const current = selectedDay?.format('YYYY/MM/DD');
    const incoming = next?.format('YYYY/MM/DD');
    if (current !== incoming) {
      setSelectedDay(next);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync external value only
  }, [value, disabled]);

  return (
    <div className='w-full'>
      <DatePickerSearch
        disabled={disabled}
        minDate={min}
        maxDate={max}
        onChange={(date) => {
          if (!date) {
            setSelectedDay(null);
            onChange('');
            return;
          }
          const picked = date instanceof DateObject ? date : new DateObject(date);
          setSelectedDay(picked);
          onChange(picked.format('YYYY/MM/DD'));
        }}
        containerClassName='w-full'
        zIndex={9999}
        inputClass={`${error ? 'border-[#f87171] shadow-[0_0_0_4px_#E11D2B33]' : 'border-neutral-300'} ${
          inputClass ? inputClass : 'h-[55px] max-w-[500px] w-full px-4 border-[1px] rounded-[10px] text-center font-bold p-1'
        }`}
        value={selectedDay}
        calendar={persian}
        locale={persian_fa}
        highlightToday={false}
        portal
      />
    </div>
  );
}