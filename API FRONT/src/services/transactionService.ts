import type {
  CreateTransactionDTO,
  MonthlyItem,
  transaction,
  transactionFilter,
  transactionSummary,
} from '../types/transactions';
import { api } from './api';

export const getTransactions = async (
  filter?: Partial<transactionFilter>,
): Promise<transaction[]> => {
  const response = await api.get<transaction[]>('/transactions', {
    params: filter,
  });
  return response.data;
};

export const getTransactionsSummary = async (
  month: number,
  year: number,
): Promise<transactionSummary> => {
  const response = await api.get<transactionSummary>('/transactions/summary', {
    params: {
      month,
      year,
    },
  });
  return response.data;
};

export const getTransactionsMonthly = async (
  month: number,
  year: number,
  months?: number,
): Promise<{ history: MonthlyItem[] }> => {
  const response = await api.get('/transactions/historical', {
    params: {
      month,
      year,
      months,
    },
  });
  return response.data;
};

export const deleteTransaction = async (id: string): Promise<void> => {
  await api.delete(`/transactions/${id}`);
};

export const createTransaction = async (transactionData: CreateTransactionDTO): Promise<transaction> => {
  const response = await api.post<transaction>('/transactions', transactionData);
  return response.data;
};
