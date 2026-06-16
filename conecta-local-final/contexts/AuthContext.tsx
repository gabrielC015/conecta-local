import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type UserType = 'client' | 'provider' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  userType: UserType;
  photo?: string;
  address?: string;
  rating?: number;
  reviews?: number;
  password?: string;
  walletBalance?: number;
}

interface AuthContextType {
  user: User | null;
  userType: UserType;
  isLoading: boolean;
  login: (email: string, password: string, userType: UserType) => Promise<void>;
  signup: (userData: Partial<User>, userType: UserType) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  setUserType: (type: UserType) => void;
  updateWalletBalance: (amount: number) => Promise<void>;
}

// Chaves separadas para cliente e prestador
const CURRENT_USER_KEY = 'user';
const CURRENT_USER_TYPE_KEY = 'userType';
const CLIENTS_KEY = 'conectaLocalClients:v2';
const PROVIDERS_KEY = 'conectaLocalProviders:v2';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function createDefaultUser(email: string, type: UserType, password: string): User {
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name: email.split('@')[0],
    email,
    phone: '(11) 99999-9999',
    userType: type,
    address: 'São Paulo, SP',
    rating: type === 'provider' ? 4.9 : 4.8,
    reviews: type === 'provider' ? 127 : 12,
    password,
    walletBalance: type === 'client' ? 300 : 0,
  };
}

async function loadUsers(userType: UserType): Promise<User[]> {
  try {
    const key = userType === 'client' ? CLIENTS_KEY : PROVIDERS_KEY;
    const saved = await AsyncStorage.getItem(key);
    console.log(`[AUTH] Carregando ${userType}s:`, saved ? JSON.parse(saved).length : 0);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error(`[AUTH] Erro ao carregar ${userType}s:`, error);
    return [];
  }
}

async function saveUsers(users: User[], userType: UserType) {
  try {
    const key = userType === 'client' ? CLIENTS_KEY : PROVIDERS_KEY;
    await AsyncStorage.setItem(key, JSON.stringify(users));
    console.log(`[AUTH] ${userType}s salvos com sucesso:`, users.length);
  } catch (error) {
    console.error(`[AUTH] Erro ao salvar ${userType}s:`, error);
    throw error;
  }
}

function publicUser(user: User): User {
  const { password, ...rest } = user;
  return rest;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<UserType>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const savedUser = await AsyncStorage.getItem(CURRENT_USER_KEY);
        const savedUserType = await AsyncStorage.getItem(CURRENT_USER_TYPE_KEY);

        if (savedUser && savedUserType) {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);
          setUserType((savedUserType as UserType) || null);
          console.log('[AUTH] Usuário carregado:', parsedUser.email, savedUserType);
        }
      } catch (error) {
        console.error('[AUTH] Erro ao carregar usuário:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string, type: UserType) => {
    try {
      if (!type) {
        throw new Error('Tipo de usuário não selecionado');
      }

      const normalizedEmail = email.trim().toLowerCase();
      const users = await loadUsers(type);
      console.log(`[AUTH LOGIN] Email: ${normalizedEmail}, Type: ${type}, Usuários: ${users.length}`);
      
      const account = users.find((item) => item.email.toLowerCase() === normalizedEmail);
      console.log('[AUTH LOGIN] Conta encontrada:', account ? account.email : 'NÃO');

      if (!account) {
        throw new Error('Usuário não encontrado. Por favor, faça o cadastro primeiro.');
      }

      if (account.password !== password) {
        throw new Error('Senha incorreta. Tente novamente.');
      }

      const authenticatedUser = publicUser(account);
      setUser(authenticatedUser);
      setUserType(type);

      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(authenticatedUser));
      await AsyncStorage.setItem(CURRENT_USER_TYPE_KEY, type || '');
      console.log('[AUTH LOGIN] Login bem-sucedido:', authenticatedUser.email);
    } catch (error) {
      console.error('[AUTH LOGIN] Erro:', error);
      throw error;
    }
  };

  const signup = async (userData: Partial<User>, type: UserType) => {
    try {
      if (!type) {
        throw new Error('Tipo de usuário não selecionado');
      }

      const normalizedEmail = (userData.email || '').trim().toLowerCase();
      const users = await loadUsers(type);
      
      console.log(`[AUTH SIGNUP] Email: ${normalizedEmail}, Type: ${type}`);
      console.log(`[AUTH SIGNUP] Usuários ${type} antes:`, users.length);

      const existingIndex = users.findIndex((item) => item.email.toLowerCase() === normalizedEmail);
      
      if (existingIndex >= 0) {
        throw new Error('Este email já está cadastrado. Tente fazer login.');
      }

      const newUser: User = {
        id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: userData.name || '',
        email: normalizedEmail,
        phone: userData.phone || '',
        userType: type,
        address: userData.address,
        rating: type === 'provider' ? 0 : 0,
        reviews: 0,
        password: userData.password || '',
        walletBalance: type === 'client' ? 300 : 0,
      };

      console.log('[AUTH SIGNUP] Novo usuário:', newUser);

      const nextUsers = [newUser, ...users];
      console.log(`[AUTH SIGNUP] Usuários ${type} depois:`, nextUsers.length);

      await saveUsers(nextUsers, type);
      console.log('[AUTH SIGNUP] Usuários salvos com sucesso');

      const authenticatedUser = publicUser(newUser);
      setUser(authenticatedUser);
      setUserType(type);

      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(authenticatedUser));
      await AsyncStorage.setItem(CURRENT_USER_TYPE_KEY, type || '');
      console.log('[AUTH SIGNUP] Cadastro bem-sucedido:', authenticatedUser.email);
    } catch (error) {
      console.error('[AUTH SIGNUP] Erro:', error);
      throw error;
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    if (!user || !userType) return;

    try {
      const updatedUser = publicUser({ ...user, ...data, id: user.id, userType: user.userType });
      setUser(updatedUser);
      setUserType(updatedUser.userType || null);
      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
      await AsyncStorage.setItem(CURRENT_USER_TYPE_KEY, updatedUser.userType || '');

      const users = await loadUsers(userType);
      const nextUsers = users.map((item) => 
        item.id === updatedUser.id ? { ...item, ...updatedUser, password: item.password } : item
      );
      await saveUsers(nextUsers, userType);
      console.log('[AUTH] Perfil atualizado:', updatedUser.email);
    } catch (error) {
      console.error('[AUTH] Erro ao atualizar perfil:', error);
      throw error;
    }
  };

  const updateWalletBalance = async (amount: number) => {
    if (!user || !userType || userType !== 'client') return;

    try {
      const updatedUser = { ...user, walletBalance: (user.walletBalance || 0) + amount };
      setUser(updatedUser);
      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));

      const users = await loadUsers(userType);
      const nextUsers = users.map((item) => 
        item.id === updatedUser.id ? { ...item, walletBalance: updatedUser.walletBalance } : item
      );
      await saveUsers(nextUsers, userType);
      console.log('[AUTH] Saldo atualizado:', updatedUser.walletBalance);
    } catch (error) {
      console.error('[AUTH] Erro ao atualizar saldo:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      setUserType(null);
      await AsyncStorage.removeItem(CURRENT_USER_KEY);
      await AsyncStorage.removeItem(CURRENT_USER_TYPE_KEY);
      console.log('[AUTH] Logout bem-sucedido');
    } catch (error) {
      console.error('[AUTH] Erro ao fazer logout:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userType,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        setUserType,
        updateWalletBalance,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}
