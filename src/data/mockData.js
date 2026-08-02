/**
 * Authentic dummy data for Real Estate Logistics SaaS Dashboard
 * Color Palette: Editorial Graphite, Warm Taupe, Stone Grey, and Organic Natural Accents
 */

export const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', iconName: 'Dashboard' },
  { id: 'properties', label: 'Properties', iconName: 'Apartment' },
  { id: 'shipments', label: 'Shipments', iconName: 'LocalShipping' },
  { id: 'customers', label: 'Customers', iconName: 'PeopleAlt' },
  { id: 'settings', label: 'Settings', iconName: 'Settings' },
];

export const summaryCardsData = [
  {
    id: 1,
    title: 'Total Properties',
    value: '248',
    change: '+12% this month',
    changeType: 'positive',
    iconName: 'Apartment',
    color: 'primary.main',
    backgroundColor: 'action.hover',
  },
  {
    id: 2,
    title: 'Active Shipments',
    value: '42',
    change: '8 in transit today',
    changeType: 'neutral',
    iconName: 'LocalShipping',
    color: 'success.main',
    backgroundColor: 'success.light',
  },
  {
    id: 3,
    title: 'Customers',
    value: '1,840',
    change: '+84 new this month',
    changeType: 'positive',
    iconName: 'PeopleAlt',
    color: 'secondary.main',
    backgroundColor: 'action.selected',
  },
  {
    id: 4,
    title: 'Revenue',
    value: '$5428',
    change: '+18.4% vs last month',
    changeType: 'positive',
    iconName: 'AttachMoney',
    color: 'warning.main',
    backgroundColor: 'warning.light',
  },
];

export const recentPropertiesData = [
  {
    id: 1,
    propertyName: 'Skyline Industrial Park',
    city: 'Chicago, IL',
    status: 'Active',
    price: '$18,500 / mo',
  },
  {
    id: 2,
    propertyName: 'Harbor Logistics Hub',
    city: 'Seattle, WA',
    status: 'Leased',
    price: '$28,000 / mo',
  },
  {
    id: 3,
    propertyName: 'Metro Distribution Center',
    city: 'Dallas, TX',
    status: 'Active',
    price: '$24,200 / mo',
  },
  {
    id: 4,
    propertyName: 'Valley Warehouse Complex',
    city: 'Phoenix, AZ',
    status: 'Maintenance',
    price: '$12,800 / mo',
  },
  {
    id: 5,
    propertyName: 'Atlantic Cold Storage Hub',
    city: 'Newark, NJ',
    status: 'Active',
    price: '$31,000 / mo',
  },
];

export const recentShipmentsData = [
  {
    id: '#SHP-8492',
    property: 'Skyline Industrial Park',
    driver: 'Marcus Vance',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    status: 'In Transit',
  },
  {
    id: '#SHP-8491',
    property: 'Harbor Logistics Hub',
    driver: 'Elena Rostova',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    status: 'Delivered',
  },
  {
    id: '#SHP-8490',
    property: 'Metro Distribution Center',
    driver: 'David Kim',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    status: 'Scheduled',
  },
  {
    id: '#SHP-8489',
    property: 'Valley Warehouse Complex',
    driver: 'Sarah Jenkins',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80',
    status: 'In Transit',
  },
  {
    id: '#SHP-8488',
    property: 'Atlantic Cold Storage Hub',
    driver: 'Robert Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&q=80',
    status: 'Delivered',
  },
];

export const recentActivitiesData = [
  {
    id: 1,
    title: 'New shipment #SHP-8492 dispatched',
    description: 'Skyline Industrial Park — assigned to Marcus Vance.',
    time: '10m ago',
    iconName: 'LocalShipping',
    color: 'primary.main',
    backgroundColor: 'action.hover',
  },
  {
    id: 2,
    title: 'Lease agreement renewed',
    description: 'Harbor Logistics Hub renewed at $28,000/mo.',
    time: '1h ago',
    iconName: 'Description',
    color: 'secondary.main',
    backgroundColor: 'action.selected',
  },
  {
    id: 3,
    title: 'Maintenance inspection completed',
    description: 'Valley Warehouse Complex HVAC systems cleared.',
    time: '3h ago',
    iconName: 'Build',
    color: 'warning.main',
    backgroundColor: 'warning.light',
  },
  {
    id: 4,
    title: 'New corporate customer added',
    description: 'Apex Global Freight Corp registered an account.',
    time: '5h ago',
    iconName: 'PersonAdd',
    color: 'primary.main',
    backgroundColor: 'action.hover',
  },
  {
    id: 5,
    title: 'Shipment #SHP-8488 delivered',
    description: 'Atlantic Cold Storage Hub received on schedule.',
    time: '1d ago',
    iconName: 'CheckCircle',
    color: 'success.main',
    backgroundColor: 'success.light',
  },
];

export const getStatusChipProps = (status) => {
  switch (status) {
    case 'Active':
    case 'Leased':
      return {
        label: status,
        color: 'primary',
        variant: 'outlined',
        sx: {
          fontWeight: 600,
          border: 'none',
          bgcolor: 'action.hover',
          color: 'primary.main',
        },
      };
    case 'In Transit':
    case 'Scheduled':
      return {
        label: status,
        color: 'info',
        variant: 'outlined',
        sx: {
          fontWeight: 600,
          border: 'none',
          bgcolor: 'info.light',
          color: 'info.main',
        },
      };
    case 'Delivered':
      return {
        label: status,
        color: 'success',
        variant: 'outlined',
        sx: {
          fontWeight: 600,
          border: 'none',
          bgcolor: 'success.light',
          color: 'success.main',
        },
      };
    case 'Maintenance':
    case 'Delayed':
      return {
        label: status,
        color: 'warning',
        variant: 'outlined',
        sx: {
          fontWeight: 600,
          border: 'none',
          bgcolor: 'warning.light',
          color: 'warning.main',
        },
      };
    default:
      return {
        label: status,
        color: 'default',
        variant: 'outlined',
        sx: {
          fontWeight: 600,
          border: 'none',
          bgcolor: 'action.hover',
          color: 'text.secondary',
        },
      };
  }
};
