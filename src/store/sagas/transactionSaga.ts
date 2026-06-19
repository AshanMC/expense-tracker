import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';
import API from '../../services/api';
import type { Transaction } from '../slices/transactionSlice';
import {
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
} from '../slices/transactionSlice';

function getErrorMessage(error: any) {
  return error.response?.data?.message || error.message || 'Something went wrong';
}

function* fetchTransactionsSaga() {
  try {
    const response: { data: Transaction[] } = yield call(API.get, '/transactions');
    yield put(fetchTransactionsSuccess(response.data));
  } catch (error: any) {
    yield put(fetchTransactionsFailure(getErrorMessage(error)));
  }
}

function* addTransactionSaga(action: PayloadAction<Transaction>) {
  try {
    const response: { data: Transaction } = yield call(
      API.post,
      '/transactions',
      action.payload
    );

    yield put(addTransactionSuccess(response.data));
  } catch (error: any) {
    yield put(addTransactionFailure(getErrorMessage(error)));
  }
}

function* updateTransactionSaga(action: PayloadAction<Transaction>) {
  try {
    const payload = {
      title: action.payload.title,
      amount: Number(action.payload.amount),
      date: action.payload.date,
      type: action.payload.type,
    };

    const response: { data: Transaction } = yield call(
      API.patch,
      `/transactions/${action.payload.id}`,
      payload
    );

    yield put(updateTransactionSuccess(response.data));
  } catch (error: any) {
    yield put(updateTransactionFailure(getErrorMessage(error)));
  }
}

function* deleteTransactionSaga(action: PayloadAction<number>) {
  try {
    yield call(API.delete, `/transactions/${action.payload}`);
    yield put(deleteTransactionSuccess(action.payload));
  } catch (error: any) {
    yield put(deleteTransactionFailure(getErrorMessage(error)));
  }
}

export default function* transactionSaga() {
  yield takeLatest(fetchTransactionsRequest.type, fetchTransactionsSaga);
  yield takeLatest(addTransactionRequest.type, addTransactionSaga);
  yield takeLatest(updateTransactionRequest.type, updateTransactionSaga);
  yield takeLatest(deleteTransactionRequest.type, deleteTransactionSaga);
}