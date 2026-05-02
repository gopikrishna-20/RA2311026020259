import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { formatDateTime } from '../utils/formatTime';
import { typeChipSx } from '../theme/appTheme';

export default function NotificationDetailModal({ open, notification, onClose, onMarkRead }) {
  const theme = useTheme();

  if (!notification) return null;

  const { id, type, title, message, createdAt, read } = notification;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth scroll="paper">
      <DialogTitle sx={{ pr: 6 }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1}>
          <Typography variant="h6" component="span" fontWeight={700}>
            {title}
          </Typography>
          <IconButton aria-label="close" onClick={onClose} size="small" sx={{ mt: -0.5 }}>
            <CloseRoundedIcon />
          </IconButton>
        </Stack>
        <Stack direction="row" flexWrap="wrap" gap={1} mt={1.5}>
          <Chip size="small" label={type} variant="outlined" sx={typeChipSx(type, theme.palette.mode)} />
          <Chip size="small" label={read ? 'Read' : 'Unread'} color={read ? 'default' : 'primary'} />
        </Stack>
      </DialogTitle>
      <DialogContent dividers>
        <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
          {formatDateTime(createdAt)}
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
            {message}
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose}>Close</Button>
        <Button variant="contained" disabled={read} onClick={() => onMarkRead(id)}>
          Mark as read
        </Button>
      </DialogActions>
    </Dialog>
  );
}
