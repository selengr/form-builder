'use client';

import DateObject from 'react-date-object';
import persian_fa from 'react-date-object/locales/persian_fa';
import persian from 'react-date-object/calendars/persian';
import { Controller, useFormContext } from 'react-hook-form';
import { Box, Button, Typography } from '@mui/material';
import { DatePicker } from '@/components/DatePicker/DatePicker';
import { fromMresalatApiDate, toMresalatApiDate } from './mresalatApiDate';

const dateInputClass =
  'h-[48px] max-w-full w-full px-3 border-[1px] rounded-[10px] text-center font-bold bg-white';

function toMinDate(startDate: string | undefined) {
  if (!startDate) return undefined;
  return new DateObject({
    date: fromMresalatApiDate(startDate),
    format: 'YYYY/MM/DD',
    calendar: persian,
    locale: persian_fa,
  });
}

export default function MresalatBirthDateRangeField() {
  const { control, watch, setValue } = useFormContext();
  const startDate = watch('startDate') as string | undefined;
  const endMinDate = toMinDate(startDate);

  return (
    <Box display='flex' flexDirection='column' gap='8px' width='100%'>
      <Typography variant='subtitle2' fontWeight='700'>
        بازه سنی:
      </Typography>
      <Box display='flex' gap={1} width='100%' flexDirection={{ xs: 'column', sm: 'row' }}>
        <Box display='flex' flexDirection='column' gap={0.5} flex={1} minWidth={0}>
          <Typography variant='caption' fontWeight={600}>
            از
          </Typography>
          <Controller
            name='startDate'
            control={control}
            render={({ field }) => (
              <Box>
                <DatePicker
                  value={field.value ? fromMresalatApiDate(field.value) : undefined}
                  inputClass={dateInputClass}
                  onChange={(picked) => {
                    field.onChange(picked ? toMresalatApiDate(picked) : '');
                    if (!picked) setValue('endDate', '');
                  }}
                />
                {field.value && (
                  <Button size='small' sx={{ mt: 0.5, minHeight: 28 }} onClick={() => field.onChange('')}>
                    پاک کردن
                  </Button>
                )}
              </Box>
            )}
          />
        </Box>
        <Box display='flex' flexDirection='column' gap={0.5} flex={1} minWidth={0}>
          <Typography variant='caption' fontWeight={600}>
            تا
          </Typography>
          <Controller
            name='endDate'
            control={control}
            render={({ field, fieldState }) => (
              <Box>
                <DatePicker
                  min={endMinDate}
                  value={field.value ? fromMresalatApiDate(field.value) : undefined}
                  inputClass={dateInputClass}
                  onChange={(picked) => field.onChange(picked ? toMresalatApiDate(picked) : '')}
                />
                {fieldState.error?.message && (
                  <Typography variant='caption' color='error.main' display='block' mt={0.5}>
                    {fieldState.error.message}
                  </Typography>
                )}
                {field.value && (
                  <Button size='small' sx={{ mt: 0.5, minHeight: 28 }} onClick={() => field.onChange('')}>
                    پاک کردن
                  </Button>
                )}
              </Box>
            )}
          />
        </Box>
      </Box>
    </Box>
  );
}