import { createTheme } from '@mui/material/styles';

const brand = {
  primary: '#1565c0',
  placement: '#2e7d32',
  result: '#1565c0',
  event: '#ef6c00',
};

export function createAppTheme(mode) {
  return createTheme({
    palette: {
      mode,
      primary: { main: brand.primary },
      secondary: { main: brand.event },
      success: { main: brand.placement },
      ...(mode === 'light'
        ? {
            background: {
              default: '#f5f7fb',
              paper: '#ffffff',
            },
          }
        : {
            background: {
              default: '#0b1120',
              paper: '#111827',
            },
          }),
    },
    typography: {
      fontFamily: '"DM Sans", "Roboto", "Helvetica", "Arial", sans-serif',
      h4: { fontWeight: 700, letterSpacing: -0.5 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
    },
    shape: { borderRadius: 14 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            transition: 'background-color 0.35s ease, color 0.35s ease',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 12,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
          },
        },
      },
    },
  });
}

export const typeChipSx = (type, mode) => {
  const isDark = mode === 'dark';
  const base = { fontWeight: 700 };
  switch (type) {
    case 'Placement':
      return {
        ...base,
        bgcolor: isDark ? 'rgba(46, 125, 50, 0.28)' : 'rgba(46, 125, 50, 0.14)',
        color: isDark ? '#81c784' : '#2e7d32',
        borderColor: isDark ? 'rgba(129, 199, 132, 0.45)' : 'rgba(46, 125, 50, 0.35)',
      };
    case 'Result':
      return {
        ...base,
        bgcolor: isDark ? 'rgba(21, 101, 192, 0.35)' : 'rgba(21, 101, 192, 0.12)',
        color: isDark ? '#90caf9' : '#1565c0',
        borderColor: isDark ? 'rgba(144, 202, 249, 0.45)' : 'rgba(21, 101, 192, 0.35)',
      };
    case 'Event':
      return {
        ...base,
        bgcolor: isDark ? 'rgba(239, 108, 0, 0.32)' : 'rgba(239, 108, 0, 0.12)',
        color: isDark ? '#ffb74d' : '#ef6c00',
        borderColor: isDark ? 'rgba(255, 183, 77, 0.5)' : 'rgba(239, 108, 0, 0.35)',
      };
    default:
      return base;
  }
};
