import React from 'react';
import { Box, Typography, Stack, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import SummaryCardsGrid from '../components/dashboard/SummaryCardsGrid';
import RecentPropertiesTable from '../components/dashboard/RecentPropertiesTable';
import RecentShipmentsTable from '../components/dashboard/RecentShipmentsTable';
import RecentActivitiesList from '../components/dashboard/RecentActivitiesList';

/**
 * Editorial Dashboard Page
 * Uses 100% Full Width of the page for all tables, cards, and sections
 * eliminating any extra whitespace or unbalanced margins on the right.
 */
const DashboardPage = () => {
  return (
    <Box sx={{ pb: 6, width: '100%', overflowX: 'hidden' }}>
      {/* Editorial Page Header */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 800,
              color: '#1A1817',
              letterSpacing: '-0.03em',
              mb: 0.5,
              fontSize: { xs: '1.5rem', sm: '1.85rem' },
            }}
          >
            Dashboard
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: '#6E6A67',
              fontSize: { xs: '0.85rem', sm: '0.92rem' },
              fontWeight: 500,
            }}
          >
            Real-time logistics portfolio, property leases, and active driver shipments.
          </Typography>
        </Box>

        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            width: { xs: '100%', sm: 'auto' },
            pt: { xs: 0.5, sm: 0 },
          }}
        >
          <Button
            variant="outlined"
            startIcon={<FileDownloadOutlinedIcon sx={{ fontSize: 18 }} />}
            sx={{
              flex: { xs: 1, sm: 'initial' },
              borderColor: 'rgba(0, 0, 0, 0.12)',
              color: '#1A1817',
              backgroundColor: '#FFFFFF',
              px: 2.2,
              py: 1,
              fontWeight: 600,
              '&:hover': {
                borderColor: 'rgba(0, 0, 0, 0.22)',
                backgroundColor: '#FAFAF8',
              },
            }}
          >
            Export
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon sx={{ fontSize: 18 }} />}
            sx={{
              flex: { xs: 1, sm: 'initial' },
              backgroundColor: '#1A1817',
              color: '#FFFFFF',
              px: 2.5,
              py: 1,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: '#0F0E0D',
              },
            }}
          >
            New Shipment
          </Button>
        </Stack>
      </Stack>

      {/* Row 1: Key Performance Indicator Summary Cards - 100% Full Width */}
      <Box sx={{ mb: 4, width: '100%' }}>
        <SummaryCardsGrid />
      </Box>

      {/* Row 2: Recent Properties Table - 100% Full Width */}
      <Box sx={{ mb: 4, width: '100%' }}>
        <RecentPropertiesTable />
      </Box>

      {/* Row 3: Recent Shipments & Fleet Table - 100% Full Width */}
      <Box sx={{ mb: 4, width: '100%' }}>
        <RecentShipmentsTable />
      </Box>

      {/* Row 4: Activity Feed - 100% Full Width */}
      <Box sx={{ width: '100%' }}>
        <RecentActivitiesList />
      </Box>
    </Box>
  );
};

export default DashboardPage;
