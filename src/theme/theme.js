import { createTheme } from '@mui/material/styles';
import { blue, grey, green, orange, red, common } from '@mui/material/colors';

/**
 * Real Estate Logistics Theme using 100% MUI Basic Colors
 * Uses built-in @mui/material/colors (blue, grey, green, orange, red, common) with zero custom hex codes.
 */
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: blue[700],
      light: blue[500],
      dark: blue[900],
      contrastText: common.white,
    },
    secondary: {
      main: grey[700],
      light: grey[500],
      dark: grey[900],
      contrastText: common.white,
    },
    success: {
      main: green[700],
      light: green[50],
      dark: green[900],
      contrastText: common.white,
    },
    info: {
      main: blue[600],
      light: blue[50],
      dark: blue[900],
      contrastText: common.white,
    },
    warning: {
      main: orange[700],
      light: orange[50],
      dark: orange[900],
      contrastText: common.white,
    },
    error: {
      main: red[700],
      light: red[50],
      dark: red[900],
      contrastText: common.white,
    },
    background: {
      default: grey[100],
      paper: common.white,
    },
    text: {
      primary: grey[900],
      secondary: grey[700],
    },
    divider: grey[300],
    action: {
      hover: grey[100],
      selected: grey[200],
      disabled: grey[400],
      disabledBackground: grey[200],
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,
    h4: {
      fontWeight: 700,
      fontSize: '1.65rem',
      letterSpacing: '-0.025em',
      lineHeight: 1.25,
    },
    h5: {
      fontWeight: 700,
      fontSize: '1.25rem',
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
      letterSpacing: '-0.015em',
    },
    subtitle1: {
      fontWeight: 600,
      fontSize: '0.925rem',
    },
    subtitle2: {
      fontWeight: 600,
      fontSize: '0.85rem',
    },
    body1: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.8125rem',
      lineHeight: 1.5,
    },
    caption: {
      fontSize: '0.75rem',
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
          backgroundColor: grey[100],
          color: grey[900],
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        '::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '::-webkit-scrollbar-track': {
          background: grey[100],
        },
        '::-webkit-scrollbar-thumb': {
          background: grey[400],
          borderRadius: '4px',
        },
        '::-webkit-scrollbar-thumb:hover': {
          background: grey[500],
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.025), 0 0 1px rgba(0, 0, 0, 0.08)',
          border: `1px solid ${grey[200]}`,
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
          border: `1px solid ${grey[200]}`,
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: grey[50],
          '& .MuiTableCell-head': {
            fontWeight: 600,
            color: grey[700],
            fontSize: '0.75rem',
            letterSpacing: '0.01em',
            borderBottom: `1px solid ${grey[200]}`,
            padding: '16px 24px',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: grey[200],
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
      },
    },
  },
});

export default theme;
