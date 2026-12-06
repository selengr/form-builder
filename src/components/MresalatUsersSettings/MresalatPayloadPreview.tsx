'use client';

import { useMemo } from 'react';
import { useWatch } from 'react-hook-form';
import { Box } from '@mui/material';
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
    <Box width='100%' mt={1.5} px={{ xs: 0, sm: 1 }} sx={{ isolation: 'isolate' }}>
      <Box
        component='pre'
        dir='ltr'
        lang='en'
        sx={{
          m: 0,
          p: '14px 16px',
          width: '100%',
          boxSizing: 'border-box',
          borderRadius: '8px',
          bgcolor: '#0d1117',
          color: '#e6edf3',
          border: '1px solid #30363d',
          fontSize: '12px',
          lineHeight: 1.65,
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
          direction: 'ltr',
          unicodeBidi: 'bidi-override',
          textAlign: 'left',
          overflow: 'auto',
          maxHeight: 260,
          whiteSpace: 'pre',
          tabSize: 2,
          WebkitFontSmoothing: 'antialiased',
        }}>
        {json}
      </Box>
    </Box>
  );
}