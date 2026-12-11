'use client';

import { useMemo } from 'react';
import { useWatch } from 'react-hook-form';
import { Box } from '@mui/material';
import { toMresalatAddCartWireBody, toMresalatMethodCountWireBody } from '@actions/publish/mresalatWireBodies';
import {
  buildMresalatAddCartPayload,
  buildMresalatMethodCountPayload,
  type MresalatMethodCountPayload,
} from './buildMresalatMethodCountPayload';

const preSx = {
  m: 0,
  p: 1.5,
  width: '100%',
  boxSizing: 'border-box' as const,
  borderRadius: '10px',
  bgcolor: '#fff',
  color: '#393939',
  border: '1px solid #E5E7EB',
  fontSize: '12px',
  lineHeight: 1.5,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  direction: 'rtl' as const,
  textAlign: 'right' as const,
  overflow: 'auto' as const,
  maxHeight: 200,
  whiteSpace: 'pre-wrap' as const,
};

export default function MresalatPayloadPreview({
  formId,
  cityIds,
  lockedCountPayload,
  selectedCount,
}: {
  formId: string | number;
  cityIds: string[];
  lockedCountPayload: MresalatMethodCountPayload | null;
  selectedCount: number;
}) {
  const education = useWatch({ name: 'education' }) as string | undefined;
  const gender = useWatch({ name: 'gender' }) as string | undefined;
  const job = useWatch({ name: 'job' }) as string | undefined;
  const maritalStatus = useWatch({ name: 'maritalStatus' }) as string | undefined;
  const startDate = useWatch({ name: 'startDate' }) as string | undefined;
  const endDate = useWatch({ name: 'endDate' }) as string | undefined;
  const showReportForResponder = useWatch({ name: 'showReportForResponder' }) as boolean | undefined;

  const countJson = useMemo(() => {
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
    if (!payload) return JSON.stringify({ formId: null, cityIdList: [] }, null, 2);
    return JSON.stringify(toMresalatMethodCountWireBody(payload), null, 2);
  }, [formId, cityIds, education, gender, job, maritalStatus, startDate, endDate]);

  const addCartJson = useMemo(() => {
  const base = lockedCountPayload ??
      buildMresalatMethodCountPayload({
        formId,
        cityIds,
        education,
        gender,
        job,
        maritalStatus,
        startDate,
        endDate,
      });
    if (!base) return null;
    const cartPayload = buildMresalatAddCartPayload(base, selectedCount, Boolean(showReportForResponder));
    return JSON.stringify(toMresalatAddCartWireBody(cartPayload), null, 2);
  }, [
    lockedCountPayload,
    formId,
    cityIds,
    education,
    gender,
    job,
    maritalStatus,
    startDate,
    endDate,
    selectedCount,
    showReportForResponder,
  ]);

  return (
    <Box width='100%' mt={1.5} px={{ xs: 0, sm: 1 }} display='flex' flexDirection='column' gap={1}>
      <Box component='pre' dir='rtl' sx={preSx}>
        {countJson}
      </Box>
      {addCartJson && (
        <Box component='pre' dir='rtl' sx={preSx}>
          {addCartJson}
        </Box>
      )}
    </Box>
  );
}