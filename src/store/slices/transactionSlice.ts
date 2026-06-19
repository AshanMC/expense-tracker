import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id?: number;
  title: string;
  amount: number;
  date: string;
  type: TransactionType;
}

interface TransactionState {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

const initialState: TransactionState = {
  transactions: [],
  loading: false,
  error: null,
  totalIncome: 0,
  totalExpense: 0,
  balance: 0,
};

const calculateSummary = (transactions: Transaction[]) => {
  const totalIncome = transactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpense = transactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + Number(item.amount), 0);

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
};

const applySummary = (state: TransactionState) => {
  const summary = calculateSummary(state.transactions);
  state.totalIncome = summary.totalIncome;
  state.totalExpense = summary.totalExpense;
  state.balance = summary.balance;
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    fetchTransactionsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchTransactionsSuccess: (state, action: PayloadAction<Transaction[]>) => {
      state.loading = false;
      state.transactions = action.payload;
      applySummary(state);
    },
    fetchTransactionsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    addTransactionRequest: (state, _action: PayloadAction<Transaction>) => {
      state.loading = true;
      state.error = null;
    },
    addTransactionSuccess: (state, action: PayloadAction<Transaction>) => {
      state.loading = false;
      state.transactions.unshift(action.payload);
      applySummary(state);
    },
    addTransactionFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    updateTransactionRequest: (state, _action: PayloadAction<Transaction>) => {
      state.loading = true;
      state.error = null;
    },
    updateTransactionSuccess: (state, action: PayloadAction<Transaction>) => {
      state.loading = false;
      state.transactions = state.transactions.map((item) =>
        item.id === action.payload.id ? action.payload : item
      );
      applySummary(state);
    },
    updateTransactionFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    deleteTransactionRequest: (state, _action: PayloadAction<number>) => {
      state.loading = true;
      state.error = null;
    },
    deleteTransactionSuccess: (state, action: PayloadAction<number>) => {
      state.loading = false;
      state.transactions = state.transactions.filter(
        (item) => Number(item.id) !== action.payload
      );
      applySummary(state);
    },
    deleteTransactionFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchTransactionsRequest,
  fetchTransactionsSuccess,
  fetchTransactionsFailure,
  addTransactionRequest,
  addTransactionSuccess,
  addTransactionFailure,
  updateTransactionRequest,
  updateTransactionSuccess,
  updateTransactionFailure,
  deleteTransactionRequest,
  deleteTransactionSuccess,
  deleteTransactionFailure,
} = transactionSlice.actions;

export default transactionSlice.reducer;