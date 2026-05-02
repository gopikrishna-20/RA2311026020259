import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

function CardSkeleton() {
  return (
    <Box
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Skeleton variant="rounded" width={88} height={28} sx={{ borderRadius: 2 }} />
          <Skeleton variant="text" width="40%" />
        </Stack>
        <Skeleton variant="text" width="85%" height={32} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="72%" />
        <Stack direction="row" justifyContent="space-between" alignItems="center" pt={1}>
          <Skeleton variant="text" width={100} />
          <Skeleton variant="rounded" width={120} height={36} />
        </Stack>
      </Stack>
    </Box>
  );
}

export default function LoadingSkeleton({ count = 6 }) {
  return (
    <Grid container spacing={2}>
      {Array.from({ length: count }).map((_, i) => (
        <Grid size={{ xs: 12, md: 6 }} key={i}>
          <CardSkeleton />
        </Grid>
      ))}
    </Grid>
  );
}
