import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LayoutRefreshProvider } from './context/LayoutRefreshProvider.jsx';
import { useThemeMode } from './hooks/useThemeMode.js';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import { createAppTheme } from './theme/appTheme.js';

export default function App() {
  const { mode, toggleMode } = useThemeMode();
  const theme = createAppTheme(mode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LayoutRefreshProvider>
        <Navbar onToggleTheme={toggleMode} />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LayoutRefreshProvider>
    </ThemeProvider>
  );
}
