import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme/theme';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './pages/DashboardPage';
import {
  PropertiesPage,
  ShipmentsPage,
  CustomersPage,
  SettingsPage,
} from './pages/ModulePages';

/**
 * Main Application Component
 * Restored with ThemeProvider, CssBaseline, MainLayout, and tab routing.
 */
function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'properties':
        return <PropertiesPage />;
      case 'shipments':
        return <ShipmentsPage />;
      case 'customers':
        return <CustomersPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MainLayout activeTab={activeTab} onTabChange={setActiveTab}>
        {renderActivePage()}
      </MainLayout>
    </ThemeProvider>
  );
}

export default App;
