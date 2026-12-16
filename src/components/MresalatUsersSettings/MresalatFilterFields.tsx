'use client';

import { Box, MenuItem, Typography } from '@mui/material';
import { RHFSelect } from '../hook-form';
import StateCityTreeCombo from './StateCityTreeCombo';
import MresalatBirthDateRangeField from './MresalatBirthDateRangeField';
import {
  MRESALAT_GENDER_OPTIONS,
  MRESALAT_MARITAL_STATUS_OPTIONS,
} from './mresalatFormSchema';
import { mresalatSelectFieldSx } from './mresalatUiStyles';

type ComboOption = { value: string; label: string };

const selectWrapSx = {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  direction: 'ltr',
  width: '100%',
  paddingX: 0.5,
  '& .MuiFormControl-root, & .MuiInputBase-root': {
    borderRadius: '10px',
  },
} as const;

export default function MresalatFilterFields({
  cityIds,
  onCityIdsChange,
  filtersLocked,
  educationOptions,
  jobOptions,
  educationLoading,
  jobLoading,
}: {
  cityIds: string[];
  onCityIdsChange: (ids: string[]) => void;
  filtersLocked: boolean;
  educationOptions: ComboOption[];
  jobOptions: ComboOption[];
  educationLoading: boolean;
  jobLoading: boolean;
}) {
  return (
    <>
      <Box display='flex' gap={1} width='100%'>
        <Box display='flex' flexDirection='column' gap='8px' sx={{ width: { xs: '100%', sm: 'calc(75% - 20px)' }, flexShrink: 0 }}>
          <Typography variant='subtitle2' fontWeight='700'>
            استان و شهر:
          </Typography>
          <StateCityTreeCombo value={cityIds} onChange={onCityIdsChange} disabled={filtersLocked} />
        </Box>
        <Box display='flex' flexDirection='column' gap='8px' sx={{ width: { xs: '100%', sm: 'calc(25% + 20px)' }, flexShrink: 0 }}>
          <Box display='flex' flexDirection='column' gap='8px' width='100%'>
            <Typography variant='subtitle2' fontWeight='700'>
              تحصیلات:
            </Typography>
            <Box sx={selectWrapSx}>
              <RHFSelect disabled={educationLoading || filtersLocked} fullWidth name='education' sx={mresalatSelectFieldSx}>
                <MenuItem value=''>انتخاب کنید</MenuItem>
                {educationOptions.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </RHFSelect>
            </Box>
          </Box>
        </Box>
      </Box>
      <MresalatBirthDateRangeField disabled={filtersLocked} />
      <Box display='flex' gap={1} width='100%' flexWrap='wrap'>
        <Box display='flex' flexDirection='column' gap='8px' width='100%' flex={1} minWidth={{ xs: '100%', sm: 'calc(33% - 6px)' }}>
          <Typography variant='subtitle2' fontWeight='700'>
            جنسیت:
          </Typography>
          <Box sx={selectWrapSx}>
            <RHFSelect disabled={filtersLocked} fullWidth name='gender' sx={mresalatSelectFieldSx}>
              <MenuItem value=''>انتخاب کنید</MenuItem>
              {MRESALAT_GENDER_OPTIONS.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </RHFSelect>
          </Box>
        </Box>
        <Box display='flex' flexDirection='column' gap='8px' width='100%' flex={1} minWidth={{ xs: '100%', sm: 'calc(33% - 6px)' }}>
          <Typography variant='subtitle2' fontWeight='700'>
            شغل:
          </Typography>
          <Box sx={selectWrapSx}>
            <RHFSelect disabled={jobLoading || filtersLocked} fullWidth name='job' sx={mresalatSelectFieldSx}>
              <MenuItem value=''>انتخاب کنید</MenuItem>
              {jobOptions.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </RHFSelect>
          </Box>
        </Box>
        <Box display='flex' flexDirection='column' gap='8px' width='100%' flex={1} minWidth={{ xs: '100%', sm: 'calc(33% - 6px)' }}>
          <Typography variant='subtitle2' fontWeight='700'>
            وضعیت تاهل:
          </Typography>
          <Box sx={selectWrapSx}>
            <RHFSelect disabled={filtersLocked} fullWidth name='maritalStatus' sx={mresalatSelectFieldSx}>
              <MenuItem value=''>انتخاب کنید</MenuItem>
              {MRESALAT_MARITAL_STATUS_OPTIONS.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </RHFSelect>
          </Box>
        </Box>
      </Box>
    </>
  );
}