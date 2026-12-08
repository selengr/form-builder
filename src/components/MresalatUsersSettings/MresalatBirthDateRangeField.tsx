'use client';

import { Controller, useFormContext } from 'react-hook-form';
import { Box, Button, Typography } from '@mui/material';
import MresalatJalaliDateInput from './MresalatJalaliDateInput';

const clearButtonSx = {
  mt: 0.5,
  minHeight: 27,
  fontSize: '12px',
  lineHeight: 1.2,
  py: 0,
  px: 0.75,
};

export default function MresalatBirthDateRangeField({ disabled = false }: { disabled?: boolean }) {
  const { control, watch, setValue } = useFormContext();
  const startDate = watch('startDate') as string | undefined;

  const fieldLabelSx = { variant: 'subtitle2' as const, fontWeight: 700 };

  return (
    <Box display='flex' flexDirection='column' gap='8px' width='100%'>
      <Box display='flex' gap={1} width='100%' flexDirection={{ xs: 'column', sm: 'row' }}>
        <Box display='flex' flexDirection='column' gap='8px' flex={1} minWidth={0}>
          <Typography {...fieldLabelSx}>بازه سنی از:</Typography>
          <Controller
            name='startDate'
            control={control}
            render={({ field }) => (
              <Box>
                <MresalatJalaliDateInput
                  disabled={disabled}
                  value={field.value ?? ''}
                  onChange={(next) => {
                    field.onChange(next);
                    if (!next) setValue('endDate', '');
                  }}
                />
                {field.value && !disabled && (
                  <Button
                    size='small'
                    sx={clearButtonSx}
                    onClick={() => {
                      field.onChange('');
                      setValue('endDate', '');
                    }}>
                    پاک کردن
                  </Button>
                )}
              </Box>
            )}
          />
        </Box>
        <Box display='flex' flexDirection='column' gap='8px' flex={1} minWidth={0}>
          <Typography {...fieldLabelSx}>تا:</Typography>
          <Controller
            name='endDate'
            control={control}
            render={({ field, fieldState }) => (
              <Box>
                <MresalatJalaliDateInput
                  disabled={disabled}
                  value={field.value ?? ''}
                  minApiValue={startDate || undefined}
                  onChange={field.onChange}
                />
                {fieldState.error?.message && (
                  <Typography variant='caption' color='error.main' display='block' mt={0.5}>
                    {fieldState.error.message}
                  </Typography>
                )}
                {field.value && !disabled && (
                  <Button size='small' sx={clearButtonSx} onClick={() => field.onChange('')}>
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