/** biome-ignore-all lint/correctness/noUnusedVariables: <explanation> */

import { getCategories } from '../services/categoryService';
import { useEffect, useId, useState, type ChangeEvent, type FormEvent } from 'react';
import { TransactionType, type CreateTransactionDTO } from '../types/transactions';
import type { category } from '../types/category';
import Card from '../components/Card';
import TransactionTypesSelector from '../components/TransactionTypesSelector';
import Input from '../components/input';
import { AlertCircle, Calendar, DollarSign, Save, Tag } from 'lucide-react';
import Button from '../components/Button';
import { useNavigate } from 'react-router';
import Select from '../components/Select';
import { createTransaction } from '../services/transactionService';
import { toast } from 'react-toastify';


interface FormData {
    description: string;
    date: number | string;
    amount: number;
    categoryId: string;
    type: TransactionType;
}
const inicialFormData: FormData = {
    description: '',
    amount: 0,
    date: "",
    categoryId: '',
    type: TransactionType.EXPENSE,
}


const TransactionsForm = () => {
const [categories, setCategories] = useState<category[]>([]);
const [formData, setFormData] = useState<FormData>(inicialFormData);
const [error, setError] = useState<string | null>(null);
const [loading, setLoading] = useState<boolean>(false);
const formId = useId(); 
const navigate = useNavigate();



useEffect(() => {
    const fetchCategories = async (): Promise<void> => {
    const response = await getCategories();
    setCategories(response);
        
    }
    fetchCategories();
}, []);

const filterredCategories = categories.filter((category) => category.type === formData.type);

const validateForm = (): boolean => {
    if (!formData.description || !formData.amount || !formData.date || !formData.categoryId) {
        setError('Todos os campos devem ser preenchidos');
        return false;
        
    } if(formData.amount <= 0) {
  setError('O valor da transação deve ser maior que zero');
  return false;
    }
    setError(null);
    return true;
}


const handleTransactionType = (itemType:TransactionType): void => {
   setFormData((prev)=>({...prev,type: itemType}))
};


const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
  const { name, value } = e.target;

  // Convert amount to number when updating form data
  if (name === 'amount') {
    setFormData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
  } else {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }
};
const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
        if(!validateForm()){
            return
        }
            const transactionData:CreateTransactionDTO ={
                description: formData.description,
                amount: formData.amount,
                categoryId: formData.categoryId,
                type: formData.type,
                date: `${formData.date}T12:00:00.000Z`,
            }
        await createTransaction(transactionData);
        toast.success('Transação salva com sucesso');
        navigate('/transacoes');
        
        
    } catch (error) { 
        toast.error('Ocorreu um erro ao salvar a transação');
        console.error(error);
    }
    finally {
        setLoading(false);
    }
    
    
};
const handleCancel = () => {
    navigate('/transacoes');
};

    return (
        <div className='container-app py-8'>
            <div className='max-w-2xl mx-auto'>
                <h1 className='text-2xl font-bold mb-6'>Nova Transação</h1>
                <Card>
                    {error && (
                        <div className='flex items-center  bg-red-400 border border-red-700 rounded-xl p-4 mb-6 gap-2'>
                            {<AlertCircle className='w-5 h-5 text-red-700'/>}
                            <p className='text-sm text-red-700 ml-2'>{error}</p> 
                        </div>
                    )
                    }



                    <form onSubmit={handleSubmit}>
                    <div className="mb-4 flex gap-2 flex-col">
                        <label htmlFor={formId}  >Tipo de Transação</label>
                        <TransactionTypesSelector 
                        id={formId}
                        value={formData.type}
                        onChange={handleTransactionType}                       
                        />
                    </div>
                    <Input
                    label='Descrição'
                    name='description'
                    value={formData.description}
                    onChange={handleChange}
                    placeholder='Ex. Supermercado, Salário, Posto, etc...'                                   
                    />
                    <Input
                    label='Valor'
                    name='amount'
                    type='number'
                    step='0.01'
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder='R$ 0,00'
                    icon={<DollarSign className='w-4 h-4'/>}
                    required
                    
                    />
                    <Input
                    label='Data'
                    name='date'
                    type='date'
                    value={formData.date}
                    onChange={handleChange}
                    icon={<Calendar className='w-4 h-4'/>}                    
                    />
                    <Select
                    label='Categoria'
                    name='categoryId'
                    value={formData.categoryId}
                    onChange={handleChange}
                    icon={<Tag className='w-4 h-4'/>}
                    options={[
                        {value:"", label:"Selecione uma Categoria"},
                        ...filterredCategories.map((category) => (
                            {value: category.id , label: category.name})),
                    ]}
                    />


                        <div className ="flex justify-end space-x-3 mt-2">
                        <Button variant="outline" onClick={handleCancel} type='button' disabled={loading}>
                            Cancelar
                        </Button>
                        <Button
                        disabled = {loading}
                        type ="submit"
                        variant = {formData.type === TransactionType.EXPENSE ? "danger" : "success"}
                        >
                        {loading ? (
                           <div className="flex items-center justify-center">
                          <div className="w-4 h-4 border-4 border-gray-700 border-t-transparent rounded-full animate-spin" />
                           </div>
                            ) : (
                               <Save className='w-4 h-4 mr-2'/>
                            )}
                            Salvar
                        </Button>
                       
                        </div>

                    </form>

                </Card>
            </div>
        </div>
    )
}

export default TransactionsForm;