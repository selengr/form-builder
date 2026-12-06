'use client';

import { useMemo } from 'react';
import { useWatch } from 'react-hook-form';
import { Box, Typography } from '@mui/material';
import { buildMresalatMethodCountPayload } from './buildMresalatMethodCountPayload';

export default function MresalatPayloadPreview({ formId, cityIds }: { formId: string; cityIds: string[] }) {
  const education = useWatch({ name: 'education' }) as string | undefined;
  const gender = useWatch({ name: 'gender' }) as string | undefined;
  const job = useWatch({ name: 'job' }) as string | undefined;
  const maritalStatus = useWatch({ name: 'maritalStatus' }) as string | undefined;
  const startDate = useWatch({ name: 'startDate' }) as string | undefined;
  const endDate = useWatch({ name: 'endDate' }) as string | undefined;

  const json = useMemo(
    () =>
      JSON.stringify(
        buildMresalatMethodCountPayload({
          formId,
          cityIds,
          education,
          gender,
          job,
          maritalStatus,
          startDate,
          endDate,
        }),
        null,
        2,
      ),
    [formId, cityIds, education, gender, job, maritalStatus, startDate, endDate],
  );

  return (
    <Box width='100%' px={{ xs: 0, sm: 1 }} mt={1}>
      <Typography variant='caption' fontWeight={700} color='#637381' display='block' mb={0.5} textAlign='right'>
        پیلود دمو (mresalat-method-count)
      </Typography>
      <Box
        component='pre'
        sx={{
          m: 0,
          p: 1.5,
          borderRadius: '10px',
          bgcolor: '#fff',
          border: '1px solid #E5E7EB',
          fontSize: '11px',
          lineHeight: 1.45,
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          direction: 'ltr',
          textAlign: 'left',
          overflow: 'auto',
          maxHeight: 220,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}>
        {json}
      </Box>
    </Box>
  );
}