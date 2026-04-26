import { CardContent, Grid, Typography } from '@mui/material';
import styled from 'styled-components';

const SummaryCard = styled.div<{ bg: string }>`
  background: ${({ bg }) => bg};
  border-radius: 6px;
  min-height: 86px;
  display: flex;
  align-items: center;
  justify-content: center; 
`;

interface SummaryCardsProps {
  totalIncome: number;
  totalSpent: number;
  balance: number;
}

export default function SummaryCards({
  totalIncome,
  totalSpent,
  balance,
}: SummaryCardsProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 4 }}>
        <SummaryCard bg="#abf7b5">
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6">Income</Typography>
            <Typography variant="h5">
              Rs. {totalIncome.toFixed(2)}
            </Typography>
          </CardContent>
        </SummaryCard>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <SummaryCard bg="#7ab9f3">
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6">Balance</Typography>
            <Typography variant="h5">
              Rs. {balance.toFixed(2)}
            </Typography>
          </CardContent>
        </SummaryCard>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <SummaryCard bg="#f09999">
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6">Spent</Typography>
            <Typography variant="h5">
              Rs. {totalSpent.toFixed(2)}
            </Typography>
          </CardContent>
        </SummaryCard>
      </Grid>
    </Grid>
  );
}