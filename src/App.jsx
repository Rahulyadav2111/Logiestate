import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  Box,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Chip,
  Avatar,
  Stack,
  Divider,
  IconButton,
  TextField,
  Badge,
  Tooltip,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ApartmentIcon from '@mui/icons-material/Apartment';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import SettingsIcon from '@mui/icons-material/Settings';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import DescriptionIcon from '@mui/icons-material/Description';
import BuildIcon from '@mui/icons-material/Build';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import theme from './theme/theme';
import {
  navigationItems,
  summaryCardsData,
  recentPropertiesData,
  recentShipmentsData,
  recentActivitiesData,
  getStatusChipProps,
} from './data/mockData';

const ICON_MAP = {
  Dashboard: <DashboardIcon />,
  Apartment: <ApartmentIcon />,
  LocalShipping: <LocalShippingIcon />,
  PeopleAlt: <PeopleAltIcon />,
  Settings: <SettingsIcon />,
  AttachMoney: <AttachMoneyIcon />,
  Description: <DescriptionIcon />,
  Build: <BuildIcon />,
  PersonAdd: <PersonAddIcon />,
  CheckCircle: <CheckCircleIcon />,
};

/**
 * Main App Component
 * Built using 100% Material-UI components directly with ZERO extra custom components or wrappers.
 */
