import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

import type { ReactNode } from 'react';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
} from 'firebase/auth';
import { auth } from '../services/firebase';
import api from '../services/api';

type User = {
  name: string;
  email: string;
  picture: string;
};

type AuthContextType = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  loginWithGoogle: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'user') {
        if (e.newValue) {
          setUser(JSON.parse(e.newValue));
        } else {
          setUser(null);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Handle redirect result (mobile sign-in)
  useEffect(() => {
    const handleRedirectResult = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result && result.user) {
          const response = await api.post('/auth/google', {
            name: result.user.displayName,
            email: result.user.email,
            googleId: result.user.uid,
            picture: result.user.photoURL,
          });
          localStorage.setItem('token', response.data.token);
          login({
            name: result.user.displayName ?? '',
            email: result.user.email ?? '',
            picture: result.user.photoURL ?? '',
          });
        }
      } catch (error) {
        console.error('Redirect login error:', error);
      }
    };
    handleRedirectResult();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const login = (userData: User) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = async () => {
    try { await signOut(auth); } catch { /* ignore */ }
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });

      const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
      if (isMobile) {
        await signInWithRedirect(auth, provider);
      } else {
        const result = await signInWithPopup(auth, provider);
        const response = await api.post('/auth/google', {
          name: result.user.displayName,
          email: result.user.email,
          googleId: result.user.uid,
          picture: result.user.photoURL,
        });
        localStorage.setItem('token', response.data.token);
        login({
          name: result.user.displayName ?? '',
          email: result.user.email ?? '',
          picture: result.user.photoURL ?? '',
        });
      }
    } catch (error) {
      console.error('Google login error:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loginWithGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};