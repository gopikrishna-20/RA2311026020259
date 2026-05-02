import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import AnimatedCounter from './AnimatedCounter.jsx';

export default function StatsCard({
  title,
  value,
  icon,
  tint = 'primary',
  animate = true,
}) {
  const theme = useTheme();
  const paletteKey =
    tint === 'placement' ? 'success' : tint === 'event' ? 'warning' : tint === 'result' ? 'info' : 'primary';
  const main = theme.palette[paletteKey]?.main ?? theme.palette.primary.main;

  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        borderRadius: 3,
        border: 1,
        borderColor: 'divider',
        background: (t) =>
          t.palette.mode === 'dark'
            ? alpha(main, 0.12)
            : alpha(main, 0.08),
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4,
          borderColor: alpha(main, 0.35),
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack spacing={1.25}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary" fontWeight={600}>
              {title}
            </Typography>
            <Stack
              aria-hidden
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(main, 0.18),
                color: main,
              }}
            >
              {icon}
            </Stack>
          </Stack>
          {animate ? (
            <AnimatedCounter variant="h4" value={value} sx={{ color: 'text.primary' }} />
          ) : (
            <Typography variant="h4" fontWeight={700}>
              {value}
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
