import React from 'react';
import { Box, Typography, Card, CardContent, Stack, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RecentPropertiesTable from '../components/dashboard/RecentPropertiesTable';
import RecentShipmentsTable from '../components/dashboard/RecentShipmentsTable';

export const PropertiesPage = () => {
  return (
    <Box sx={{ pb: 6, width: '100%' }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700, mb: 0.4 }}>
            Properties Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage and inspect your real estate logistics portfolio
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
        >
          Add Property
        </Button>
      </Stack>
      <RecentPropertiesTable />
    </Box>
  );
};

export const ShipmentsPage = () => {
  return (
    <Box sx={{ pb: 6, width: '100%' }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700, mb: 0.4 }}>
            Shipments &amp; Fleet
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Track active driver freight and schedule new deliveries
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
        >
          Schedule Shipment
        </Button>
      </Stack>
      <RecentShipmentsTable />
    </Box>
  );
};

export const CustomersPage = () => {
  return (
    <Box sx={{ pb: 6, width: '100%' }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700, mb: 0.4 }}>
            Customer Directory
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage corporate shipping clients and leasing accounts
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
        >
          New Customer
        </Button>
      </Stack>
      <Card sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700, mb: 1 }}>
            1,840 Registered Corporate Customers
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 480, mx: 'auto', lineHeight: 1.6 }}>
            All customer leasing agreements and shipment accounts are synced across your logistics network.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export const SettingsPage = () => {
  return (
    <Box sx={{ pb: 6, width: '100%' }}>
      <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700, mb: 0.4 }}>
        Dashboard Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Configure theme preferences, notifications, and company profile
      </Typography>
      <Card sx={{ p: 3, borderRadius: 3, maxWidth: 600 }}>
        <CardContent>
          <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700, mb: 1 }}>
            System Configuration
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Current Theme: Editorial Real Estate (MUI Paper background with Graphite Black primary color, Taupe accents, and organic rounded cards).
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};
