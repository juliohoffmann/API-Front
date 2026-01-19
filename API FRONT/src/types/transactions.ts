import type { category, categorySummary } from './category';


 export enum TransactionType {
  EXPENSE = 'expense',        
  INCOME = 'income',
          
  }
export interface transaction {
  id: string;
  userId: string;
  description: string;
  amount: number;
  date: Date | string;
  categoryId: string;
  category: category;
  type: TransactionType;
  createdAt: Date | string;
  updatedAt: Date | string;
}
export interface CreateTransactionDTO{
    description: string;
    amount: number;
    date: Date | string;
    categoryId: string;
    type: TransactionType;
}

export interface transactionFilter {
  month: number;
  year: number;
  categoryId?: string;
  type?: TransactionType;
}
export interface transactionSummary {
  totalExpense: number;
  totalIncome: number;
  balance: number;
  expenseByCategory: categorySummary[];
}
export interface MonthlyItem{
    name: string;
    expenses: number;
    income: number;
}