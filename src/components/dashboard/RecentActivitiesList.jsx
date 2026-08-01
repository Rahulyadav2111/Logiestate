import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Stack,
  Chip,
} from '@mui/material';
import IconRenderer from '../common/IconRenderer';
import { recentActivitiesData } from '../../data/mockData';

/**
 * Editorial Recent Activities List Component
 * Uses 100% full width across the page with generous horizontal timeline spacing.
 */
const RecentActivitiesList = () => {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: '12px',
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        width: '100%',
      }}
    >
      <CardContent sx={{ p: 3, pb: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1A1817', lineHeight: 1.25 }}>
              Live System Activity Feed
            </Typography>
            <Typography variant="body2" sx={{ color: '#6E6A67', fontSize: '0.8rem', mt: 0.3 }}>
              Real-time audit logs, property leasing renewals, and freight dispatch alerts
            </Typography>
          </Box>
          <Chip
            label="Live Sync"
            size="small"
            sx={{
              fontWeight: 600,
              fontSize: '0.72rem',
              backgroundColor: '#F0EFEA',
              color: '#2C2A29',
              border: 'none',
              px: 0.8,
              height: 24,
            }}
          />
        </Stack>

        <List sx={{ mt: 1.5, disablePadding: true }}>
          {recentActivitiesData.map((activity, index) => (
            <React.Fragment key={activity.id}>
              <ListItem
                alignItems="center"
                disablePadding
                sx={{
                  py: 1.8,
                  px: 1.5,
                  borderRadius: '8px',
                  transition: 'background-color 0.15s ease',
                  '&:hover': {
                    backgroundColor: '#FAFAF8',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 44 }}>
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: '8px',
                      backgroundColor: activity.backgroundColor || '#F0EFEA',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: activity.color || '#2C2A29',
                    }}
                  >
                    <IconRenderer iconName={activity.iconName} sx={{ fontSize: 18 }} />
                  </Box>
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1A1817', fontSize: '0.88rem' }}>
                        {activity.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#8A8580',
                          fontWeight: 600,
                          fontSize: '0.76rem',
                          flexShrink: 0,
                          ml: 2,
                        }}
                      >
                        {activity.time}
                      </Typography>
                    </Stack>
                  }
                  secondary={
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#6E6A67',
                        mt: 0.4,
                        fontSize: '0.82rem',
                        lineHeight: 1.4,
                      }}
                    >
                      {activity.description}
                    </Typography>
                  }
                />
              </ListItem>
              {index < recentActivitiesData.length - 1 && (
                <Divider component="li" sx={{ borderColor: 'rgba(0, 0, 0, 0.05)' }} />
              )}
            </React.Fragment>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default RecentActivitiesList;
