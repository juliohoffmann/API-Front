
import { AlertCircle, ArrowDown, ArrowUp, Plus, Search, Trash2 } from 'lucide-react';
import { type ChangeEvent, useCallback, useEffect, useState } from 'react'; // Importe useCallback
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/input';
import MonthYearSelect from '../components/MonthYearSelect';
import { deleteTransaction, getTransactions } from '../services/transactionService';
import { TransactionType, type transaction } from '../types/transactions';
import { formatCurrency, formatDate } from '../utils/formatters';

const Transactions = () => {
  const currentDate = new Date();
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [month, setMonth] = useState<number>(currentDate.getMonth() + 1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [transactions, setTransactions] = useState<transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<transaction[]>([]);
  const [deletingId, setDeletingId] = useState<string>('');
  const [searchText, setSearchText] = useState<string>('');

  // Envolva fetchTransactions em useCallback
  const fetchTransactions = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError('');
      const data = await getTransactions({ month, year });
      setTransactions(data);
      setFilteredTransactions(data);
    } catch (_error) {
      console.error(_error);
      setError('Ocorreu um erro ao carregar as transações', );
    } finally {
      setLoading(false);
    }
  }, [month, year]); 

  const handleDelete = async (id: string): Promise<void> => {
    try {
      setDeletingId(id);
      await deleteTransaction(id);
      toast.success('Transação excluida com sucesso');
      setFilteredTransactions((prev) => prev.filter((transaction) => transaction.id !== id));
      // Após a exclusão, você pode querer re-filtrar as transações se o searchText estiver ativo
      setFilteredTransactions((prev) => prev.filter((transaction) => transaction.id !== id));
    } catch (error) {
      console.error(error);
      toast.error('Ocorreu um erro ao excluir a transação');
    } finally {
      setDeletingId('');
    }
  };

  const confirmDelete = (id: string): void => {
    if (window.confirm('Tem certeza que deseja excluir essa transação?')) {
      handleDelete(id);
    }
  };

  // Agora, o useEffect pode incluir fetchTransactions no array de dependências
  // e o biome-ignore não será mais necessário, pois a dependência está correta.
  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]); // fetchTransactions agora é uma dependência estável

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const value = event.target.value;
    setSearchText(value);
    setFilteredTransactions(
      transactions.filter((transaction) =>
        transaction.description.toLowerCase().includes(value.toLowerCase()),
      ),
    );
  };

  // Adicione um useEffect para re-filtrar quando 'transactions' mudar e 'searchText' não estiver vazio
  useEffect(() => {
    if (searchText) {
      setFilteredTransactions(
        transactions.filter((transaction) =>
          transaction.description.toLowerCase().includes(searchText.toLowerCase()),
        ),
      );
    } else {
      setFilteredTransactions(transactions); // Se o search estiver vazio, mostre todas as transações
    }
  }, [transactions, searchText]); // Depende de 'transactions' e 'searchText'

  return (
    <div className="container-app py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-2xl font-bold mb-4 md:mb-0">Transações</h1>
        <Link
          to="/transacoes/nova"
          className=" bg-primary-500 text-[#051626] font-semibold px-4 py-2.5 rounded-xl flex items-center justify-center hover:bg-primary-600 transition-all"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nova Transação
        </Link>
      </div>
      <Card className="mb-6">
        <MonthYearSelect
          month={month}
          year={year}
          onMonthChange={setMonth}
          onYearChange={setYear}
        />
      </Card>
      <Card className="mb-6">
        <Input
          placeholder="Buscar transações..."
          icon={<Search className="w-4 h-4 mr-2" />}
          fullWidth
          onChange={handleSearchChange}
          value={searchText}
        />
      </Card>
      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center">
            <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p>{error}</p>
            <Button onClick={fetchTransactions} className="mx-auto mt-6">
              Tentar novamente
            </Button>
          </div>
        ) : transactions?.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-gray-500 mb-4">Nenhuma transação encontrada.</p>
            <Link
              to="/transacoes/nova"
              className="w-fit mx-auto mt-6 bg-primary-500 text-[#051626] font-semibold px-4 py-2.5 rounded-xl flex items-center justify-center hover:bg-primary-600 transition-all"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nova Transação
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="divide-y divide-gray-700 min-h-full w-full">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                  >
                    Descrição
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                  >
                    Data
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                  >
                    Categoria
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                  >
                    Valor
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                  >
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700 ">
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-800">
                    <td className="px-3 py-4 text-gray-400 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="mr-2">
                          {transaction.type === TransactionType.INCOME ? (
                            <ArrowUp className="w-4 h-4 text-primary-500 " />
                          ) : (
                            <ArrowDown className="w-4 h-4 text-red-500 " />
                          )}
                        </div>
                        <span className="text-sm font-medium text-gray-50">
                          {transaction.description}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-300">{formatDate(transaction.date)}</div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div 
                        className="w-2 h-2 mr-2 rounded-full" 
                        style={{ backgroundColor: transaction.category.color }}
                        aria-label={`Cor da categoria: ${transaction.category.color}`}
                        role="img"
                        />
                        <span className="text-sm text-gray-400">{transaction.category.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <span
                        className={`${transaction.type === TransactionType.INCOME ? 'text-primary-500' : 'text-red-500'}`}
                      >
                        {formatCurrency(transaction.amount)}
                      </span>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap cursor-pointer">
                      <button
                        type="button"
                        onClick={() => confirmDelete(transaction.id)}
                        className="text-red-500 hover:text-red-400 rounded-full cursor-pointer"
                        disabled={deletingId === transaction.id}
                      >
                        {deletingId === transaction.id ? (
                          <span className="inline-block w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Transactions;

