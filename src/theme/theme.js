import { createTheme } from '@mui/material/styles';

/**
 * Editorial & Human-Designed Real Estate Logistics Theme
 * Sophisticated palette: Graphite Black, Organic Stone Grey, Warm Taupe, Subtle Bronze, and Clean White
 * Designed to feel like an authentic, high-end SaaS application (like Linear, Airbnb, or Compass).
 */
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1A1817', // Deep Warm Graphite / Editorial Black
      light: '#524E4B',
      dark: '#0F0E0D',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#8C827A', // Warm Slate / Architectural Taupe
      light: '#A69E97',
      dark: '#5E5752',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F7F6F4', // editorial warm stone background
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1817', // Soft Jet Black
      secondary: '#6E6A67', // Natural warm slate
    },
    divider: 'rgba(0, 0, 0, 0.07)',
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,
    h4: {
      fontWeight: 700,
      fontSize: '1.65rem',
      color: '#1A1817',
      letterSpacing: '-0.025em',
      lineHeight: 1.25,
    },
    h5: {
      fontWeight: 700,
      fontSize: '1.25rem',
      color: '#1A1817',
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
      color: '#1A1817',
      letterSpacing: '-0.015em',
    },
    subtitle1: {
      fontWeight: 600,
      fontSize: '0.925rem',
      color: '#1A1817',
    },
    subtitle2: {
      fontWeight: 600,
      fontSize: '0.85rem',
      color: '#1A1817',
    },
    body1: {
      fontSize: '0.875rem',
      color: '#1A1817',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.8125rem',
      color: '#6E6A67',
      lineHeight: 1.5,
    },
    caption: {
      fontSize: '0.75rem',
      color: '#8A8580',
      letterSpacing: '0.01em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box',
          margin: 0,
          padding: 0,
        },
        'html, body, #root': {
          minHeight: '100vh',
          width: '100%',
          margin: 0,
          padding: 0,
          fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,
          backgroundColor: '#F7F6F4',
          color: '#1A1817',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        '::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '::-webkit-scrollbar-track': {
          background: '#F7F6F4',
        },
        '::-webkit-scrollbar-thumb': {
          background: '#D5D1CA',
          borderRadius: '4px',
        },
        '::-webkit-scrollbar-thumb:hover': {
          background: '#B8B3AC',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.025), 0 0 1px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          backgroundColor: '#FFFFFF',
          transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        elevation1: {
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.025), 0 0 1px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.06)',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: '#FCFBFA',
          '& .MuiTableCell-head': {
            fontWeight: 600,
            color: '#6E6A67',
            fontSize: '0.75rem',
            letterSpacing: '0.01em',
            borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
            padding: '16px 24px',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(0, 0, 0, 0.05)',
          padding: '16px 24px',
          fontSize: '0.875rem',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          fontSize: '0.75rem',
          borderRadius: 6,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          padding: '8px 18px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        containedPrimary: {
          backgroundColor: '#1A1817',
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: '#0F0E0D',
          },
        },
        outlined: {
          borderColor: 'rgba(0, 0, 0, 0.12)',
          color: '#1A1817',
          '&:hover': {
            backgroundColor: '#F7F6F4',
            borderColor: 'rgba(0, 0, 0, 0.2)',
          },
        },
      },
    },
  },
});

export default theme;
