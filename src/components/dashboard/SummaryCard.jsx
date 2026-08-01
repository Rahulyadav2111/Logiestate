import React from 'react';
import { Card, CardContent, Typography, Box, Stack } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import IconRenderer from '../common/IconRenderer';

/**
 * Editorial Summary Card Component
 * Fully responsive for mobile & small devices (2 in a row) and desktop (4 in a row):
 * - Equal height and uniform sizing across all cards in the grid
 */
const SummaryCard = ({ title, value, change, iconName, color = '#1A1817', backgroundColor = '#F0EFEA' }) => {
  return (
    <Card
      elevation={0}
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRadius: '12px',
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
          borderColor: 'rgba(0, 0, 0, 0.14)',
        },
      }}
    >
      <CardContent
        sx={{
          p: { xs: 1.8, sm: 2.2, md: 3 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          '&:last-child': { pb: { xs: 1.8, sm: 2.2, md: 3 } },
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={1}
          sx={{ mb: { xs: 1.5, sm: 2 } }}
        >
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography
              variant="body2"
              noWrap
              sx={{
                fontWeight: 600,
                color: '#6E6A67',
                fontSize: { xs: '0.66rem', sm: '0.72rem', md: '0.75rem' },
                mb: 0.6,
                letterSpacing: '0.03em',
                textTransform: 'uppercase',
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#1A1817',
                fontSize: { xs: '1.2rem', sm: '1.45rem', md: '1.85rem' },
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                wordBreak: 'break-word',
              }}
            >
              {value}
            </Typography>
          </Box>

          <Box
            sx={{
              width: { xs: 32, sm: 38, md: 42 },
              height: { xs: 32, sm: 38, md: 42 },
              borderRadius: { xs: '8px', sm: '10px' },
              backgroundColor: backgroundColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: color,
              flexShrink: 0,
            }}
          >
            <IconRenderer iconName={iconName} sx={{ fontSize: { xs: 16, sm: 18, md: 20 } }} />
          </Box>
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          spacing={0.5}
          sx={{
            pt: { xs: 1.2, sm: 1.5 },
            borderTop: '1px solid rgba(0, 0, 0, 0.05)',
          }}
        >
          <TrendingUpIcon sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' }, color: '#3B5249' }} />
          <Typography
            variant="caption"
            noWrap
            sx={{
              fontWeight: 600,
              color: '#3B5249',
              fontSize: { xs: '0.68rem', sm: '0.74rem', md: '0.78rem' },
            }}
          >
            {change}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
