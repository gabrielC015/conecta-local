# Conecta Local - Plataforma de Contratação de Serviços

## 📋 Informações do Projeto

**Disciplina:** Desenvolvimento de Aplicações Mobile  
**Período:** 2026.1  
**Projeto:** N2 - Entrega 4 (Final)

### 👥 Integrantes

| Nome | Matrícula |
|------|-----------|
| Gabriel Alves Costa | UC24102137 | Desenvolveu o front-end e o back-end, e fez a gravação da entrega final.
| Guilherme Valeriano da Silva Santos | UC24102952 | ajudou com a documentação e fez os testes.
| Esther Larissa da Silva Soares | UC24101152 | fez o figma e ajudou nos testes do projeto.
| Lucas Galvão Queiroz | UC24101944 | foi responsável por ajudar no front-end,e na documentação.

---

## 🎯 Descrição do Projeto

**Conecta Local** é uma plataforma mobile de contratação de serviços que conecta clientes e prestadores de forma elegante e eficiente. O aplicativo permite que clientes busquem e contratem serviços, enquanto prestadores gerenciam seus serviços e pedidos.

### ✨ Funcionalidades Principais

✅ **Autenticação** - Cadastro e login com separação de contas (cliente/prestador)  
✅ **Perfis** - Perfis profissionais para prestadores com avaliações  
✅ **Serviços** - Catálogo de serviços oferecidos por prestadores  
✅ **Chat** - Sistema de mensagens em tempo real entre cliente e prestador  
✅ **Pedidos** - Criação, aceitar e recusar pedidos de serviço  
✅ **Carteira Digital** - Saldo, adição de fundos e transferências  
✅ **Notificações** - Sistema de notificações persistente  
✅ **Saques** - Prestadores podem solicitar saques de saldo  

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- **Node.js** 18+ instalado
- **pnpm** ou **npm** instalado
- **Expo Go** instalado no celular (iOS ou Android)
- **Git** instalado (opcional)

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

### 1. **Node.js** (versão 18 ou superior)
```bash
# Verifique se está instalado
node --version
npm --version
```
Se não tiver, baixe em: https://nodejs.org/

### 2. **pnpm** (gerenciador de pacotes)
```bash
# Instale globalmente
npm install -g pnpm

# Verifique a instalação
pnpm --version
```

### 3. **Expo Go** (no seu celular)
- **iOS**: Baixe na App Store
- **Android**: Baixe no Google Play Store

### 4. **Git** (opcional, mas recomendado)
```bash
git --version
```

---

## 🔧 Passo 1: Extrair o Projeto

1. Localize o arquivo `conecta-local.zip` no seu computador
2. Clique com botão direito → **Extrair aqui** (Windows) ou **Descompactar** (Mac)
3. Uma pasta `conecta-local` será criada

---

## 📦 Passo 2: Instalar Dependências

1. Abra o **Terminal** (Git Bash) 
2. Navegue até a pasta do projeto:

