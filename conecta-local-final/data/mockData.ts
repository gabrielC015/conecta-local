export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface Provider {
  id: string;
  name: string;
  photo: string;
  rating: number;
  reviews: number;
  services: Service[];
  distance: number;
  price: number;
  address: string;
  phone: string;
  description: string;
  categories: string[];
  available: boolean;
}

export const categories: Category[] = [
  { id: '1', name: 'Limpeza', icon: 'broom', count: 234 },
  { id: '2', name: 'Encanamento', icon: 'wrench', count: 156 },
  { id: '3', name: 'Eletricista', icon: 'lightbulb', count: 189 },
  { id: '4', name: 'Pintura', icon: 'palette', count: 127 },
  { id: '5', name: 'Carpintaria', icon: 'hammer', count: 98 },
  { id: '6', name: 'Jardinagem', icon: 'leaf', count: 145 },
  { id: '7', name: 'Mecânica', icon: 'wrench-alt', count: 176 },
  { id: '8', name: 'Informática', icon: 'laptop', count: 203 },
];

export const providers: Provider[] = [
  {
    id: '1',
    name: 'João Silva',
    photo: 'https://i.pravatar.cc/150?img=1',
    rating: 4.9,
    reviews: 127,
    distance: 0.8,
    price: 80,
    address: 'Rua A, 123 - São Paulo',
    phone: '(11) 98765-4321',
    description: 'Eletricista com 15 anos de experiência. Trabalho de qualidade garantido.',
    categories: ['Eletricista'],
    available: true,
    services: [
      { id: '1', name: 'Instalação de tomadas', price: 50, description: 'Instalação de tomadas e interruptores' },
      { id: '2', name: 'Reparo de fiação', price: 100, description: 'Reparo e manutenção de fiação elétrica' },
      { id: '3', name: 'Instalação de luminárias', price: 80, description: 'Instalação de luminárias e spots' },
    ],
  },
  {
    id: '2',
    name: 'Maria Santos',
    photo: 'https://i.pravatar.cc/150?img=2',
    rating: 4.8,
    reviews: 98,
    distance: 1.2,
    price: 60,
    address: 'Av. B, 456 - São Paulo',
    phone: '(11) 97654-3210',
    description: 'Limpeza profissional de residências e comerciais.',
    categories: ['Limpeza'],
    available: true,
    services: [
      { id: '1', name: 'Limpeza residencial', price: 60, description: 'Limpeza completa da casa' },
      { id: '2', name: 'Limpeza comercial', price: 80, description: 'Limpeza de escritórios e lojas' },
      { id: '3', name: 'Limpeza pós-obra', price: 120, description: 'Limpeza especializada pós-obra' },
    ],
  },
  {
    id: '3',
    name: 'Pedro Oliveira',
    photo: 'https://i.pravatar.cc/150?img=3',
    rating: 4.7,
    reviews: 156,
    distance: 0.5,
    price: 100,
    address: 'Rua C, 789 - São Paulo',
    phone: '(11) 96543-2109',
    description: 'Encanador com 20 anos de experiência. Atendo emergências 24h.',
    categories: ['Encanamento'],
    available: true,
    services: [
      { id: '1', name: 'Reparo de vazamentos', price: 80, description: 'Conserto de vazamentos em geral' },
      { id: '2', name: 'Instalação de canos', price: 120, description: 'Instalação de tubulações' },
      { id: '3', name: 'Desentupimento', price: 100, description: 'Desentupimento de pias e ralos' },
    ],
  },
  {
    id: '4',
    name: 'Carlos Ferreira',
    photo: 'https://i.pravatar.cc/150?img=4',
    rating: 4.6,
    reviews: 89,
    distance: 2.1,
    price: 90,
    address: 'Rua D, 321 - São Paulo',
    phone: '(11) 95432-1098',
    description: 'Pintor profissional com acabamento impecável.',
    categories: ['Pintura'],
    available: true,
    services: [
      { id: '1', name: 'Pintura interna', price: 70, description: 'Pintura de paredes internas' },
      { id: '2', name: 'Pintura externa', price: 100, description: 'Pintura de fachadas' },
      { id: '3', name: 'Pintura decorativa', price: 120, description: 'Pintura com efeitos decorativos' },
    ],
  },
  {
    id: '5',
    name: 'Ana Costa',
    photo: 'https://i.pravatar.cc/150?img=5',
    rating: 5.0,
    reviews: 203,
    distance: 1.5,
    price: 70,
    address: 'Av. E, 654 - São Paulo',
    phone: '(11) 94321-0987',
    description: 'Técnica em informática com expertise em reparos e manutenção.',
    categories: ['Informática'],
    available: true,
    services: [
      { id: '1', name: 'Reparo de computador', price: 60, description: 'Diagnóstico e reparo de PCs' },
      { id: '2', name: 'Instalação de software', price: 50, description: 'Instalação e configuração de programas' },
      { id: '3', name: 'Limpeza de vírus', price: 70, description: 'Remoção de vírus e malware' },
    ],
  },
];

