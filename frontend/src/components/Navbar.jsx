import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import AppBar from '@mui/material/AppBar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useLayoutRefresh } from '../hooks/useLayoutRefresh.js';
import { getUnreadCount } from '../services/notificationService';
import ThemeToggle from './ThemeToggle.jsx';

const navLinkSx = (active) => ({
  fontWeight: 600,
  borderRadius: 2,
  px: 1.5,
  py: 0.75,
  color: 'inherit',
  textDecoration: 'none',
  bgcolor: active ? (t) => alpha(t.palette.primary.main, 0.14) : 'transparent',
  '&:hover': {
    bgcolor: (t) => alpha(t.palette.primary.main, 0.1),
  },
});

export default function Navbar({ onToggleTheme }) {
  const location = useLocation();
  const isMobile = useMediaQuery((t) => t.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const { version } = useLayoutRefresh();

  useEffect(() => {
    let cancelled = false;
    getUnreadCount().then((n) => {
      if (!cancelled) setUnread(n);
    });
    return () => {
      cancelled = true;
    };
  }, [version, location.pathname]);

  const handleDrawerToggle = () => setMobileOpen((o) => !o);

  const links = [
    { to: '/', label: 'Dashboard' },
    { to: '/notifications', label: 'Notifications', badge: unread },
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', pt: 2 }}>
      <Stack direction="row" alignItems="center" justifyContent="center" spacing={1} sx={{ px: 2, pb: 2 }}>
        <CampaignRoundedIcon color="primary" />
        <Typography variant="h6" fontWeight={800}>
          Campus Notify
        </Typography>
      </Stack>
      <Divider />
      <List>
        {links.map(({ to, label, badge }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            selected={location.pathname === to}
          >
            <ListItemText primary={label} />
            {badge > 0 && to === '/notifications' && (
              <Badge badgeContent={badge} color="primary" sx={{ mr: 1 }} />
            )}
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          zIndex: (t) => t.zIndex.drawer + 1,
          borderBottom: 1,
          borderColor: 'divider',
          backgroundColor: (t) =>
            t.palette.mode === 'dark' ? alpha('#0b1120', 0.85) : alpha('#ffffff', 0.85),
          backdropFilter: 'blur(12px)',
          transition: 'background-color 0.35s ease, border-color 0.35s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ py: 1, gap: 2 }}>
            {isMobile && (
              <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} aria-label="open menu">
                <MenuRoundedIcon />
              </IconButton>
            )}

            <Stack direction="row" alignItems="center" spacing={1.25} sx={{ flexGrow: isMobile ? 1 : 0 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  boxShadow: 2,
                }}
              >
                <CampaignRoundedIcon fontSize="small" />
              </Box>
              <Typography variant="h6" fontWeight={800} letterSpacing={-0.5} noWrap>
                Campus Notify
              </Typography>
            </Stack>

            {!isMobile && (
              <Stack direction="row" spacing={0.5} sx={{ ml: 3, flexGrow: 1 }}>
                {links.map(({ to, label, badge }) => {
                  const active = location.pathname === to;
                  return (
                    <Badge
                      key={to}
                      badgeContent={to === '/notifications' && badge > 0 ? badge : 0}
                      color="error"
                      invisible={to !== '/notifications' || badge === 0}
                    >
                      <Button
                        component={NavLink}
                        to={to}
                        sx={navLinkSx(active)}
                        style={{ WebkitTapHighlightColor: 'transparent' }}
                      >
                        {label}
                      </Button>
                    </Badge>
                  );
                })}
              </Stack>
            )}

            <Box sx={{ ml: 'auto' }} />

            <Tooltip title="Unread notifications (priority inbox uses unread items first)" arrow>
              <Badge badgeContent={unread} color="error" max={99} invisible={unread === 0}>
                <Box
                  component="span"
                  sx={{
                    minWidth: 36,
                    height: 36,
                    borderRadius: 2,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                    px: 1,
                    border: 1,
                    borderColor: 'divider',
                    color: 'text.secondary',
                  }}
                  aria-label={`${unread} unread`}
                >
                  Inbox
                </Box>
              </Badge>
            </Tooltip>

            <ThemeToggle onToggle={onToggleTheme} />
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