```bash
# Windows
cd C:\Users\SeuUsuario\Downloads\conecta-local-corrigido\conecta-local-final


3. Instale as dependências:

```bash
pnpm install
```

⏳ **Isso pode levar 2-5 minutos** (depende da sua conexão)

> **Dica**: Se receber erro, tente:
> ```bash
> pnpm install --force
> ```

---

## ✅ Passo 3: Verificar Instalação

Após a instalação, verifique se tudo está correto:

```bash
pnpm check
```

Você deve ver: ✅ **No errors**

---

## 🎬 Passo 4: Iniciar o Servidor

Execute o comando para iniciar o Expo:

```bash
npx expo start --tunnel
```

Você verá um QR code no terminal:

```
┌─────────────────────────────────────────────┐
│                                             │
│   Expo Go                                   │
│   Scan this QR code with Expo Go            │
│                                             │
│   ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄  │
│   ██ ▄▄▄▄▄ █▀ ▀█▀ ▀▀█▀▀ ▄▄▄▄▄ ██            │
│   ██ █   █ █ █▀█▀█ █▀▀ █   █ ██            │
│   ██ █▄▄▄█ █ ▀   ▀ █   █▄▄▄█ ██            │
│   ██▄▄▄▄▄▄▄█ █ █ █ █ █ ▄▄▄▄▄▄█ ██          │
│   ██ ▄▄▄▄▄ █▀▀▀▀▀▀▀▀▀▀ ▄▄▄▄▄ ██            │
│   ██ █   █ █ ▀ █ ▀ █ █ █   █ ██            │
│   ██ █▄▄▄█ █ █▀█▀█ █ █ █▄▄▄█ ██            │
│   ██▄▄▄▄▄▄▄█▄█▄█▄█▄█▄█▄▄▄▄▄▄█ ██          │
│                                             │
│   Press 'a' for Android                     │
│   Press 'i' for iOS                         │
│   Press 'w' for web                         │
│   Press 'r' to reload                       │
│   Press 'q' to quit                         │
│                                             │
└─────────────────────────────────────────────┘
```

### Passo 4: Abrir no Celular

#### iOS
1. Abra o app **Expo Go** no seu iPhone
2. Clique em **Scan QR Code**
3. Aponte a câmera para o QR code
4. O app carregará automaticamente

#### Android
1. Abra o app **Expo Go** no seu Android
2. Clique em **Scan QR Code**
3. Aponte a câmera para o QR code
4. O app carregará automaticamente

---

## 📱 Guia de Uso

### 1. Primeira Execução

Quando abrir o app pela primeira vez, você verá a tela de login.

### 2. Criar Conta

**Como Cliente:**
1. Clique em "Cadastro"
2. Selecione "Sou Cliente"
3. Preencha: Nome, Email, Telefone, Endereço, Senha
4. Clique em "Cadastrar"

**Como Prestador:**
1. Clique em "Cadastro"
2. Selecione "Sou Prestador"
3. Preencha: Nome, Email, Telefone, Endereço, Senha
4. Clique em "Cadastrar"

### 3. Fazer Login

1. Clique em "Entrar"
2. Selecione o tipo de usuário (Cliente ou Prestador)
3. Digite email e senha
4. Clique em "Entrar"

### 4. Funcionalidades do Cliente

**Home**
- Visualizar prestadores disponíveis
- Ver serviços oferecidos
- Acessar chat, pedidos, notificações e perfil

**Chat**
- Iniciar conversa com prestador
- Enviar e receber mensagens
- Histórico de conversas

**Carteira**
- Ver saldo disponível (começa com R$ 300)
- Adicionar fundos
- Transferir para prestador

**Pedidos**
- Ver pedidos realizados
- Status de cada pedido

**Notificações**
- Receber notificações de pedidos
- Marcar como lida

### 5. Funcionalidades do Prestador

**Pedidos**
- Ver pedidos recebidos
- Aceitar ou recusar pedidos
- Marcar como concluído

**Serviços**
- Adicionar serviços
- Editar serviços
- Listar serviços oferecidos

**Chat**
- Conversar com clientes
- Histórico de mensagens

**Saques**
- Solicitar saque de saldo
- Ver histórico de saques
- Status de cada saque

**Perfil**
- Editar informações
- Ver avaliações

---

## 🎨 Design e Cores

O projeto utiliza um design elegante e sofisticado com:

- **Tema Escuro** - Fundo escuro para reduzir fadiga ocular
- **Paleta de Cores**:
  - Primária: Azul (#007AFF)
  - Sucesso: Verde (#34C759)
  - Alerta: Laranja (#FF9500)
  - Erro: Vermelho (#FF3B30)
  - Fundo: Cinza muito escuro (#1A1A1A)

---

## 📁 Estrutura do Projeto

```
conecta-local/
├── app/                          # Telas do aplicativo
│   ├── (auth)/                   # Telas de autenticação
│   │   ├── login.tsx
│   │   ├── signup.tsx
│   │   └── select-user-type.tsx
│   ├── (client)/                 # Telas do cliente
│   │   ├── (tabs)/
│   │   │   ├── index.tsx         # Home do cliente
│   │   │   ├── chat.tsx
│   │   │   ├── profile.tsx
│   │   │   └── _layout.tsx
│   │   └── chat/[id].tsx         # Chat individual
│   └── (provider)/               # Telas do prestador
│       ├── (tabs)/
│       │   ├── index.tsx         # Pedidos
│       │   ├── services.tsx
│       │   ├── chat.tsx
│       │   ├── profile.tsx
│       │   ├── withdrawals.tsx   # Saques
│       │   └── _layout.tsx
│       └── chat/[id].tsx
├── components/                   # Componentes reutilizáveis
├── contexts/                     # Contextos React
│   ├── AuthContext.tsx
│   └── AppDataContext.tsx
├── hooks/                        # Custom hooks
├── lib/                          # Utilitários
├── constants/                    # Constantes
├── assets/                       # Imagens e ícones
├── package.json
├── app.config.ts                 # Configuração Expo
├── tailwind.config.js            # Configuração Tailwind
└── README_ENTREGA.md             # Este arquivo
```

---

## 🧪 Testando as Funcionalidades

### Teste 1: Cadastro e Login
```
1. Clique em "Cadastro"
2. Preencha os dados
3. Clique em "Cadastrar"
4. Faça logout
5. Faça login com as mesmas credenciais
✅ Resultado esperado: Login bem-sucedido
```

### Teste 2: Chat
```
1. Crie 2 contas: 1 cliente + 1 prestador
2. Como cliente: Vá para Chat → Selecione prestador → Envie mensagem
3. Mude para conta de prestador
4. Vá para Chat
✅ Resultado esperado: Mensagem aparece no chat do prestador
```

### Teste 3: Carteira
```
1. Cadastre como cliente
2. Vá para Perfil
3. Verifique saldo inicial: R$ 300.00
4. Clique em "Adicionar Saldo"
5. Digite R$ 100
6. Clique em "Adicionar"
✅ Resultado esperado: Saldo agora é R$ 400.00
```

### Teste 4: Pedidos
```
1. Como cliente: Selecione um serviço → Clique em "Contratar"
2. Mude para conta de prestador
3. Vá para "Pedidos"
✅ Resultado esperado: Pedido aparece com status "Pendente"
```

### Teste 5: Saques (Prestador)
```
1. Cadastre como prestador
2. Vá para aba "Saques"
3. Clique em "Solicitar Saque"
4. Digite valor e conta bancária
5. Clique em "Solicitar Saque"
✅ Resultado esperado: Saque solicitado com sucesso
```

---

## 🔧 Troubleshooting

### Problema: "Cannot find module"
**Solução:**
```bash
pnpm install
# ou
npm install
```

### Problema: "Expo Go não conecta"
**Solução:**
1. Verifique se está na mesma rede WiFi
2. Reinicie o servidor: `pnpm dev`
3. Escaneie novamente o QR code

### Problema: "Erro ao fazer login"
**Solução:**
1. Verifique se criou a conta primeiro
2. Confirme que está usando o mesmo email e senha
3. Limpe o cache do app no celular

### Problema: "Mensagens não aparecem no chat"
**Solução:**
1. Verifique se ambas as contas estão logadas
2. Recarregue o app (puxar para baixo)
3. Reinicie o servidor Expo

---

## 📝 Comandos Úteis

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev

# Limpar cache
pnpm expo start --clear

# Resetar projeto
pnpm expo start --reset-cache

# Build para iOS
pnpm expo build:ios

# Build para Android
pnpm expo build:android
```

