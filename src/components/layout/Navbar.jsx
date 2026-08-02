import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  InputBase,
  Badge,
  Avatar,
  Stack,
  useMediaQuery,
  useTheme,
  Collapse,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import ApartmentIcon from '@mui/icons-material/Apartment';

const SearchContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  borderRadius: 24,
  backgroundColor: theme.palette.action.hover,
  border: '1px solid transparent',
  transition: 'all 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  paddingRight: theme.spacing(1.5),
  '&:hover': {
    backgroundColor: theme.palette.action.selected,
    borderColor: theme.palette.divider,
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    width: '240px',
  },
  [theme.breakpoints.up('md')]: {
    width: '360px',
  },
}));

const MobileSearchContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  borderRadius: 20,
  backgroundColor: theme.palette.action.hover,
  border: `1px solid ${theme.palette.divider}`,
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0.5, 1.5),
}));

const SearchIconWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: theme.palette.text.primary,
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.1, 1.5, 1.1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    fontSize: '0.875rem',
    fontWeight: 500,
  },
}));

const Navbar = ({ onToggleSidebar, drawerWidth = 250 }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTabletOrMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleToggleMobileSearch = () => {
    setMobileSearchOpen((prev) => !prev);
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(10px)',
        color: 'text.primary',
        borderBottom: 1,
        borderColor: 'divider',
        zIndex: theme.zIndex.drawer + 1,
        width: '100%',
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 64, md: 72 },
          px: { xs: 2, sm: 3, md: 4 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 1.5 }}>
          {isTabletOrMobile && (
            <IconButton
              color="inherit"
              aria-label="open navigation"
              edge="start"
              onClick={onToggleSidebar}
              sx={{
                color: 'text.primary',
                p: { xs: 0.8, sm: 1 },
              }}
            >
              <MenuIcon fontSize="small" />
            </IconButton>
          )}

          <Stack
            direction="row"
            alignItems="center"
            spacing={1.2}
            sx={{
              minWidth: { xs: 'auto', md: drawerWidth - 32 },
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: '8px',
                bgcolor: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'primary.contrastText',
              }}
            >
              <ApartmentIcon sx={{ fontSize: 18 }} />
            </Box>
            <Typography
              variant="h6"
              noWrap
              color="text.primary"
              sx={{
                fontWeight: 700,
                letterSpacing: '-0.03em',
                fontSize: { xs: '1.05rem', sm: '1.15rem' },
              }}
            >
              LogiEstate.
            </Typography>
          </Stack>
        </Stack>

        {!isMobile && (
          <Box
            sx={{
              flexGrow: 1,
              display: 'flex',
              justifyContent: 'flex-start',
              mx: { sm: 2, md: 4 },
            }}
          >
            <SearchContainer>
              <SearchIconWrapper>
                <SearchIcon sx={{ fontSize: 18 }} />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search properties, shipments..."
                inputProps={{ 'aria-label': 'search' }}
              />
              <Box
                component="span"
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  alignItems: 'center',
                  px: 0.8,
                  py: 0.3,
                  borderRadius: 1,
                  bgcolor: 'action.selected',
                  color: 'text.secondary',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  fontFamily: 'monospace',
                }}
              >
                ⌘K
              </Box>
            </SearchContainer>
          </Box>
        )}

        <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 1.5 }}>
          {isMobile && (
            <IconButton
              size="small"
              onClick={handleToggleMobileSearch}
              aria-label="search"
              sx={{
                color: mobileSearchOpen ? 'text.primary' : 'text.secondary',
                bgcolor: mobileSearchOpen ? 'action.hover' : 'transparent',
                width: 38,
                height: 38,
              }}
            >
              {mobileSearchOpen ? <CloseIcon fontSize="small" /> : <SearchIcon fontSize="small" />}
            </IconButton>
          )}

          <IconButton
            size="small"
            aria-label="notifications"
            sx={{
              color: 'text.secondary',
              width: { xs: 38, sm: 40 },
              height: { xs: 38, sm: 40 },
              '&:hover': {
                bgcolor: 'action.hover',
                color: 'text.primary',
              },
            }}
          >
            <Badge
              badgeContent={3}
              sx={{
                '& .MuiBadge-badge': {
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  fontWeight: 600,
                  fontSize: '0.65rem',
                  minWidth: 16,
                  height: 16,
                },
              }}
            >
              <NotificationsOutlinedIcon sx={{ fontSize: 20 }} />
            </Badge>
          </IconButton>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1.2}
            sx={{
              pl: { xs: 0, sm: 0.5 },
              py: 0.4,
              pr: { xs: 0, md: 1 },
              borderRadius: '24px',
              cursor: 'pointer',
              transition: 'background-color 0.15s ease',
              '&:hover': {
                bgcolor: 'action.hover',
              },
            }}
          >
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              variant="dot"
              sx={{
                '& .MuiBadge-badge': {
                  bgcolor: 'success.main',
                  color: 'success.main',
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                },
              }}
            >
              <Avatar
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Alex Driver"
                sx={{
                  width: { xs: 34, sm: 36 },
                  height: { xs: 34, sm: 36 },
                  border: 1,
                  borderColor: 'divider',
                }}
              />
            </Badge>
            <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'left' }}>
              <Typography
                variant="subtitle2"
                color="text.primary"
                sx={{
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  lineHeight: 1.2,
                }}
              >
                Alex Driver
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Toolbar>

      {isMobile && (
        <Collapse in={mobileSearchOpen}>
          <Box
            sx={{
              px: 2,
              py: 1.2,
              bgcolor: 'background.paper',
              borderTop: 1,
              borderColor: 'divider',
            }}
          >
            <MobileSearchContainer>
              <SearchIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 18 }} />
              <InputBase
                placeholder="Search properties, shipments, drivers..."
                fullWidth
                autoFocus={mobileSearchOpen}
                sx={{ fontSize: '0.875rem', color: 'text.primary', fontWeight: 500 }}
                inputProps={{ 'aria-label': 'mobile search' }}
              />
            </MobileSearchContainer>
          </Box>
        </Collapse>
      )}
    </AppBar>
  );
};

export default Navbar;
