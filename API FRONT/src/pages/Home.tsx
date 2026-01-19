import type { JSX } from 'react';
import Button from '../components/Button';
import { Wallet, TrendingUp, List, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router';

interface Feature {
  icon: JSX.Element;
  title: string;
  description: string;
}

const Home = () => {
  const navigate = useNavigate();

  const features: ReadonlyArray<Feature> = [
    {
      icon: <Wallet className="w-8 h-8 text-primary-500" />,
      title: 'Controle Financeiro',
      description:
        'Monitore suas despesas e receitas em um só lugar, com uma interface intuitiva e fácil de usar.',
    },

    {
      icon: <TrendingUp className="w-8 h-8 text-primary-500" />,
      title: 'Relatórios',
      description: 'Visualize graficamente seus gastos e entenda para onde seu dinheiro está indo.',
    },

    {
      icon: <List className="w-8 h-8 text-primary-500" />,
      title: 'Categorias Personalizadas',
      description: 'Organize suas transações em categorias para melhor análise.',
    },

    {
      icon: <CreditCard className="w-8 h-8 text-primary-500" />,
      title: 'Transações Ilimitadas',
      description:
        'Adicione quantas transações quiser e mantenha um histórico completo de suas finanças.',
    },
  ];
  return (
    <div className="bg-gray-950 min-h-screen">
      <div className="container-app">
        <section className="py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Gerencie suas Finanças com o <span className="text-primary-500">DevBills</span>
              </h1>
              <p className="text-lg text-white mb-8">
                Uma plataforma simples e eficiente para controlar suas despesas e
                <br />
                receitas. Organize suas finanças pessoais ou do seu negocio com
                <br /> facilidade.
              </p>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Button
                  className="text-center px-6 py-3"
                  variant="primary"
                  onClick={() => navigate('/login')}
                >
                  Comecar agora
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 bg-gray-900 rounded-xl">
          <div className="container-app">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Recursos do DevBills</h2>
              <p className="text-lg text-white max-w-2xl mx-auto">
                Nossa plataforma oferece tudo que voce precisa para manter suas financas
                <br />
                organizadas.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="bg-gray-800 rounded-lg p-6 hover:shadow-lg ">
                  <div className="mb-4 bg-primary-500/10 p-3 rounder-full  inline-block">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="bg-gray-900 p-8 md:p-12 rounded-xl text-center border border-gray-700 ">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Pronto para organizar suas financas?
            </h2>
            <p className="text-white text-opacity-90 max-w-2xl mx-auto mb-8">
              Comece a usar o DevBills hoje mesmo e tenha controle total sobre seu dinheiro. È
              <br /> gratuito e facil de usar
            </p>
            <Button className="mx-auto px-6 py-3" onClick={() => navigate('/login')}>
              Criar Conta Gratuita
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
