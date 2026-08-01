import React from 'react';
import { Card, CardContent, Typography, Box, Stack } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import IconRenderer from '../common/IconRenderer';

const SummaryCard = ({ title, value, change, iconName, color = '#1A1817', backgroundColor = '#F0EFEA' }) => {
  return (
    <Card
      elevation={0}
      sx={{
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
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          '&:last-child': { pb: 3 },
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
          <Box>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                color: '#6E6A67',
                fontSize: '0.75rem',
                mb: 0.8,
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
                fontSize: { xs: '1.7rem', sm: '1.95rem' },
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
              }}
            >
              {value}
            </Typography>
          </Box>

          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: '10px',
              backgroundColor: backgroundColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: color,
              flexShrink: 0,
            }}
          >
            <IconRenderer iconName={iconName} sx={{ fontSize: 20 }} />
          </Box>
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          spacing={0.6}
          sx={{
            pt: 1.5,
            borderTop: '1px solid rgba(0, 0, 0, 0.05)',
          }}
        >
          <TrendingUpIcon sx={{ fontSize: '1rem', color: '#3B5249' }} />
          <Typography
            variant="caption"
            sx={{
              fontWeight: 600,
              color: '#3B5249',
              fontSize: '0.78rem',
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
