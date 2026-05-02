import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import FolderOpenRoundedIcon from '@mui/icons-material/FolderOpenRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { useCallback, useEffect, useMemo, useState } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import NotificationCard from '../components/NotificationCard.jsx';
import NotificationDetailModal from '../components/NotificationDetailModal.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SnackbarAlert from '../components/SnackbarAlert.jsx';
import StatsCard from '../components/StatsCard.jsx';
import { useLayoutRefresh } from '../hooks/useLayoutRefresh.js';
import {
  getAllNotifications,
  getPriorityNotifications,
  markAsRead,
} from '../services/notificationService';
import { formatDateTime } from '../utils/formatTime';

const REFRESH_INTERVAL_MS = 30_000;

function filterByQuery(items, q) {
  if (!q.trim()) return items;
  const s = q.trim().toLowerCase();
  return items.filter(
    (n) => n.title.toLowerCase().includes(s) || n.message.toLowerCase().includes(s),
  );
}

export default function Dashboard() {
  const theme = useTheme();
  const { bump } = useLayoutRefresh();
  const [all, setAll] = useState([]);
  const [priority, setPriority] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);
  const [snack, setSnack] = useState({ open: false, message: '' });
  const [modalN, setModalN] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const [list, pri] = await Promise.all([
        getAllNotifications(),
        getPriorityNotifications(12),
      ]);
      setAll(list);
      setPriority(pri);
      setLastUpdated(new Date());
    } catch (e) {
      console.error(e);
      setError(e?.message || 'Failed to load notifications.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const id = window.setTimeout(() => {
      if (!cancelled) void load();
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [load]);

  useEffect(() => {
    const id = window.setInterval(() => {
      load();
    }, REFRESH_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [load]);

  const stats = useMemo(() => {
    const total = all.length;
    const unread = all.filter((n) => !n.read).length;
    const read = all.filter((n) => n.read).length;
    const placement = all.filter((n) => n.type === 'Placement').length;
    return { total, unread, read, placement };
  }, [all]);

  const filteredPriority = useMemo(() => filterByQuery(priority, query), [priority, query]);

  const handleMarkRead = async (id) => {
    try {
      await markAsRead(id);
      await load();
      bump();
      setSnack({ open: true, message: 'Marked as read.' });
      setModalN((cur) => (cur && cur.id === id ? { ...cur, read: true } : cur));
    } catch (e) {
      setSnack({ open: true, message: e?.message || 'Could not update notification.' });
    }
  };

  return (
    <Box component="main" sx={{ pb: 8 }}>
      <Box
        sx={{
          background:
            theme.palette.mode === 'dark'
              ? `linear-gradient(135deg, ${alpha('#1565c0', 0.35)} 0%, ${alpha('#0b1120', 0.2)} 55%, ${alpha('#111827', 0.9)} 100%)`
              : `linear-gradient(135deg, ${alpha('#1565c0', 0.12)} 0%, ${alpha('#e3f2fd', 0.65)} 45%, ${alpha('#ffffff', 0)} 100%)`,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Stack spacing={2} maxWidth={720}>
            <Stack direction="row" spacing={1} alignItems="center">
              <DashboardRoundedIcon color="primary" />
              <Typography variant="overline" fontWeight={700} letterSpacing={2} color="primary">
                Priority inbox
              </Typography>
            </Stack>
            <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, fontWeight: 800 }}>
              Stay ahead of campus updates
            </Typography>
            <Typography variant="body1" color="text.secondary" fontSize="1.05rem">
              Placement drives, exam results, and events — sorted by importance so you never miss what matters.
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: { xs: -2, md: -3 } }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatsCard
              title="Total notifications"
              value={stats.total}
              icon={<FolderOpenRoundedIcon fontSize="small" />}
              tint="primary"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatsCard
              title="Unread"
              value={stats.unread}
              icon={<EventAvailableRoundedIcon fontSize="small" />}
              tint="event"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatsCard
              title="Placement items"
              value={stats.placement}
              icon={<SchoolRoundedIcon fontSize="small" />}
              tint="placement"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatsCard
              title="Read"
              value={stats.read}
              icon={<DashboardRoundedIcon fontSize="small" />}
              tint="result"
            />
          </Grid>
        </Grid>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems={{ sm: 'center' }}
          justifyContent="space-between"
          sx={{ mt: 4, mb: 2 }}
        >
          <Box sx={{ flex: 1, maxWidth: { sm: 420 } }}>
            <SearchBar value={query} onChange={setQuery} placeholder="Search priority inbox…" />
          </Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', md: 'block' } }}>
              {lastUpdated ? `Updated ${formatDateTime(lastUpdated)}` : '—'}
            </Typography>
            <Button
              variant="outlined"
              startIcon={<RefreshRoundedIcon />}
              onClick={load}
              disabled={loading}
            >
              Refresh
            </Button>
          </Stack>
        </Stack>

        <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
          Top priority (unread)
        </Typography>

        {error && (
          <Box
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 3,
              border: 1,
              borderColor: 'error.light',
              bgcolor: (t) => alpha(t.palette.error.main, 0.06),
            }}
          >
            <Stack spacing={2} alignItems="flex-start">
              <Typography color="error" fontWeight={700}>
                {error}
              </Typography>
              <Button variant="contained" color="error" onClick={load}>
                Retry
              </Button>
            </Stack>
          </Box>
        )}

        {loading && !lastUpdated ? (
          <LoadingSkeleton count={6} />
        ) : error ? null : filteredPriority.length === 0 ? (
          <EmptyState
            title="Your priority inbox is clear"
            description={
              query
                ? 'No unread notifications match your search. Try another keyword or clear the search box.'
                : 'No unread notifications right now — or everything has been read. Check the full list for history.'
            }
          />
        ) : (
          <Grid container spacing={2}>
            {filteredPriority.map((n) => (
              <Grid size={{ xs: 12, md: 6 }} key={n.id}>
                <NotificationCard
                  notification={n}
                  onMarkRead={handleMarkRead}
                  onOpen={setModalN}
                />
              </Grid>
            ))}
          </Grid>
        )}

        <SnackbarAlert
          open={snack.open}
          message={snack.message}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
        />

        <NotificationDetailModal
          open={Boolean(modalN)}
          notification={modalN}
          onClose={() => setModalN(null)}
          onMarkRead={async (id) => {
            await handleMarkRead(id);
          }}
        />
      </Container>
    </Box>
  );
}
