import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Box,
  Stack,
  Button,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { recentPropertiesData, getStatusChipProps } from '../../data/mockData';

/**
 * Editorial Recent Properties Table Component
 * Sized as a 100% full-width enterprise table across the entire page width.
 */
const RecentPropertiesTable = () => {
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
              Recent Properties &amp; Logistics Hubs
            </Typography>
            <Typography variant="body2" sx={{ color: '#6E6A67', fontSize: '0.8rem', mt: 0.3 }}>
              Managed logistics properties, warehouse locations, and monthly leasing agreements
            </Typography>
          </Box>
          <Button
            size="small"
            endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
            sx={{
              color: '#1A1817',
              fontWeight: 600,
              fontSize: '0.82rem',
              px: 2,
              '&:hover': { backgroundColor: '#F7F6F4' },
            }}
          >
            All Properties
          </Button>
        </Stack>
      </CardContent>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table aria-label="recent properties table" sx={{ minWidth: 700 }}>
          <TableHead>
            <TableRow>
              <TableCell>Property Name</TableCell>
              <TableCell>Location / Hub</TableCell>
              <TableCell>Leasing Status</TableCell>
              <TableCell align="right">Monthly Rate</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recentPropertiesData.map((row) => {
              const chipProps = getStatusChipProps(row.status);
              return (
                <TableRow
                  key={row.id}
                  hover
                  sx={{
                    '&:last-child td, &:last-child th': { border: 0 },
                    transition: 'background-color 0.15s ease',
                    '&:hover': {
                      backgroundColor: '#FAFAF8',
                    },
                  }}
                >
                  <TableCell component="th" scope="row">
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1A1817', fontSize: '0.88rem' }}>
                      {row.propertyName}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#6E6A67', fontWeight: 500, fontSize: '0.86rem' }}>
                      {row.city}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={chipProps.label}
                      sx={{
                        ...chipProps.sx,
                        height: 26,
                        fontSize: '0.75rem',
                        px: 0.5,
                      }}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1A1817', fontSize: '0.88rem' }}>
                      {row.price}
                    </Typography>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
};

export default RecentPropertiesTable;
