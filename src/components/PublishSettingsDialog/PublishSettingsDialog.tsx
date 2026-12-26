'use client';
import { Box, Dialog, DialogContent, IconButton, Typography } from '@mui/material';
import { useCallback, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CgClose } from 'react-icons/cg';
import { IoSettingsOutline } from 'react-icons/io5';
import PublishSettingsTabValue, { type TabValues } from './PublishSettingsTabValue';
import { clearPublishSettingsResume, peekPublishSettingsResume } from './publishSettingsResume';

interface PublishSettingsDialogProps {
  formId: string | number;
  formData: any;
}

export default function PublishSettingsDialog({ formId, formData }: PublishSettingsDialogProps) {
  const pathname = usePathname();
  const [openDialog, setOpenDialog] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [tabSeed, setTabSeed] = useState<TabValues>('general');

  const tryResumeFromReportBuilder = useCallback(() => {
    const tab = peekPublishSettingsResume(formId);
    if (!tab) return;
    clearPublishSettingsResume();
    setTabSeed(tab);
    setIsAnimating(true);
    setOpenDialog(true);
    setTimeout(() => setIsAnimating(false), 150);
  }, [formId]);

  useEffect(() => {
    tryResumeFromReportBuilder();
  }, [formId, pathname, tryResumeFromReportBuilder]);

  const handleOpen = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setOpenDialog((prev) => {
        if (prev) return false;
        setTabSeed('general');
        return true;
      });
    }, 50);
    setTimeout(() => setIsAnimating(false), 150);
  }, []);

  return (
    <>
      <IconButton
        onClick={handleOpen}
        sx={{
          height: '40px',
          width: '40px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          overflow: 'visible',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%) scale(0)',
            backgroundColor: 'rgba(0, 0, 0, 0.1)',
            transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
          },
          '&:active::before': {
            transform: 'translate(-50%, -50%) scale(1)',
          },
        }}
        aria-label='تنظیمات انتشار'>
        <IoSettingsOutline
          color='#2A2A2A'
          style={{
            transition: 'all 0.15s cubic-bezier(0.34, 1.2, 0.64, 1)',
            transform: isAnimating ? 'rotate(90deg) scale(1.08)' : 'rotate(0deg) scale(1)',
          }}
        />
      </IconButton>
      <Dialog
        open={openDialog}
        onClose={handleOpen}
        dir='ltr'
        disableEnforceFocus
        disableRestoreFocus
        sx={{
          overflow: 'hidden',
          scrollbarWidth: 'none',
          '& .MuiDialog-paper': {
            borderRadius: '24px',
            margin: '10px',
            width: '100%',
            maxWidth: '600px',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            transition: 'transform 0.25s cubic-bezier(0.34, 1.2, 0.64, 1), opacity 0.2s ease',
            transform: openDialog ? 'scale(1)' : 'scale(0.96)',
            opacity: openDialog ? 1 : 0,
          },
          '& .MuiDialog-container': {
            backdropFilter: 'blur(4px)',
            backgroundColor: 'hsl(0deg 0% 100% / 50%)',
            transition: 'opacity 0.2s ease',
          },
        }}>
        <Box className='flex items-center justify-start' sx={{ p: 2, pb: 0 }}>
          <IconButton onClick={handleOpen} aria-label='بستن'>
            <CgClose color='#404040' className='text-[1.25rem] md:text-[1.35rem]' />
          </IconButton>
        </Box>
        <DialogContent
          dir='rtl'
          sx={{
            flex: 1,
            minHeight: 0,
            maxHeight: { xs: 'calc(90vh - 56px)', sm: 'calc(85vh - 56px)' },
            overflow: 'hidden',
            paddingX: 1,
            paddingTop: 0,
            paddingBottom: 1,
            display: 'flex',
            flexDirection: 'column',
          }}>
          <Box className='flex justify-center items-baseline' sx={{ mb: 2, flexShrink: 0 }}>
            <Typography variant='h6' component='p' fontWeight='bold' textAlign='center' sx={{ fontSize: { xs: '16px', sm: '18px', md: '20px' } }}>
              تنظیمات انتشار
            </Typography>
          </Box>
          <PublishSettingsTabValue
            key={openDialog ? `${formId}-${tabSeed}` : 'closed'}
            defaultTab={tabSeed}
            handleOpen={handleOpen}
            formId={formId}
            formData={formData}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}