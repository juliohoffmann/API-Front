import { ArrowUp, Calendar, TrendingUp, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '../components/Card';
import MonthYearSelect from '../components/MonthYearSelect';
import { getTransactionsMonthly, getTransactionsSummary } from '../services/transactionService';
import type { MonthlyItem, transactionSummary } from '../types/transactions';
import { formatCurrency } from '../utils/formatters';

const initialSummary: transactionSummary = {
  totalExpense: 0,
  totalIncome: 0,
  balance: 0,
  expenseByCategory: [],
};
interface ChartLabelProps {
  categoryName: string;
  percent: number;
};

const Dashboard = () => {
  const currentDate = new Date();
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [month, setMonth] = useState<number>(currentDate.getMonth() + 1);
  const [summary, setSummary] = useState<transactionSummary>(initialSummary);
  const [MonthlyItemsData, setMonthlyItemsData] = useState<MonthlyItem[]>([]);
  useEffect(() => {
    async function loadTransactionsSummary() {
      const response = await getTransactionsSummary(month, year);
      setSummary(response);
    }

    loadTransactionsSummary();
  }, [month, year]);

  useEffect(() => {
    async function loadTransactionsMonthly() {
      const response = await getTransactionsMonthly(month, year, 4);
       
    
      setMonthlyItemsData(response.history);
    }

    loadTransactionsMonthly();
  }, [month, year]);

  const renderPieChartLabel = ({ categoryName, percent }: ChartLabelProps): string => {
    return `${categoryName} - ${(percent * 100).toFixed(1)}%`;
  };
  const formatToolTipValue = (value: number | string): string => {
    return formatCurrency(typeof value === 'number' ? value : 0);
  };

  return (
    <div className="container-app py-6">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
      <h1 className="text-2xl font-bold mb-4 md:mb-0">Dashboard</h1>
      <MonthYearSelect
        month={month}
        onMonthChange={setMonth}
        onYearChange={setYear}
        year={year}
      />
    </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          icon={<Wallet size={20} className="text-primary-500" />}
          title="Saldo"
          hover
          glowEffect={summary.balance > 0}
        >
          <p
            className={`text-2xl font-semibold mt-2
                ${summary.balance < 0 ? 'text-red-700' : 'text-green-500'}`}
          >
            {formatCurrency(summary.balance)}
          </p>
        </Card>

        <Card 
        icon={<ArrowUp 
        size={20} 
        className="text-primary-500" />} 
        title="Receitas"
        hover>
        
          <p className={`text-2xl font-semibold mt-2 text-green-500`}>
            {formatCurrency(summary.totalIncome)}
          </p>
        </Card>
        <Card icon={<Wallet size={20} className="text-red-600" />} title="Despesas" hover>
          <p className={'text-2xl font-semibold mt-2 text-red-700'}>
            {formatCurrency(summary.totalExpense)}
          </p>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 mt-3 ">
        <Card
          icon={<TrendingUp size={20} className="text-primary-500" />}
          title="Despesas por categoria"
          className="min-h-80"
          hover 
        >
          {summary.expenseByCategory.length > 0 ? (
            <div className="h-72 mt-4">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={summary.expenseByCategory}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="amount"
                    nameKey="categoryName"
                    label={renderPieChartLabel}
                  >
                    {summary.expenseByCategory.map((entry) => (
                      <Cell key={entry.categoryId} fill={entry.categoryColor} />
                    ))}
                  </Pie>
                  <Tooltip formatter={formatToolTipValue} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-56 mt-4 flex justify-center items-center text-gray-500">
              Nenhuma despesa registrada neste período
            </div>
          )}
        </Card>
        <Card
          icon={<Calendar size={20} className="text-primary-500" />}
          title="Historico Mensal"
          className="min-h-80 p-2.5 "
          hover
        >
          <div className="h-72 mt-4">
            {MonthlyItemsData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MonthlyItemsData} margin={{ left: -40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="name"
                    stroke="#94A389"
                    tick={{ style: { textTransform: 'capitalize' } }}
                  />
                  <YAxis stroke="#94A389" />
                  <Tooltip
                    formatter={formatToolTipValue}
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      borderColor: '#2a2a2a',
                    }}
                    labelStyle={{ color: '#f8f8f8' }}
                  />
                  <Legend />
                  <Bar dataKey="income" name="Receitas" fill="#37E359" />
                  <Bar dataKey="expenses" name="Despesas" fill="#FF0000" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 mt-4 flex justify-center items-center text-gray-500">
                Nenhuma despesa registrada neste período
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;


