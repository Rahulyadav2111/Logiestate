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
        borderRadius: 3,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        width: '100%',
      }}
    >
      <CardContent sx={{ p: 3, pb: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700, lineHeight: 1.25 }}>
              Live System Activity Feed
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem', mt: 0.3 }}>
              Real-time audit logs, property leasing renewals, and freight dispatch alerts
            </Typography>
          </Box>
          <Chip
            label="Live Sync"
            size="small"
            color="primary"
            variant="outlined"
            sx={{
              fontWeight: 600,
              fontSize: '0.72rem',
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
                  borderRadius: 2,
                  transition: 'background-color 0.15s ease',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 44 }}>
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: '8px',
                      bgcolor: activity.backgroundColor || 'action.hover',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: activity.color || 'text.primary',
                    }}
                  >
                    <IconRenderer iconName={activity.iconName} sx={{ fontSize: 18 }} />
                  </Box>
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 600, fontSize: '0.88rem' }}>
                        {activity.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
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
                      color="text.secondary"
                      sx={{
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
                <Divider component="li" sx={{ borderColor: 'divider' }} />
              )}
            </React.Fragment>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default RecentActivitiesList;
