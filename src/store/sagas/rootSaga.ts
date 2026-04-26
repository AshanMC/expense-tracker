import { all } from 'redux-saga/effects';
import transactionSaga from './transactionSaga';

export default function* rootSaga() {
  yield all([
    transactionSaga(),
  ]);
}