import { createContext, useContext, type ReactNode, useState, useEffect } from 'react';
import type { AuthState } from '../types/auth';
import { signInWithPopup, onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';
import { firebaseAuth, googleAuthProvider } from '../config/firebase';

interface AuthContextProps {
  authState: AuthState;
  signWithGoogle: () => Promise<void> | void;
  signOut: () => Promise<void> | void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    error: null,
    loading: true,
  });
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      firebaseAuth,
      (user) => {
        console.log(user);
        if (user) {
          setAuthState({
            user: {
              uid: user.uid,
              displayName: user.displayName,
              email: user.email,
              photoURL: user.photoURL,
            },
            error: null,
            loading: false,
          });
        } else {
          setAuthState({ user: null, error: null, loading: false });
        }
      },
      (error) => {
        console.error('erro ao monitorar o usuario', error);
        setAuthState({
          user: null,
          loading: false,
          error: error.message,
        });
      },
    );
    return () => unsubscribe();
  }, []);
  const signWithGoogle = async (): Promise<void> => {
    setAuthState((prev) => ({ ...prev, loading: true }));
    try {
      await signInWithPopup(firebaseAuth, googleAuthProvider);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erro desconhecido ao logar com o google';
      setAuthState((prev) => ({ ...prev, error: message, loading: false }));
    }
  };
  const signOut = async (): Promise<void> => {
    setAuthState((prev) => ({ ...prev, loading: true }));

    try {
      await firebaseSignOut(firebaseAuth);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro desconhecido ao deslogar';
      setAuthState((prev) => ({ ...prev, error: message, loading: false }));
    }
  };

  return (
    <AuthContext.Provider value={{ authState, signWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  return context;
};
