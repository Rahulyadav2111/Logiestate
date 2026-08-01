import React from 'react';
import { Box } from '@mui/material';
import SummaryCard from './SummaryCard';
import { summaryCardsData } from '../../data/mockData';

/**
 * 100% Full-Width Summary Cards Component using CSS Flexbox
 * - Desktop (900px+): Exactly 4 in a row (flex: 1 1 calc(25% - gap))
 * - Mobile & Small Devices (<900px): Exactly 2 in a row (flex: 1 1 calc(50% - gap))
 * - Equal height & uniform flex sizing for all cards
 */
const SummaryCardsGrid = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: { xs: 1.5, sm: 2, md: 2.5 },
        width: '100%',
        alignItems: 'stretch',
      }}
    >
      {summaryCardsData.map((card) => (
        <Box
          key={card.id}
          sx={{
            flex: {
              xs: '1 1 calc(50% - 12px)',
              sm: '1 1 calc(50% - 16px)',
              md: '1 1 calc(25% - 20px)',
            },
            minWidth: 0,
            display: 'flex',
          }}
        >
          <SummaryCard
            title={card.title}
            value={card.value}
            change={card.change}
            iconName={card.iconName}
            color={card.color}
            backgroundColor={card.backgroundColor}
          />
        </Box>
      ))}
    </Box>
  );
};

export default SummaryCardsGrid;
