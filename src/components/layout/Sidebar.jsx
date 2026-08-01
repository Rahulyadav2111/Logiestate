import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
  Toolbar,
  useTheme,
  useMediaQuery,
  Stack,
} from '@mui/material';
import { navigationItems } from '../../data/mockData';
import IconRenderer from '../common/IconRenderer';

const Sidebar = ({
  open,
  onClose,
  activeTab = 'dashboard',
  onTabChange,
  drawerWidth = 250,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const drawerContent = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRight: '1px solid rgba(0, 0, 0, 0.06)',
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />

      <Box sx={{ px: 2.5, pt: 2.5, pb: 1 }}>
        <Typography
          variant="caption"
          sx={{
            px: 1,
            color: '#8A8580',
            fontWeight: 600,
            fontSize: '0.68rem',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          Menu
        </Typography>
      </Box>

      <List sx={{ px: 1.5, flexGrow: 1 }}>
        {navigationItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <ListItem key={item.id} disablePadding sx={{ mb: 0.3 }}>
              <ListItemButton
                onClick={() => {
                  if (onTabChange) {
                    onTabChange(item.id);
                  }
                  if (isMobile && onClose) {
                    onClose();
                  }
                }}
                selected={isActive}
                sx={{
                  borderRadius: '8px',
                  py: 1,
                  px: 1.8,
                  transition: 'background-color 0.15s ease, color 0.15s ease',
                  backgroundColor: isActive ? '#F2EFE9' : 'transparent',
                  color: isActive ? '#1A1817' : '#6E6A67',
                  '&:hover': {
                    backgroundColor: isActive ? '#EBE8E2' : '#F7F6F4',
                    color: '#1A1817',
                  },
                  '&.Mui-selected': {
                    backgroundColor: '#F2EFE9',
                    '&:hover': {
                      backgroundColor: '#EBE8E2',
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 34,
                    color: isActive ? '#1A1817' : '#6E6A67',
                  }}
                >
                  <IconRenderer iconName={item.iconName} sx={{ fontSize: 19 }} />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '-0.01em',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ my: 1, borderColor: 'rgba(0, 0, 0, 0.06)' }} />

      <Box
        sx={{
          p: 2,
          m: 1.5,
          borderRadius: '10px',
          backgroundColor: '#F7F6F4',
          border: '1px solid rgba(0, 0, 0, 0.05)',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              backgroundColor: '#3B5249',
            }}
          />
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1A1817', fontSize: '0.8rem' }}>
            System Operational
          </Typography>
        </Stack>
        <Typography variant="body2" sx={{ fontSize: '0.74rem', color: '#6E6A67', lineHeight: 1.4 }}>
          248 properties live-syncing across 14 regions.
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      aria-label="dashboard navigation folders"
    >
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            borderRight: 'none',
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
