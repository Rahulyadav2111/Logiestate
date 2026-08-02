import React, { useState } from 'react';
import { Box, Toolbar } from '@mui/material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const DRAWER_WIDTH = 250;

/**
 * Main Layout wrapper component
 * Connects Top AppBar (Navbar), Left Sidebar, and responsive content area.
 * Uses 100% full width of the page without artificial max-width constraints.
 */
const MainLayout = ({ children, activeTab, onTabChange }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleSidebar = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        bgcolor: 'background.default',
        width: '100%',
        overflowX: 'hidden',
      }}
    >
      <Navbar onToggleSidebar={handleToggleSidebar} drawerWidth={DRAWER_WIDTH} />

      <Sidebar
        open={mobileOpen}
        onClose={handleToggleSidebar}
        activeTab={activeTab}
        onTabChange={onTabChange}
        drawerWidth={DRAWER_WIDTH}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          width: { xs: '100%', md: `calc(100% - ${DRAWER_WIDTH}px)` },
          minWidth: 0,
          overflowX: 'hidden',
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />

        <Box sx={{ width: '100%' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