function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', pt: { xs: 2, sm: 8 } }}>
      <List sx={{ px: 2, pt: 1 }}>
        {navigationItems.map((item) => {
          const selected = activeTab === item.id;
          return (
            <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={selected}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileOpen(false);
                }}
                sx={{
                  borderRadius: 2,
                  py: 1.2,
                  px: 2,
                  color: selected ? 'primary.main' : 'text.secondary',
                  bgcolor: selected ? 'action.selected' : 'transparent',
                  '&:hover': {
                    bgcolor: 'action.hover',
                    color: 'text.primary',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 36,
                    color: selected ? 'primary.main' : 'text.secondary',
                  }}
                >
                  {ICON_MAP[item.iconName] || <DashboardIcon />}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: selected ? 700 : 500,
                    fontSize: '0.88rem',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ p: 2, m: 2, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.default' }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <Chip label="Operational" color="success" size="small" sx={{ fontWeight: 700, height: 20 }} />
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
            v2.4.0
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.primary" sx={{ fontWeight: 700 }}>
          Real Estate Logistics SaaS
        </Typography>
        <Typography variant="caption" color="text.secondary">
          100% Material-UI Architecture
        </Typography>
      </Box>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', width: '100%', bgcolor: 'background.default' }}>
        {/* Top Navbar */}
        <AppBar
          position="fixed"
          color="inherit"
          elevation={0}
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            zIndex: (t) => t.zIndex.drawer + 1,
            bgcolor: 'background.paper',
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3 } }}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 1, display: { sm: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
              <LocalShippingIcon color="primary" sx={{ fontSize: 26 }} />
              <Typography variant="h6" color="text.primary" sx={{ fontWeight: 800, letterSpacing: '-0.025em' }}>
                LogiEstate
              </Typography>
              <Chip label="ENTERPRISE" color="primary" size="small" sx={{ fontWeight: 700, fontSize: '0.65rem', height: 20 }} />
            </Stack>

            <Stack direction="row" spacing={1.5} alignItems="center">
              <Tooltip title="Notifications">
                <IconButton color="default" sx={{ bgcolor: 'action.hover', border: 1, borderColor: 'divider' }}>
                  <Badge badgeContent={2} color="primary">
                    <NotificationsOutlinedIcon sx={{ fontSize: 20 }} />
                  </Badge>
                </IconButton>
              </Tooltip>
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                }}
              >
                LE
              </Avatar>
            </Stack>
          </Toolbar>
        </AppBar>

        {/* Mobile Temporary Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: 260,
              bgcolor: 'background.paper',
            },
          }}
        >
          {drawerContent}
        </Drawer>

        {/* Desktop Permanent Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            width: 260,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: 260,
              boxSizing: 'border-box',
              borderRight: 1,
              borderColor: 'divider',
              bgcolor: 'background.paper',
              pt: 8,
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>

        {/* Main Content Area */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2.5, sm: 3.5, md: 4 },
            mt: 8,
            width: { xs: '100%', sm: 'calc(100% - 260px)' },
            minWidth: 0,
            overflowX: 'hidden',
          }}
        >
          {activeTab === 'dashboard' && (
            <Box sx={{ width: '100%', pb: 6 }}>
              {/* Header Section */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={2}
                sx={{ mb: 4 }}
              >
                <Box>
                  <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, letterSpacing: '-0.03em', mb: 0.5 }}>
                    Dashboard
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                    Real-time logistics portfolio, property leases, and active driver shipments.
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1.5}>
                  <Button
                    variant="outlined"
                    startIcon={<FileDownloadOutlinedIcon sx={{ fontSize: 18 }} />}
                    sx={{ borderColor: 'divider', bgcolor: 'background.paper' }}
                  >
                    Export
                  </Button>
                  <Button variant="contained" color="primary" startIcon={<AddIcon sx={{ fontSize: 18 }} />}>
                    New Shipment
                  </Button>
                </Stack>
              </Stack>

              {/* KPI Summary Cards Grid */}
              <Grid container spacing={3} sx={{ mb: 4 }}>
                {summaryCardsData.map((card) => (
                  <Grid item xs={12} sm={6} md={3} key={card.id}>
                    <Card
                      elevation={0}
                      sx={{
                        height: '100%',
                        border: 1,
                        borderColor: 'divider',
                        borderRadius: 3,
                        bgcolor: 'background.paper',
                      }}
                    >
                      <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 0.6, textTransform: 'uppercase' }}>
                              {card.title}
                            </Typography>
                            <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, letterSpacing: '-0.03em' }}>
                              {card.value}
                            </Typography>
                          </Box>
                          <Avatar
                            variant="rounded"
                            sx={{
                              width: 42,
                              height: 42,
                              bgcolor: card.backgroundColor,
                              color: card.color,
                            }}
                          >
                            {ICON_MAP[card.iconName] || <DashboardIcon />}
                          </Avatar>
                        </Stack>
                        <Stack direction="row" alignItems="center" spacing={0.5} sx={{ pt: 1.5, borderTop: 1, borderColor: 'divider' }}>
                          <TrendingUpIcon sx={{ fontSize: 16, color: 'success.main' }} />
                          <Typography variant="caption" color="success.main" sx={{ fontWeight: 600 }}>
                            {card.change}
                          </Typography>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              {/* Recent Properties Table */}
              <Card elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3, mb: 4 }}>
                <Box sx={{ p: 2.5, borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700 }}>
                    Recent Properties
                  </Typography>
                  <Button size="small" variant="outlined" sx={{ borderColor: 'divider' }}>
                    View All
                  </Button>
                </Box>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>PROPERTY NAME</TableCell>
                        <TableCell>LOCATION</TableCell>
                        <TableCell>STATUS</TableCell>
                        <TableCell align="right">MONTHLY LEASE</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentPropertiesData.map((property) => (
                        <TableRow key={property.id} hover>
                          <TableCell sx={{ fontWeight: 600, color: 'text.primary' }}>{property.propertyName}</TableCell>
                          <TableCell sx={{ color: 'text.secondary' }}>{property.city}</TableCell>
                          <TableCell>
                            <Chip {...getStatusChipProps(property.status)} size="small" />
                          </TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: 'text.primary' }}>
                            {property.price}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Card>

              {/* Recent Shipments Table */}
              <Card elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3, mb: 4 }}>
                <Box sx={{ p: 2.5, borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700 }}>
                    Recent Shipments & Fleet
                  </Typography>
                  <Button size="small" variant="outlined" sx={{ borderColor: 'divider' }}>
                    View All
                  </Button>
                </Box>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>SHIPMENT ID</TableCell>
                        <TableCell>DESTINATION PROPERTY</TableCell>
                        <TableCell>DRIVER</TableCell>
                        <TableCell>STATUS</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentShipmentsData.map((shipment) => (
                        <TableRow key={shipment.id} hover>
                          <TableCell sx={{ fontWeight: 700, color: 'primary.main' }}>{shipment.id}</TableCell>
                          <TableCell sx={{ color: 'text.primary', fontWeight: 500 }}>{shipment.property}</TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar src={shipment.avatarUrl} alt={shipment.driver} sx={{ width: 30, height: 30 }} />
                              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                {shipment.driver}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip {...getStatusChipProps(shipment.status)} size="small" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Card>

              {/* Recent Activities List */}
              <Card elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
                <Box sx={{ p: 2.5, borderBottom: 1, borderColor: 'divider' }}>
                  <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700 }}>
                    Activity Feed
                  </Typography>
                </Box>
                <List disablePadding>
                  {recentActivitiesData.map((activity, index) => (
                    <React.Fragment key={activity.id}>
                      <ListItem sx={{ py: 2, px: 2.5 }}>
                        <ListItemIcon sx={{ minWidth: 48 }}>
                          <Avatar
                            variant="rounded"
                            sx={{
                              width: 38,
                              height: 38,
                              bgcolor: activity.backgroundColor,
                              color: activity.color,
                            }}
                          >
                            {ICON_MAP[activity.iconName] || <DashboardIcon />}
                          </Avatar>
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 700 }}>
                              {activity.title}
                            </Typography>
                          }
                          secondary={
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>
                              {activity.description}
                            </Typography>
                          }
                        />
                        <Chip label={activity.time} size="small" variant="outlined" sx={{ fontWeight: 600, borderColor: 'divider' }} />
                      </ListItem>
                      {index < recentActivitiesData.length - 1 && <Divider component="li" />}
                    </React.Fragment>
                  ))}
                </List>
              </Card>
            </Box>
          )}

          {activeTab === 'properties' && (
            <Box sx={{ width: '100%', pb: 6 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                  <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, mb: 0.5 }}>
                    Properties Portfolio
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                    Manage real estate leases, warehouses, and industrial parks.
                  </Typography>
                </Box>
                <Button variant="contained" color="primary" startIcon={<AddIcon />}>
                  Add Property
                </Button>
              </Stack>
              <Card elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>PROPERTY NAME</TableCell>
                        <TableCell>CITY</TableCell>
                        <TableCell>STATUS</TableCell>
                        <TableCell align="right">MONTHLY LEASE</TableCell>
                        <TableCell align="right">ACTIONS</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentPropertiesData.map((property) => (
                        <TableRow key={property.id} hover>
                          <TableCell sx={{ fontWeight: 600, color: 'text.primary' }}>{property.propertyName}</TableCell>
                          <TableCell sx={{ color: 'text.secondary' }}>{property.city}</TableCell>
                          <TableCell>
                            <Chip {...getStatusChipProps(property.status)} size="small" />
                          </TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: 'text.primary' }}>
                            {property.price}
                          </TableCell>
                          <TableCell align="right">
                            <Button size="small" variant="outlined" sx={{ borderColor: 'divider' }}>
                              Manage
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Card>
            </Box>
          )}

          {activeTab === 'shipments' && (
            <Box sx={{ width: '100%', pb: 6 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                  <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, mb: 0.5 }}>
                    Logistics & Shipments
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                    Live shipment tracking and fleet management.
                  </Typography>
                </Box>
                <Button variant="contained" color="primary" startIcon={<AddIcon />}>
                  New Dispatch
                </Button>
              </Stack>
              <Card elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>SHIPMENT ID</TableCell>
                        <TableCell>PROPERTY</TableCell>
                        <TableCell>DRIVER</TableCell>
                        <TableCell>STATUS</TableCell>
                        <TableCell align="right">ACTIONS</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentShipmentsData.map((shipment) => (
                        <TableRow key={shipment.id} hover>
                          <TableCell sx={{ fontWeight: 700, color: 'primary.main' }}>{shipment.id}</TableCell>
                          <TableCell sx={{ color: 'text.primary', fontWeight: 500 }}>{shipment.property}</TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar src={shipment.avatarUrl} alt={shipment.driver} sx={{ width: 30, height: 30 }} />
                              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                {shipment.driver}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip {...getStatusChipProps(shipment.status)} size="small" />
                          </TableCell>
                          <TableCell align="right">
                            <Button size="small" variant="outlined" sx={{ borderColor: 'divider' }}>
                              Track
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Card>
            </Box>
          )}

          {activeTab === 'customers' && (
            <Box sx={{ width: '100%', pb: 6 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                  <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, mb: 0.5 }}>
                    Corporate Customers
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                    Enterprise freight partners and tenant directory.
                  </Typography>
                </Box>
                <Button variant="contained" color="primary" startIcon={<AddIcon />}>
                  Add Customer
                </Button>
              </Stack>
              <Grid container spacing={3}>
                {['Apex Global Freight Corp', 'Summit Real Estate Holdings', 'Vanguard Industrial Logistics', 'Prime Distribution Network'].map((client, idx) => (
                  <Grid item xs={12} sm={6} key={idx}>
                    <Card elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3, p: 3 }}>
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                        <Avatar sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', fontWeight: 700 }}>
                          {client.substring(0, 2).toUpperCase()}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                            {client}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Enterprise Account #{1042 + idx}
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Chip label="Active Enterprise" color="success" size="small" sx={{ fontWeight: 600 }} />
                        <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                          24 Active Leases
                        </Typography>
                      </Stack>
                      <Button variant="outlined" size="small" fullWidth sx={{ borderColor: 'divider', fontWeight: 600 }}>
                        View Contract
                      </Button>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {activeTab === 'settings' && (
            <Box sx={{ width: '100%', pb: 6 }}>
              <Box sx={{ mb: 4 }}>
                <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, mb: 0.5 }}>
                  System Settings
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                  Configure organization preferences, notification channels, and security settings.
                </Typography>
              </Box>
              <Card elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3, p: 3, maxWidth: 650 }}>
                <Stack spacing={3}>
                  <TextField fullWidth label="Organization Name" defaultValue="LogiEstate Operations Inc." variant="outlined" size="small" />
                  <TextField fullWidth label="Administrator Email" defaultValue="admin@logiestate.io" variant="outlined" size="small" />
                  <Divider />
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        Email Notifications
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Receive instant email alerts for shipment status updates.
                      </Typography>
                    </Box>
                    <Chip label="Enabled" color="success" size="small" sx={{ fontWeight: 700 }} />
                  </Stack>
                  <Divider />
                  <Button variant="contained" color="primary" sx={{ alignSelf: 'flex-start' }}>
                    Save Settings
                  </Button>
                </Stack>
              </Card>
            </Box>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
