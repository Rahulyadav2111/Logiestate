import React from 'react';
import { Grid } from '@mui/material';
import SummaryCard from './SummaryCard';
import { summaryCardsData } from '../../data/mockData';

const SummaryCardsGrid = () => {
  return (
    <Grid container spacing={3}>
      {summaryCardsData.map((card) => (
        <Grid item xs={12} sm={6} md={3} key={card.id}>
          <SummaryCard
            title={card.title}
            value={card.value}
            change={card.change}
            iconName={card.iconName}
            color={card.color}
            backgroundColor={card.backgroundColor}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default SummaryCardsGrid;
