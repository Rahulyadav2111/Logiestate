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
  Avatar,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { recentShipmentsData, getStatusChipProps } from '../../data/mockData';

const RecentShipmentsTable = () => {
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
              Recent Shipments &amp; Active Fleet
            </Typography>
            <Typography variant="body2" sx={{ color: '#6E6A67', fontSize: '0.8rem', mt: 0.3 }}>
              Active freight routes, driver assignments, and live delivery status across regions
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
            All Shipments
          </Button>
        </Stack>
      </CardContent>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table aria-label="recent shipments table" sx={{ minWidth: 700 }}>
          <TableHead>
            <TableRow>
              <TableCell>Shipment ID</TableCell>
              <TableCell>Property Destination</TableCell>
              <TableCell>Assigned Driver</TableCell>
              <TableCell align="right">Delivery Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recentShipmentsData.map((row) => {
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
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 600,
                        color: '#1A1817',
                        fontFamily: 'monospace',
                        fontSize: '0.84rem',
                      }}
                    >
                      {row.id}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1A1817', fontSize: '0.88rem' }}>
                      {row.property}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1.4}>
                      <Avatar
                        src={row.avatarUrl}
                        alt={row.driver}
                        sx={{
                          width: 30,
                          height: 30,
                          fontSize: '0.75rem',
                          bgcolor: '#EBE9E4',
                          color: '#1A1817',
                          fontWeight: 600,
                          border: '1px solid rgba(0, 0, 0, 0.08)',
                        }}
                      >
                        {row.driver.charAt(0)}
                      </Avatar>
                      <Typography variant="body2" sx={{ color: '#1A1817', fontWeight: 600, fontSize: '0.86rem' }}>
                        {row.driver}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell align="right">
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
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
};

export default RecentShipmentsTable;
