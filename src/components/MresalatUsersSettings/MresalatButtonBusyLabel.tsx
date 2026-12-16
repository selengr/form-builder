'use client';

import { Box, CircularProgress } from '@mui/material';
import type { ReactNode } from 'react';

export default function MresalatButtonBusyLabel({
  busy,
  busyText,
  children,
}: {
  busy: boolean;
  busyText: string;
  children: ReactNode;
}) {
  if (!busy) return <>{children}</>;
  return (
    <Box component='span' sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1.25 }}>
      <CircularProgress size={18} thickness={4.5} sx={{ color: 'inherit' }} />
      <Box component='span'>{busyText}</Box>
    </Box>
  );
}