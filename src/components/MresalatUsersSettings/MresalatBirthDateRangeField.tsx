'use client';

import { Controller, useFormContext } from 'react-hook-form';
import { Box, Button, Typography } from '@mui/material';
import { DatePicker } from '@/components/DatePicker/DatePicker';
import { fromMresalatApiDate, toMresalatApiDate } from './mresalatApiDate';

const dateInputClass =
  'h-[48px] max-w-full w-full px-3 border-[1px] rounded-[10px] text-center font-bold bg-white';

export default function MresalatBirthDateRangeField() {
  const { control, watch, setValue } = useFormContext();
  const startDate = watch('startDate') as string | undefined;
  const endDate = watch('endDate') as string | undefined;

  return (
    <Box display='flex' flexDirection='column' gap={1} width='100%'>
      <Typography variant='subtitle2' fontWeight='700'>
        بازه سنی (تاریخ تولد):
      </Typography>
      <Typography variant='caption' color='#637381' lineHeight={1.4}>
        فقط «از» یا هر دو «از» و «تا» — «تا» اختیاری است.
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
                  key={`start-${field.value || 'empty'}`}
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
            تا (اختیاری)
          </Typography>
          <Controller
            name='endDate'
            control={control}
            render={({ field, fieldState }) => (
              <Box>
                <DatePicker
                  key={`end-${field.value || 'empty'}-${startDate || ''}`}
                  disabled={!startDate}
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
      {startDate && !endDate && (
        <Typography variant='caption' color='#637381'>
          فقط تاریخ «از» برای API ارسال می‌شود؛ «تا» خالی می‌ماند.
        </Typography>
      )}
    </Box>
  );
}