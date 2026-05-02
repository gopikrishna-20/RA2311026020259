import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { useCallback, useEffect, useMemo, useState } from 'react';
import FilterBar from '../components/FilterBar.jsx';
import NotificationCard from '../components/NotificationCard.jsx';
import NotificationDetailModal from '../components/NotificationDetailModal.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SnackbarAlert from '../components/SnackbarAlert.jsx';
import { useLayoutRefresh } from '../hooks/useLayoutRefresh.js';
import { getAllNotifications, markAsRead } from '../services/notificationService';
import { downloadNotificationsCsv } from '../utils/csvExport';

const PAGE_SIZE = 8;

function sortLatestFirst(list) {
  return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export default function NotificationsPage() {
  const theme = useTheme();
  const { bump } = useLayoutRefresh();
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(1);
  const [snack, setSnack] = useState({ open: false, message: '' });
  const [modalN, setModalN] = useState(null);

  const load = useCallback(async () => {
    const list = await getAllNotifications();
    setItems(sortLatestFirst(list));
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

  const filtered = useMemo(() => {
    let list = items;
    if (tab === 1) list = list.filter((n) => !n.read);
    if (tab === 2) list = list.filter((n) => n.read);
    if (typeFilter !== 'all') list = list.filter((n) => n.type === typeFilter);
    if (query.trim()) {
      const s = query.trim().toLowerCase();
      list = list.filter(
        (n) => n.title.toLowerCase().includes(s) || n.message.toLowerCase().includes(s),
      );
    }
    return sortLatestFirst(list);
  }, [items, tab, typeFilter, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  const handleMarkRead = async (id) => {
    try {
      await markAsRead(id);
      await load();
      bump();
      setSnack({ open: true, message: 'Marked as read.' });
      setModalN((cur) => (cur && cur.id === id ? { ...cur, read: true } : cur));
    } catch (e) {
      setSnack({ open: true, message: e?.message || 'Update failed.' });
    }
  };

  const handleExport = () => {
    downloadNotificationsCsv(filtered, 'campus-notifications-export.csv');
    setSnack({ open: true, message: 'CSV export started.' });
  };

  return (
    <Box component="main" sx={{ pb: 8 }}>
      <Box
        sx={{
          py: { xs: 3, md: 4 },
          borderBottom: 1,
          borderColor: 'divider',
          background:
            theme.palette.mode === 'dark'
              ? 'linear-gradient(180deg, rgba(21,101,192,0.15) 0%, transparent 100%)'
              : 'linear-gradient(180deg, rgba(21,101,192,0.08) 0%, transparent 100%)',
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={1}>
            <Typography variant="overline" fontWeight={700} color="primary">
              Full archive
            </Typography>
            <Typography variant="h4" fontWeight={800}>
              All notifications
            </Typography>
            <Typography color="text.secondary" maxWidth={640}>
              Search, filter, and review every campus notice. Latest updates appear first.
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Stack spacing={3}>
          <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} alignItems={{ lg: 'flex-end' }}>
            <Box sx={{ flex: 1 }}>
              <SearchBar
                value={query}
                onChange={(v) => {
                  setQuery(v);
                  setPage(1);
                }}
              />
            </Box>
            <FilterBar
              typeFilter={typeFilter}
              onTypeChange={(v) => {
                setTypeFilter(v);
                setPage(1);
              }}
            />
            <Button variant="outlined" startIcon={<DownloadRoundedIcon />} onClick={handleExport}>
              Export CSV
            </Button>
          </Stack>

          <Tabs
            value={tab}
            onChange={(_, v) => {
              setTab(v);
              setPage(1);
            }}
            variant="fullWidth"
            sx={{
              borderRadius: 3,
              bgcolor: 'action.hover',
              minHeight: 48,
              '& .MuiTab-root': { fontWeight: 700, textTransform: 'none' },
            }}
          >
            <Tab label="All" />
            <Tab label="Unread" />
            <Tab label="Read" />
          </Tabs>

          {filtered.length === 0 ? (
            <Box sx={{ py: 6, textAlign: 'center' }}>
              <Typography color="text.secondary">No notifications match your filters.</Typography>
            </Box>
          ) : (
            <>
              <Grid container spacing={2}>
                {pageItems.map((n) => (
                  <Grid size={{ xs: 12, md: 6 }} key={n.id}>
                    <NotificationCard
                      notification={n}
                      onMarkRead={handleMarkRead}
                      onOpen={setModalN}
                      showAbsoluteTime
                    />
                  </Grid>
                ))}
              </Grid>
              <Stack alignItems="center" sx={{ pt: 2 }}>
                <Pagination
                  count={pageCount}
                  page={currentPage}
                  onChange={(_, p) => setPage(p)}
                  color="primary"
                  shape="rounded"
                />
              </Stack>
            </>
          )}
        </Stack>

        <SnackbarAlert
          open={snack.open}
          message={snack.message}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
        />

        <NotificationDetailModal
          open={Boolean(modalN)}
          notification={modalN}
          onClose={() => setModalN(null)}
          onMarkRead={handleMarkRead}
        />
      </Container>
    </Box>
  );
}
