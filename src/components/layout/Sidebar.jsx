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
        bgcolor: 'background.paper',
        borderRight: 1,
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />

      <Box sx={{ px: 2.5, pt: 2.5, pb: 1 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            px: 1,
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
                  borderRadius: 2,
                  py: 1,
                  px: 1.8,
                  transition: 'background-color 0.15s ease, color 0.15s ease',
                  bgcolor: isActive ? 'action.selected' : 'transparent',
                  color: isActive ? 'text.primary' : 'text.secondary',
                  '&:hover': {
                    bgcolor: isActive ? 'action.selected' : 'action.hover',
                    color: 'text.primary',
                  },
                  '&.Mui-selected': {
                    bgcolor: 'action.selected',
                    '&:hover': {
                      bgcolor: 'action.hover',
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 34,
                    color: isActive ? 'text.primary' : 'text.secondary',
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

      <Divider sx={{ my: 1, borderColor: 'divider' }} />

      <Box
        sx={{
          p: 2,
          m: 1.5,
          borderRadius: '10px',
          bgcolor: 'background.default',
          border: 1,
          borderColor: 'divider',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              bgcolor: 'success.main',
            }}
          />
          <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
            System Operational
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.74rem', lineHeight: 1.4 }}>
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
