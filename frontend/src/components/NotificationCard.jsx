import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { formatDateTime, formatRelativeTime } from '../utils/formatTime';
import { typeChipSx } from '../theme/appTheme';

const MotionCard = motion.create(Card);

export default function NotificationCard({
  notification,
  onMarkRead,
  onOpen,
  showAbsoluteTime = false,
  compact = false,
}) {
  const theme = useTheme();
  const { id, type, title, message, createdAt, read } = notification;
  const chipStyle = typeChipSx(type, theme.palette.mode);

  return (
    <MotionCard
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      elevation={0}
      sx={{
        height: '100%',
        borderRadius: 3,
        border: 1,
        borderColor: 'divider',
        background: (t) =>
          t.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : 'background.paper',
        boxShadow: (t) => (t.palette.mode === 'dark' ? '0 8px 32px rgba(0,0,0,0.35)' : 1),
        transition: 'box-shadow 0.25s ease, transform 0.2s ease, border-color 0.2s ease',
        cursor: onOpen ? 'pointer' : 'default',
        '&:hover': onOpen
          ? {
              boxShadow: 6,
              transform: 'translateY(-2px)',
              borderColor: 'primary.main',
            }
          : {
              boxShadow: 4,
            },
      }}
      onClick={onOpen ? () => onOpen(notification) : undefined}
    >
      <CardContent sx={{ p: compact ? 2 : 2.5, '&:last-child': { pb: compact ? 2 : 2.5 } }}>
        <Stack spacing={1.5}>
          <Stack direction="row" flexWrap="wrap" gap={1} alignItems="center">
            <Chip
              size="small"
              label={type}
              variant="outlined"
              sx={chipStyle}
            />
            <Chip
              size="small"
              label={read ? 'Read' : 'Unread'}
              color={read ? 'default' : 'primary'}
              variant={read ? 'outlined' : 'filled'}
            />
            <Box sx={{ flexGrow: 1 }} />
            {onOpen && (
              <Tooltip title="Open details">
                <Button
                  size="small"
                  endIcon={<OpenInNewRoundedIcon fontSize="inherit" />}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen(notification);
                  }}
                >
                  Details
                </Button>
              </Tooltip>
            )}
          </Stack>

          <Typography variant="h6" fontSize={compact ? '1.05rem' : '1.2rem'} fontWeight={700} lineHeight={1.3}>
            {title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: compact ? 2 : 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {message}
          </Typography>

          <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
            <Typography variant="caption" color="text.secondary" fontWeight={500}>
              {showAbsoluteTime ? formatDateTime(createdAt) : formatRelativeTime(createdAt)}
            </Typography>
            <Button
              variant="contained"
              size="small"
              disabled={read}
              startIcon={<CheckCircleOutlineRoundedIcon />}
              onClick={(e) => {
                e.stopPropagation();
                onMarkRead(id);
              }}
            >
              {read ? 'Read' : 'Mark as read'}
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </MotionCard>
  );
}
