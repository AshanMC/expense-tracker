import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  MenuItem,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import styled from 'styled-components';
import type { Transaction, TransactionType } from '../types/transaction';

const FormWrapper = styled.div`
  width: 100%;
`;

interface TransactionFormProps {
  onSubmit: (transaction: Transaction) => void;
  editingTransaction: Transaction | null;
  onCancelEdit: () => void;
}

export default function TransactionForm({
  onSubmit,
  editingTransaction,
  onCancelEdit,
}: TransactionFormProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [type, setType] = useState<TransactionType>('expense');

  const [titleError, setTitleError] = useState('');
  const [amountError, setAmountError] = useState('');
  const [dateError, setDateError] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);

  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(String(editingTransaction.amount));
      setDate(editingTransaction.date);
      setType(editingTransaction.type);
    } else {
      setTitle('');
      setAmount('');
      setDate('');
      setType('expense');
    }

    setTitleError('');
    setAmountError('');
    setDateError('');
  }, [editingTransaction]);

  const validateForm = () => {
    let valid = true;

    if (!title.trim()) {
      setTitleError('Name is required');
      valid = false;
    }

    if (!amount || Number(amount) <= 0) {
      setAmountError('Valid amount required');
      valid = false;
    }

    if (!date) {
      setDateError('Date is required');
      valid = false;
    }

    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const transaction: Transaction = {
      id: editingTransaction?.id,
      title: title.trim(),
      amount: Number(amount),
      date,
      type,
    };

    onSubmit(transaction);
    setOpenSnackbar(true);

    if (!editingTransaction) {
      setTitle('');
      setAmount('');
      setDate('');
      setType('expense');
    }
  };

  return (
    <FormWrapper>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={2} mb={2}>
          <TextField
            label="Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={!!titleError}
            helperText={titleError}
          />

          <TextField
            label="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            error={!!amountError}
            helperText={amountError}
          />

          <TextField
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            error={!!dateError}
            helperText={dateError}
          />

          <TextField
            select
            label="Type"
            value={type}
            onChange={(e) => setType(e.target.value as TransactionType)}
          >
            <MenuItem value="income">Income</MenuItem>
            <MenuItem value="expense">Expense</MenuItem>
          </TextField>
        </Stack>

        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained">
            {editingTransaction ? 'Update' : 'Save'}
          </Button>

          {editingTransaction && (
            <Button variant="outlined" onClick={onCancelEdit}>
              Cancel
            </Button>
          )}
        </Stack>
      </form>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={1500}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert severity="success">
          {editingTransaction ? 'Updated successfully' : 'Saved successfully'}
        </Alert>
      </Snackbar>
    </FormWrapper>
  );
}