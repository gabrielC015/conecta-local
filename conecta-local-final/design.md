# Design do Conecta Local

## Visão Geral
Aplicativo de serviços locais que conecta clientes a prestadores de serviços. Dois fluxos principais: Cliente e Prestador.

## Paleta de Cores
- **Primária**: #FF7A3D (Laranja vibrante)
- **Secundária**: #1A1F2E (Azul escuro/Navy)
- **Fundo**: #FFFFFF (Claro) / #0F1419 (Escuro)
- **Sucesso**: #4CAF50 (Verde)
- **Erro**: #F44336 (Vermelho)
- **Texto Primário**: #1A1F2E
- **Texto Secundário**: #757575

## Fluxo do Cliente

### Telas Principais

#### 1. Splash Screen (#01)
- Logo "CONECTA" em laranja
- Botões: "Entrar" e "Cadastro"
- Fundo: Azul escuro
- Ilustração: Ícone de conexão/pessoas

#### 2. Login Cliente (#02)
- Email/CPF input
- Senha input
- Botão "Entrar" (laranja)
- Link "Cadastro de nova conta"
- Fundo: Azul escuro com inputs brancos

#### 3. Cadastro Cliente (#02 - Novo cadastro)
- Nome completo
- Email
- CPF
- Telefone
- Endereço
- Botão "Cadastrar" (laranja)
- Link "Já tem conta? Entrar"

#### 4. Home/Mapa (#08)
- Mapa com localização
- Cards de prestadores próximos
- Barra de busca no topo
- Filtros de categoria
- Avaliação e preço dos prestadores

#### 5. Pesquisa (#09)
- Barra de busca com categorias
- Lista de resultados
- Filtros: distância, preço, avaliação
- Cards com foto, nome, avaliação, preço

#### 6. Categorias (#05)
- Grid de categorias de serviços
- Ícones de cada categoria
- Número de prestadores por categoria
- Busca dentro de categorias

#### 7. Detalhes do Prestador (#13)
- Foto do prestador
- Nome, avaliação, número de avaliações
- Descrição dos serviços
- Preços
- Botão "Contratar" ou "Solicitar orçamento"
- Botão "Chat"

#### 8. Chat (#14)
- Lista de conversas
- Mensagens em tempo real
- Inputs de mensagem
- Indicador de digitação
- Mensagens de status (aceito, recusado, etc)

#### 9. Minha Conta/Perfil (#09)
- Foto de perfil
- Nome e dados básicos
- Histórico de serviços
- Avaliações deixadas
- Editar perfil

#### 10. Configurações (#06)
- Notificações (toggle)
- Localização (toggle)
- Privacidade
- Sobre
- Logout

## Fluxo do Prestador

### Telas Principais

#### 1. Splash Screen (#01)
- Logo "CONECTA"
- Botões: "Entrar" e "Cadastro"
- Diferenciação visual para prestador

#### 2. Login Prestador (#05)
- Email/CPF input
- Senha input
- Botão "Entrar"

#### 3. Cadastro Prestador (#02)
- Nome completo
- Email
- CPF
- Telefone
- Endereço
- Categorias de serviço
- Descrição profissional
- Foto de perfil
- Documentos (opcional)

#### 4. Home Prestador - Pedidos (#)
- Lista de pedidos recebidos
- Status: Novo, Aceito, Concluído
- Cards com cliente, serviço, valor, localização
- Botões: Aceitar/Recusar

#### 5. Chat Prestador (#14)
- Lista de conversas com clientes
- Mensagens
- Indicador de status

#### 6. Edição de Perfil (#10)
- Foto de perfil
- Descrição profissional
- Categorias de serviço
- Horários de atendimento
- Localização de atendimento

#### 7. Meus Serviços (#)
- Lista de serviços oferecidos
- Preços
- Adicionar novo serviço
- Editar/deletar serviços

#### 8. Configurações Prestador (#06)
- Notificações
- Disponibilidade
- Sobre
- Logout

## Componentes Reutilizáveis

### Cards
- **Card de Prestador**: Foto, nome, avaliação, preço, distância
- **Card de Serviço**: Ícone, nome, preço, descrição curta
- **Card de Pedido**: Cliente, serviço, valor, status

### Botões
- **Primário**: Laranja (#FF7A3D), texto branco, arredondado
- **Secundário**: Contorno laranja, texto laranja
- **Terciário**: Texto apenas

### Inputs
- Placeholder cinza
- Borda cinza clara
- Foco: borda laranja

### Navegação
- Tab bar inferior com 4-5 abas
- Cliente: Home, Busca, Chat, Perfil, Mais
- Prestador: Home, Pedidos, Chat, Perfil, Mais

## Tipografia
- **Heading 1**: 28px, Bold
- **Heading 2**: 20px, Bold
- **Body**: 16px, Regular
- **Caption**: 12px, Regular

## Espaçamento
- Padding padrão: 16px
- Margin entre elementos: 8px, 12px, 16px
- Border radius: 8px, 12px, 16px

## Ícones
- Usar Material Icons ou SF Symbols
- Tamanho: 24px (padrão), 28px (tab bar), 32px (destaque)

## Animações
- Transições suaves: 200-300ms
- Press feedback: scale 0.97
- Haptics: Light para botões, Medium para toggles
