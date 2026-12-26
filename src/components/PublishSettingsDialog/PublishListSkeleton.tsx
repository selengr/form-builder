'use client';

import { Box, Skeleton } from '@mui/material';

/** Row skeleton matching publish member/group list rows. */
export function PublishListRowsSkeleton({
  count = 6,
  rowMinHeight = 40,
}: {
  count?: number;
  rowMinHeight?: number;
}) {
  return (
    <Box display="flex" flexDirection="column" gap="6px" width="100%" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Box
          key={i}
          display="flex"
          alignItems="center"
          gap={1}
          px={2}
          py="1px"
          minHeight={rowMinHeight}
          borderRadius="12px"
          bgcolor="#F7F7FF">
          <Skeleton variant="rounded" width={20} height={20} animation="wave" />
          <Skeleton variant="text" width="35%" height={22} animation="wave" />
          <Box flex={1} />
          <Skeleton variant="rounded" width={26} height={26} animation="wave" sx={{ borderRadius: 1 }} />
          <Skeleton variant="text" width="22%" height={18} animation="wave" />
        </Box>
      ))}
    </Box>
  );
}

/** Card-style skeleton aligned with builder groups list (`ListCardSkeleton`). */
export function PublishGroupCardListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <Box display="flex" flexDirection="column" gap="6px" width="100%" aria-hidden dir="rtl">
      {Array.from({ length: count }).map((_, i) => (
        <Box
          key={i}
          display="flex"
          alignItems="center"
          gap={1}
          height={64}
          width="100%"
          py={1.5}
          pl={1.5}
          pr={1}
          border="1px solid #E8E8E8"
          borderRadius="12px"
          bgcolor="#fff">
          <Skeleton variant="rounded" width={36} height={36} animation="wave" sx={{ borderRadius: '10px', flexShrink: 0 }} />
          <Box flex={1} minWidth={0} display="flex" flexDirection="column" gap={1} pr={0.5}>
            <Skeleton variant="rounded" height={14} animation="wave" sx={{ borderRadius: '6px', maxWidth: 168, width: '72%' }} />
            <Skeleton variant="rounded" height={11} animation="wave" sx={{ borderRadius: '6px', maxWidth: 88, width: '38%' }} />
          </Box>
          <Box display="flex" alignItems="center" gap={0.75} flexShrink={0} pl={0.5}>
            <Skeleton variant="rounded" width={36} height={36} animation="wave" sx={{ borderRadius: '10px' }} />
            <Skeleton variant="rounded" width={52} height={14} animation="wave" sx={{ borderRadius: '6px' }} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export function PublishDialogTabSkeleton() {
  return (
    <Box px={2} py={3} display="flex" flexDirection="column" gap={2} aria-hidden>
      <Skeleton variant="rounded" height={48} animation="wave" sx={{ borderRadius: '10px' }} />
      <Skeleton variant="rounded" height={42} animation="wave" sx={{ borderRadius: '10px' }} />
      <Skeleton variant="rounded" height={42} animation="wave" sx={{ borderRadius: '10px' }} />
      <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
        <Skeleton variant="text" width="45%" height={24} animation="wave" />
        <Skeleton variant="rounded" width={46} height={24} animation="wave" sx={{ borderRadius: 12 }} />
      </Box>
      <PublishListRowsSkeleton count={5} />
    </Box>
  );
}