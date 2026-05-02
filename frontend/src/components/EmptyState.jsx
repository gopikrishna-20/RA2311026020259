import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export default function EmptyState({
  title = 'Nothing here yet',
  description = 'When new notifications arrive, they will show up in this list.',
}) {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={2}
      sx={{
        py: { xs: 6, md: 10 },
        px: 2,
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          width: 96,
          height: 96,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'action.hover',
          color: 'text.secondary',
          transition: 'transform 0.35s ease',
          '&:hover': { transform: 'scale(1.05)' },
        }}
      >
        <NotificationsNoneRoundedIcon sx={{ fontSize: 48 }} />
      </Box>
      <Typography variant="h6" fontWeight={700}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" maxWidth={440}>
        {description}
      </Typography>
    </Stack>
  );
}
