import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockConversations, mockMessages, mockOrders, providers as initialProviders, Provider, Service } from '@/data/mockData';
import { UserType } from '@/contexts/AuthContext';

const STORAGE_KEY = 'conectaLocalAppData:v1';

type ContractStatus = 'pending' | 'accepted' | 'completed' | 'cancelled';

export interface AppMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderPhoto?: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface AppConversation {
  id: string;
  providerId: string;
  clientId: string;
  name: string;
  photo: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
}

export interface ServiceContract {
  id: string;
  providerId: string;
  providerName: string;
  providerPhoto: string;
  clientId: string;
  clientName: string;
  clientPhoto: string;
  serviceId: string;
  serviceName: string;
  price: number;
  address: string;
  status: ContractStatus;
  createdAt: string;
  rating: number | null;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface WalletTransfer {
  id: string;
  from: 'client' | 'provider';
  to: 'client' | 'provider';
  amount: number;
  description: string;
  createdAt: string;
}

interface AppDataState {
  providers: Provider[];
  favoriteProviderIds: string[];
  contracts: ServiceContract[];
  conversations: AppConversation[];
  messagesByConversation: Record<string, AppMessage[]>;
  notifications: NotificationItem[];
  clientWalletBalance: number;
  providerWalletBalance: number;
  transfers: WalletTransfer[];
}

interface AppDataContextType extends AppDataState {
  toggleFavorite: (providerId: string) => void;
  isFavorite: (providerId: string) => boolean;
  hireService: (providerId: string, serviceId: string, clientName?: string, clientId?: string, address?: string) => ServiceContract | null;
  ensureConversationForProvider: (provider: Provider, clientId?: string) => string;
  sendMessage: (conversationId: string, text: string, senderType: UserType, senderName?: string, senderId?: string) => void;
  markNotificationsAsRead: () => void;
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (serviceId: string, data: Omit<Service, 'id'>) => void;
  deleteService: (serviceId: string) => void;
  updateContractStatus: (contractId: string, status: ContractStatus) => void;
  addClientFunds: (amount: number) => void;
  sendClientPayment: (amount: number, description?: string) => boolean;
}

const defaultConversations: AppConversation[] = mockConversations.map((conversation) => ({
  ...conversation,
  providerId: conversation.id,
  clientId: 'current-client',
  timestamp: conversation.timestamp.toISOString(),
}));

const defaultMessages: Record<string, AppMessage[]> = {
  '1': mockMessages.map((message) => ({
    ...message,
    conversationId: '1',
    timestamp: message.timestamp.toISOString(),
  })),
  '2': [
    {
      id: '2-1',
      conversationId: '2',
      senderId: 'provider',
      senderName: 'Maria Santos',
      senderPhoto: 'https://i.pravatar.cc/150?img=2',
      message: 'Obrigada pelo contato! Posso ajudar com limpeza residencial ou comercial.',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      read: true,
    },
  ],
  '3': [
    {
      id: '3-1',
      conversationId: '3',
      senderId: 'provider',
      senderName: 'Pedro Oliveira',
      senderPhoto: 'https://i.pravatar.cc/150?img=3',
      message: 'Você tem disponibilidade semana que vem?',
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      read: false,
    },
  ],
};

const initialContracts: ServiceContract[] = mockOrders.map((order) => ({
  id: `mock-order-${order.id}`,
  providerId: '1',
  providerName: 'João Silva',
  providerPhoto: 'https://i.pravatar.cc/150?img=1',
  clientId: 'current-client',
  clientName: order.clientName,
  clientPhoto: order.clientPhoto,
  serviceId: order.id,
  serviceName: order.service,
  price: order.price,
  address: order.address,
  status: order.status === 'new' ? 'pending' : order.status === 'accepted' ? 'accepted' : 'completed',
  createdAt: order.timestamp.toISOString(),
  rating: order.rating,
}));

const defaultState: AppDataState = {
  providers: initialProviders,
  favoriteProviderIds: [],
  contracts: initialContracts,
  conversations: defaultConversations,
  messagesByConversation: defaultMessages,
  notifications: [
    {
      id: 'welcome-notification',
      title: 'Bem-vindo ao Conecta Local',
      message: 'Você receberá aqui novidades sobre contratos, mensagens e pagamentos.',
      createdAt: new Date().toISOString(),
      read: false,
    },
  ],
  clientWalletBalance: 300,
  providerWalletBalance: 0,
  transfers: [],
};

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

function uniqueId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getProviderServiceProviderId(providers: Provider[], serviceId: string) {
  return providers.find((provider) => provider.services.some((service) => service.id === serviceId))?.id || '1';
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppDataState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loadState = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as AppDataState;
          setState(parsed);
        } else {
          setState(defaultState);
        }
      } catch (error) {
        console.error('Erro ao carregar dados do aplicativo:', error);
        setState(defaultState);
      } finally {
        setHydrated(true);
      }
    };

    loadState();
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch((error) => {
      console.error('Erro ao salvar dados do aplicativo:', error);
    });
  }, [hydrated, state]);

  const value = useMemo<AppDataContextType>(() => ({
    ...state,
    toggleFavorite: (providerId: string) => {
      setState((current) => ({
        ...current,
        favoriteProviderIds: current.favoriteProviderIds.includes(providerId)
          ? current.favoriteProviderIds.filter((id) => id !== providerId)
          : [...current.favoriteProviderIds, providerId],
      }));
    },
    isFavorite: (providerId: string) => state.favoriteProviderIds.includes(providerId),
    ensureConversationForProvider: (provider: Provider, clientId = 'current-client') => {
      const existing = state.conversations.find((conversation) => conversation.providerId === provider.id && conversation.clientId === clientId);
      if (existing) return existing.id;

      const conversationId = provider.id;
      const now = new Date().toISOString();
      setState((current) => ({
        ...current,
        conversations: [
          {
            id: conversationId,
            providerId: provider.id,
            clientId,
            name: provider.name,
            photo: provider.photo,
            lastMessage: 'Conversa iniciada',
            timestamp: now,
            unread: 0,
          },
          ...current.conversations,
        ],
        messagesByConversation: {
          ...current.messagesByConversation,
          [conversationId]: current.messagesByConversation[conversationId] || [],
        },
      }));

      return conversationId;
    },
    hireService: (providerId: string, serviceId: string, clientName = 'Cliente', clientId = 'current-client', address = 'Endereço do cliente') => {
      const provider = state.providers.find((item) => item.id === providerId);
      const service = provider?.services.find((item) => item.id === serviceId);
      if (!provider || !service) return null;

      const contract: ServiceContract = {
        id: uniqueId('contract'),
        providerId: provider.id,
        providerName: provider.name,
        providerPhoto: provider.photo,
        clientId,
        clientName,
        clientPhoto: 'https://i.pravatar.cc/150?img=6',
        serviceId: service.id,
        serviceName: service.name,
        price: service.price,
        address,
        status: 'pending',
        createdAt: new Date().toISOString(),
        rating: null,
      };

      const conversationId = provider.id;
      const message: AppMessage = {
        id: uniqueId('msg'),
        conversationId,
        senderId: 'client',
        senderName: clientName,
        senderPhoto: 'https://i.pravatar.cc/150?img=6',
        message: `Solicitação enviada para o serviço: ${service.name}.`,
        timestamp: contract.createdAt,
        read: true,
      };

      setState((current) => ({
        ...current,
        contracts: [contract, ...current.contracts],
        conversations: current.conversations.some((conversation) => conversation.id === conversationId)
          ? current.conversations.map((conversation) => conversation.id === conversationId ? { ...conversation, lastMessage: message.message, timestamp: message.timestamp } : conversation)
          : [{ id: conversationId, providerId: provider.id, clientId, name: provider.name, photo: provider.photo, lastMessage: message.message, timestamp: message.timestamp, unread: 0 }, ...current.conversations],
        messagesByConversation: {
          ...current.messagesByConversation,
          [conversationId]: [message, ...(current.messagesByConversation[conversationId] || [])],
        },
        notifications: [
          {
            id: uniqueId('notification'),
            title: 'Serviço solicitado',
            message: `${service.name} foi solicitado com ${provider.name}.`,
            createdAt: contract.createdAt,
            read: false,
          },
          ...current.notifications,
        ],
      }));

      return contract;
    },
    sendMessage: (conversationId: string, text: string, senderType: UserType, senderName = 'Você', senderId?: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const now = new Date().toISOString();
      const realSenderId = senderId || (senderType === 'provider' ? 'provider-generic' : 'client-generic');
      const message: AppMessage = {
        id: uniqueId('msg'),
        conversationId,
        senderId: realSenderId,
        senderName,
        senderPhoto: senderType === 'provider' ? 'https://i.pravatar.cc/150?img=1' : 'https://i.pravatar.cc/150?img=6',
        message: trimmed,
        timestamp: now,
        read: true,
      };
      console.log('[CHAT] Mensagem enviada:', { conversationId, senderId: realSenderId, senderType, message: trimmed });

      setState((current) => ({
        ...current,
        messagesByConversation: {
          ...current.messagesByConversation,
          [conversationId]: [message, ...(current.messagesByConversation[conversationId] || [])],
        },
        conversations: current.conversations.map((conversation) => conversation.id === conversationId ? { ...conversation, lastMessage: trimmed, timestamp: now, unread: 0 } : conversation),
      }));
    },
    markNotificationsAsRead: () => {
      setState((current) => ({
        ...current,
        notifications: current.notifications.map((notification) => ({ ...notification, read: true })),
      }));
    },
    addService: (serviceData: Omit<Service, 'id'>) => {
      setState((current) => ({
        ...current,
        providers: current.providers.map((provider) => provider.id === '1' ? {
          ...provider,
          services: [{ id: uniqueId('service'), ...serviceData }, ...provider.services],
        } : provider),
      }));
    },
    updateService: (serviceId: string, data: Omit<Service, 'id'>) => {
      setState((current) => {
        const providerId = getProviderServiceProviderId(current.providers, serviceId);
        return {
          ...current,
          providers: current.providers.map((provider) => provider.id === providerId ? {
            ...provider,
            services: provider.services.map((service) => service.id === serviceId ? { id: serviceId, ...data } : service),
          } : provider),
        };
      });
    },
    deleteService: (serviceId: string) => {
      setState((current) => {
        const providerId = getProviderServiceProviderId(current.providers, serviceId);
        return {
          ...current,
          providers: current.providers.map((provider) => provider.id === providerId ? {
            ...provider,
            services: provider.services.filter((service) => service.id !== serviceId),
          } : provider),
        };
      });
    },
    updateContractStatus: (contractId: string, status: ContractStatus) => {
      setState((current) => ({
        ...current,
        contracts: current.contracts.map((contract) => contract.id === contractId ? { ...contract, status } : contract),
        providerWalletBalance: status === 'completed'
          ? current.providerWalletBalance + (current.contracts.find((contract) => contract.id === contractId)?.price || 0)
          : current.providerWalletBalance,
      }));
    },
    addClientFunds: (amount: number) => {
      if (!Number.isFinite(amount) || amount <= 0) return;
      setState((current) => ({ ...current, clientWalletBalance: current.clientWalletBalance + amount }));
    },
    sendClientPayment: (amount: number, description = 'Envio pela carteira') => {
      if (!Number.isFinite(amount) || amount <= 0 || amount > state.clientWalletBalance) return false;

      const transfer: WalletTransfer = {
        id: uniqueId('transfer'),
        from: 'client',
        to: 'provider',
        amount,
        description,
        createdAt: new Date().toISOString(),
      };

      setState((current) => ({
        ...current,
        clientWalletBalance: current.clientWalletBalance - amount,
        providerWalletBalance: current.providerWalletBalance + amount,
        transfers: [transfer, ...current.transfers],
        notifications: [
          {
            id: uniqueId('notification'),
            title: 'Pagamento enviado',
            message: `Pagamento de R$ ${amount.toFixed(2)} enviado pela carteira.`,
            createdAt: transfer.createdAt,
            read: false,
          },
          ...current.notifications,
        ],
      }));

      return true;
    },
  }), [state]);

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData deve ser usado dentro de AppDataProvider');
  }

  return context;
}
