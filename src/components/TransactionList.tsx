import {
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import styled from 'styled-components';
import type { Transaction } from '../types/transaction';

const ListWrapper = styled.div`
  width: 100%;
`;

const EmptyState = styled(Paper)`
  padding: 20px;
  text-align: center;
  border-radius: 10px;
`;

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
}

export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
}: TransactionListProps) {
  if (!transactions.length) {
    return (
      <ListWrapper>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Transactions
        </Typography>

        <EmptyState elevation={1}>
          <Typography>No transactions added yet.</Typography>
        </EmptyState>
      </ListWrapper>
    );
  }

  return (
    <ListWrapper>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Transactions
      </Typography>

      <Stack spacing={2}>
        {transactions.map((transaction) => (
          <Paper key={transaction.id} sx={{ p: 2, borderRadius: '10px' }}>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              justifyContent="space-between"
              alignItems="center"
              spacing={2}
            >
              <Stack>
                <Typography fontWeight={600}>
                  {transaction.title}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {transaction.date}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} alignItems="center">
                <Typography
                  sx={{
                    px: 2,
                    py: 1,
                    borderRadius: '8px',
                    fontWeight: 600,
                    color: '#fff',
                    backgroundColor:
                      transaction.type === 'income' ? '#16a34a' : '#dc2626',
                    minWidth: '120px',
                    textAlign: 'center',
                  }}
                >
                  Rs. {Number(transaction.amount).toLocaleString()}
                </Typography>

                <IconButton
                  onClick={() => onEdit(transaction)}
                  sx={{
                    color: '#2563eb',
                    '&:hover': {
                      backgroundColor: '#dbeafe',
                    },
                  }}
                >
                  <EditIcon />
                </IconButton>

                <IconButton
                  onClick={() => onDelete(Number(transaction.id))}
                  sx={{
                    color: '#dc2626',
                    '&:hover': {
                      backgroundColor: '#fee2e2',
                    },
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </ListWrapper>
  );
}