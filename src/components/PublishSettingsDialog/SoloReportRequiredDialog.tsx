'use client';

import { CgClose } from 'react-icons/cg';
import { LuTriangleAlert } from 'react-icons/lu';
import { Box, Button, Dialog, DialogContent, IconButton, Typography } from '@mui/material';

type SoloReportRequiredDialogProps = {
  open: boolean;
  onClose: () => void;
  onGoToReport: () => void;
  message?: string;
};

const DEFAULT_MESSAGE =
  'تا زمانی که قالب گزارش انفرادی نساخته باشید، نمی‌توانید این تیک را بزنید.';

export default function SoloReportRequiredDialog({
  open,
  onClose,
  onGoToReport,
  message = DEFAULT_MESSAGE,
}: SoloReportRequiredDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      dir='rtl'
      sx={{
        overflow: 'hidden',
        scrollbarWidth: 'none',
        '& .MuiPaper-root': {
          borderRadius: '24px',
          margin: '10px',
          width: '100%',
          maxWidth: '480px',
          overflow: 'hidden',
          direction: 'rtl',
        },
        '& .MuiDialog-container': {
          backdropFilter: 'blur(4px)',
          backgroundColor: 'hsl(0deg 0% 100% / 50%)',
        },
      }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
        <IconButton aria-label='بستن' onClick={onClose} sx={{ m: 1, mt: 1.5 }}>
          <CgClose color='#404040' size='1.5rem' />
        </IconButton>
      </Box>

      <DialogContent
        sx={{
          px: 3,
          pt: 0,
          pb: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
        }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: '20px',
              bgcolor: '#FFF7E8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <LuTriangleAlert size={34} color='#F5A623' strokeWidth={2.25} />
          </Box>
        </Box>

        <Typography fontSize='18px' fontWeight={700} color='#161616' mb={2} textAlign='center'>
          اخطار
        </Typography>

        <Box
          lang='fa'
          dir='rtl'
          sx={{
            width: '100%',
            bgcolor: '#F7F7FF',
            borderRadius: '16px',
            px: 2.5,
            py: 2,
            mb: 3,
            textAlign: 'start',
          }}>
          <Box
            component='p'
            sx={{
              m: 0,
              width: '100%',
              fontSize: '14px',
              fontWeight: 500,
              color: '#393939',
              lineHeight: 1.9,
              textAlign: 'start',
              unicodeBidi: 'plaintext',
            }}>
            {message}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5, width: '100%', flexDirection: 'row-reverse' }}>
          <Button
            type='button'
            fullWidth
            variant='outlined'
            onClick={onClose}
            sx={{
              height: '50px',
              fontWeight: 700,
              fontSize: '15px',
              borderRadius: '10px',
              color: '#1758BA',
              borderColor: '#1758BA',
              bgcolor: 'white',
              boxShadow: 'none',
              '&:hover': { bgcolor: 'white', boxShadow: 'none' },
            }}>
            انصراف
          </Button>
          <Button
            type='button'
            fullWidth
            variant='contained'
            disableElevation
            onClick={onGoToReport}
            sx={{
              height: '50px',
              fontWeight: 700,
              fontSize: '15px',
              borderRadius: '10px',
              bgcolor: '#1758BA',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#1758BA', opacity: 0.92, boxShadow: 'none' },
            }}>
            برو به قالب گزارش
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}