export const mockMessages = [
  {
    id: '1',
    senderId: 'user1',
    senderName: 'João Silva',
    senderPhoto: 'https://i.pravatar.cc/150?img=1',
    message: 'Olá! Você tem disponibilidade para hoje?',
    timestamp: new Date(Date.now() - 3600000),
    read: true,
  },
  {
    id: '2',
    senderId: 'user2',
    senderName: 'Você',
    senderPhoto: 'https://i.pravatar.cc/150?img=6',
    message: 'Sim, tenho! Que horas você precisa?',
    timestamp: new Date(Date.now() - 3000000),
    read: true,
  },
  {
    id: '3',
    senderId: 'user1',
    senderName: 'João Silva',
    senderPhoto: 'https://i.pravatar.cc/150?img=1',
    message: 'Por volta das 14h?',
    timestamp: new Date(Date.now() - 2400000),
    read: true,
  },
  {
    id: '4',
    senderId: 'user2',
    senderName: 'Você',
    senderPhoto: 'https://i.pravatar.cc/150?img=6',
    message: 'Perfeito! Nos vemos lá',
    timestamp: new Date(Date.now() - 1800000),
    read: true,
  },
];

export const mockConversations = [
  {
    id: '1',
    name: 'João Silva',
    photo: 'https://i.pravatar.cc/150?img=1',
    lastMessage: 'Perfeito! Nos vemos lá',
    timestamp: new Date(Date.now() - 1800000),
    unread: 0,
  },
  {
    id: '2',
    name: 'Maria Santos',
    photo: 'https://i.pravatar.cc/150?img=2',
    lastMessage: 'Obrigada pelo serviço!',
    timestamp: new Date(Date.now() - 86400000),
    unread: 0,
  },
  {
    id: '3',
    name: 'Pedro Oliveira',
    photo: 'https://i.pravatar.cc/150?img=3',
    lastMessage: 'Você tem disponibilidade semana que vem?',
    timestamp: new Date(Date.now() - 172800000),
    unread: 2,
  },
];

export const mockOrders = [
  {
    id: '1',
    clientName: 'Ana Silva',
    clientPhoto: 'https://i.pravatar.cc/150?img=7',
    service: 'Reparo de vazamento',
    price: 150,
    address: 'Rua A, 123',
    status: 'new',
    timestamp: new Date(Date.now() - 1800000),
    rating: null,
  },
  {
    id: '2',
    clientName: 'Carlos Santos',
    clientPhoto: 'https://i.pravatar.cc/150?img=8',
    service: 'Instalação de tomadas',
    price: 200,
    address: 'Av. B, 456',
    status: 'accepted',
    timestamp: new Date(Date.now() - 86400000),
    rating: null,
  },
  {
    id: '3',
    clientName: 'Beatriz Costa',
    clientPhoto: 'https://i.pravatar.cc/150?img=9',
    service: 'Limpeza profissional',
    price: 180,
    address: 'Rua C, 789',
    status: 'completed',
    timestamp: new Date(Date.now() - 259200000),
    rating: 5,
  },
];