---

## 📚 Tecnologias Utilizadas

- **React Native** - Framework mobile
- **Expo** - Plataforma para desenvolvimento React Native
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **React Navigation** - Navegação
- **Reanimated** - Animações
- **AsyncStorage** - Persistência de dados local
- **Axios** - Cliente HTTP (preparado para backend)

---

## 🎬 Vídeo de Apresentação

O vídeo de apresentação está disponível no YouTube (não listado):

**Link:** [Será fornecido separadamente]

**Conteúdo do vídeo:**
- Apresentação do projeto
- Demonstração de todas as funcionalidades
- Fluxo de uso (cliente e prestador)
- Testes de funcionalidades
- Conclusão

---

## 📦 Entrega

### Arquivos Inclusos

✅ Código-fonte completo do projeto  
✅ README.md com instruções  
✅ package.json com todas as dependências  
✅ Configurações do Expo (app.config.ts)  
✅ Configurações do Tailwind  
✅ Contextos e hooks customizados  
✅ Componentes reutilizáveis  

### Arquivos Excluídos

❌ node_modules (será instalado com `pnpm install`)  
❌ .expo (será criado automaticamente)  
❌ .manus (arquivos internos da plataforma)  

---

## ✅ Checklist de Entrega

- [x] Código-fonte completo
- [x] README.md com instruções passo a passo
- [x] Slide de apresentação com nomes e matrículas
- [x] Vídeo de apresentação no YouTube
- [x] Branch "versao-final" no GitHub
- [x] Arquivo .zip sem node_modules
- [x] Todas as funcionalidades implementadas
- [x] Design elegante e sofisticado
- [x] Contraste de cores correto
- [x] Chat com persistência
- [x] Carteira digital funcional
- [x] Sistema de saques para prestadores

---

## 📞 Suporte

Em caso de dúvidas ou problemas:

1. Verifique o arquivo `README_CONECTA_LOCAL.md` (este arquivo)
2. Consulte a seção "Troubleshooting"
3. Verifique os logs do Expo no terminal
4. Limpe o cache: `pnpm expo start --clear`

---

## 📄 Licença

Este projeto foi desenvolvido como trabalho acadêmico para a disciplina de Desenvolvimento de Aplicações Mobile.

---




