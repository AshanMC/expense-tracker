import { useEffect, useState } from 'react';
import { Alert, Button, Container, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  addTransaction,
  deleteTransaction,
  fetchTransactions,
  updateTransaction,
} from '../store/slices/transactionSlice';
import type { Transaction } from '../types/transaction';

const PageWrapper = styled.div`
  min-height: 100vh;
  padding: 24px;
  background: #ffffff;
  display: flex;
  align-items: center;
`;

const DashboardCard = styled.div`
  width: 100%;
  background: #ffffff;
  border-radius: 8px;
  padding: 32px;
`;

const Section = styled.div`
  margin-top: 28px;
`;

export default function DashboardPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    transactions,
    totalIncome,
    totalExpense,
    balance,
    loading,
    error,
  } = useAppSelector((state) => state.transactions);

  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  const handleSubmitTransaction = async (transaction: Transaction) => {
    if (editingTransaction) {
      await dispatch(updateTransaction(transaction));
      setEditingTransaction(null);
    } else {
      await dispatch(addTransaction(transaction));
    }
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
  };

  const handleDelete = async (id: number) => {
    await dispatch(deleteTransaction(id));

    if (editingTransaction && editingTransaction.id === id) {
      setEditingTransaction(null);
    }
  };

  return (
    <PageWrapper>
      <Container maxWidth="lg">
        <DashboardCard>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827' }}>
              Expense Tracker
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate('/')}
              sx={{
                backgroundColor: '#f87171',
                textTransform: 'none',
                borderRadius: '6px',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#ef4444',
                  boxShadow: 'none',
                },
              }}
            >
              Sign Out
            </Button>
          </Stack>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <SummaryCards
            totalIncome={totalIncome}
            totalSpent={totalExpense}
            balance={balance}
          />

          <Section>
            <TransactionList
              transactions={transactions}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </Section>

          <Section>
            <TransactionForm
              onSubmit={handleSubmitTransaction}
              editingTransaction={editingTransaction}
              onCancelEdit={handleCancelEdit}
            />
          </Section>

          {loading && (
            <Typography sx={{ mt: 2, color: '#6b7280' }}>
              Processing...
            </Typography>
          )}
        </DashboardCard>
      </Container>
    </PageWrapper>
  );
}