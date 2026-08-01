import React from 'react';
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

/**
 * Maps icon name strings to Material-UI Icon components
 */
const IconRenderer = ({ iconName, ...props }) => {
  switch (iconName) {
    case 'Dashboard':
      return <DashboardIcon {...props} />;
    case 'Apartment':
      return <ApartmentIcon {...props} />;
    case 'LocalShipping':
      return <LocalShippingIcon {...props} />;
    case 'PeopleAlt':
      return <PeopleAltIcon {...props} />;
    case 'Settings':
      return <SettingsIcon {...props} />;
    case 'AttachMoney':
      return <AttachMoneyIcon {...props} />;
    case 'Description':
      return <DescriptionIcon {...props} />;
    case 'Build':
      return <BuildIcon {...props} />;
    case 'PersonAdd':
      return <PersonAddIcon {...props} />;
    case 'CheckCircle':
      return <CheckCircleIcon {...props} />;
    default:
      return <DashboardIcon {...props} />;
  }
};

export default IconRenderer;
