import { useEffect } from 'react';
import GoogleLoginButton from '../components/GoogleLoginButton';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router';

const Login = () => {
  const { signWithGoogle, authState } = useAuth();

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signWithGoogle();
    } catch (error) {
      console.error(error, 'erro ao logar com o google');
    }
  };
  useEffect(() => {
    if (authState.user && !authState.loading) {
      navigate('/dashboard');
    }
  }, [authState.user, authState.loading, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <header className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">DevBills</h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie suas finanças de forma simples e eficiente.
          </p>
        </header>
        <main className="mt-8 bg-white py-8 px-4 shadow-md rounded-lg sm:px-10 space-y-6">
          <section>
            <h2 className="text-lg font-medium text-gray-900">Faça Login para Continuar</h2>
            <p className="mt-1 text-sm text-gray-600">
              Acesse sua conta para começar a gerenciar suas
              <br /> financas
            </p>
          </section>
          <GoogleLoginButton isloading={false} onClick={handleLogin} />
          {authState.error && (
            <div className="bg-red-50 text-center text-red-700 mt-4">
              <p>{authState.error}</p>
            </div>
          )}
          ;
          <footer className="mt-6">
            <p className="text-xs text-gray-600 text-center">
              Ao fazer login, voçe concorda com nossos termos de uso e
              <br /> politicas de privacidade
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Login;
