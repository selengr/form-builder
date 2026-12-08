'use client';

import { useMemo } from 'react';
import { useWatch } from 'react-hook-form';
import { Box } from '@mui/material';
import { buildMresalatMethodCountPayload } from './buildMresalatMethodCountPayload';

export default function MresalatPayloadPreview({ formId, cityIds }: { formId: string | number; cityIds: string[] }) {
  const education = useWatch({ name: 'education' }) as string | undefined;
  const gender = useWatch({ name: 'gender' }) as string | undefined;
  const job = useWatch({ name: 'job' }) as string | undefined;
  const maritalStatus = useWatch({ name: 'maritalStatus' }) as string | undefined;
  const startDate = useWatch({ name: 'startDate' }) as string | undefined;
  const endDate = useWatch({ name: 'endDate' }) as string | undefined;

  const json = useMemo(() => {
    const payload = buildMresalatMethodCountPayload({
      formId,
      cityIds,
      education,
      gender,
      job,
      maritalStatus,
      startDate,
      endDate,
    });
    return JSON.stringify(payload ?? { formId: null, cityIdList: [] }, null, 2);
  }, [formId, cityIds, education, gender, job, maritalStatus, startDate, endDate]);

  return (
    <Box width='100%' mt={1.5} px={{ xs: 0, sm: 1 }}>
      <Box
        component='pre'
        dir='rtl'
        sx={{
          m: 0,
          p: 1.5,
          width: '100%',
          boxSizing: 'border-box',
          borderRadius: '10px',
          bgcolor: '#fff',
          color: '#393939',
          border: '1px solid #E5E7EB',
          fontSize: '12px',
          lineHeight: 1.5,
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          direction: 'rtl',
          textAlign: 'right',
          overflow: 'auto',
          maxHeight: 240,
          whiteSpace: 'pre-wrap',
        }}>
        {json}
      </Box>
    </Box>
  );
}