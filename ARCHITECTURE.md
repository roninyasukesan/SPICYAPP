# Documentação da Arquitetura do Projeto SpicyModels

Este documento fornece uma visão geral da estrutura do projeto, stack tecnológica, componentes principais e a integração com o banco de dados.

## 🛠 Tech Stack

### Core
*   **Framework:** [Next.js 15.5.9](https://nextjs.org/) (App Router)
*   **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
*   **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
*   **Componentes UI:** [Radix UI](https://www.radix-ui.com/) (base para componentes acessíveis)
*   **Ícones:** [Lucide React](https://lucide.dev/)

### Backend & Dados
*   **Banco de Dados & Auth:** [Supabase](https://supabase.com/)
*   **Cliente Supabase:** `@supabase/ssr` (Server-Side Rendering) e `@supabase/supabase-js`
*   **Validação de Dados:** [Zod](https://zod.dev/)

### Gerenciamento de Estado & Formulários
*   **Formulários:** `react-hook-form`
*   **Resolução de Schemas:** `@hookform/resolvers`

---

## 📂 Estrutura de Diretórios

### `/app` (Rotas & Páginas)
A aplicação utiliza o **App Router** do Next.js.

*   **Páginas Principais:**
    *   `/`: Home Page (Landing Page).
    *   `/auth/*`: Autenticação (`login`, `sign-up`, `sign-up-success`).
    *   `/dashboard`: Painel do usuário logado.
    *   `/spicy-coins`: Página de compra e carteira de moedas virtuais.
*   **Funcionalidades Específicas:**
    *   `/luxury-escorts`: Listagem de acompanhantes de luxo.
    *   `/content-creators`: Listagem de criadores de conteúdo (estilo OnlyFans).
    *   `/spicytube`: Plataforma de vídeos (estilo YouTube/TikTok).
    *   `/cam-chat`: Salas de vídeo ao vivo.
    *   `/social`: Rede social interna (`explore`, `messages`, `profile`).
*   **API Routes (`/app/api`):**
    *   `/test-db`: Rota de teste de conexão com Supabase.
    *   Outras rotas para manipulação de dados (`posts`, `videos`, etc.).

### `/components` (Componentes React)

*   **`/ui`**: Componentes atômicos reutilizáveis (botões, inputs, cards, dialogs). Baseados em Shadcn/UI.
*   **Componentes de Funcionalidade (Features):**
    *   `search-filters.tsx`: Barra de busca e filtros (Home).
    *   `spicy-coins-section.tsx`: Seção de pacotes de moedas.
    *   `featured-profiles.tsx`: Grid de perfis em destaque.
    *   `hero.tsx`: Seção principal da Home.
    *   `auth/*`: Componentes de autenticação (`login-dialog.tsx`).
    *   `spicytube-*`: Componentes específicos da área de vídeos.

### `/lib` (Lógica & Utilitários)

*   **`/supabase`**: Configuração do cliente Supabase.
    *   `client.ts`: Cliente para componentes Client-Side (`createBrowserClient`).
    *   `server.ts`: Cliente para componentes Server-Side (`createServerClient`) com manipulação de cookies.
    *   `middleware.ts`: Middleware para proteção de rotas e gestão de sessão.
*   `utils.ts`: Funções utilitárias (ex: `cn` para merge de classes Tailwind).

---

## 🔌 Conexão com Banco de Dados (Supabase)

A conexão é gerenciada através da biblioteca `@supabase/ssr`, permitindo autenticação e queries seguras tanto no servidor (SSR) quanto no cliente (CSR).

### Configuração
As credenciais são armazenadas no arquivo `.env.local`:
*   `NEXT_PUBLIC_SUPABASE_URL`
*   `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Padrão de Uso
1.  **Server Components (`lib/supabase/server.ts`):**
    Utilizado em `page.tsx` ou `layout.tsx` para buscar dados antes da renderização ou verificar sessão do usuário via cookies.
    ```typescript
    import { createClient } from "@/lib/supabase/server"
    const supabase = await createClient()
    const { data } = await supabase.from('users').select('*')
    ```

2.  **Client Components (`lib/supabase/client.ts`):**
    Utilizado em componentes interativos (ex: formulários, botões de like) que rodam no navegador.
    ```typescript
    import { createClient } from "@/lib/supabase/client"
    const supabase = createClient()
    // Event listeners, realtime subscriptions, etc.
    ```

---

## 🔄 Fluxo de Dados

1.  **Autenticação:** O usuário faz login via Supabase Auth. O token de sessão é armazenado em cookies seguros.
2.  **Proteção de Rotas:** O Middleware verifica a presença do cookie de sessão para permitir/bloquear acesso a rotas protegidas (ex: `/dashboard`).
3.  **Busca de Dados:**
    *   **SSR:** Dados iniciais são carregados no servidor para SEO e performance.
    *   **CSR:** Interações subsequentes (filtros, paginação) podem buscar dados diretamente do cliente via API do Supabase.

---

## 🚀 Próximos Passos Sugeridos

1.  **Implementar Busca Real:** Conectar o componente `SearchFilters` com uma query real ao Supabase.
2.  **Menu Mobile:** Melhorar a navegação mobile transformando o menu atual em um `Sheet` (Drawer lateral).
3.  **Schema do Banco:** Definir e criar as tabelas `profiles`, `posts`, `products` no Supabase.

---

## 🆕 Atualizações Recentes (UI, Lógica, API e Dashboards)

### Interface (UI)
- Redirecionamento automático pós-login conforme o papel do usuário (cliente/modelo/admin).
  - Implementado no componente de diálogo de login: [login-dialog.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/components/auth/login-dialog.tsx#L20-L50)
  - Implementado também na página de login: [login/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/auth/login/page.tsx#L15-L40)
- Dashboard resiliente para dados parciais:
  - Tratamento de papéis usando `user.userType` ou `user.user_type` para compatibilidade.
  - Referência: [dashboard-interface.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/components/dashboard-interface.tsx#L50-L75)

### Lógica (Auth & Guards)
- Logins de teste em ambiente de desenvolvimento para visualização rápida dos dashboards:
  - Clientes: `cliente@email.com` / `cliente1`
  - Modelos: `modelo@email.com` / `modelo1`
  - Admin: `admin@email.com` / `admin1`
  - Implementação: [auth-context.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/contexts/auth-context.tsx#L62-L140)
- Correção do papel do admin nos logins de teste (`userType: "admin"`).
  - Referência: [auth-context.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/contexts/auth-context.tsx#L102-L110)
- Guards de acesso por papel nas páginas de dashboard:
  - Cliente: [client/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/client/page.tsx)
  - Modelo: [model/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/model/page.tsx)
  - Admin (página raiz e subpáginas): [admin/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/page.tsx)

### API (fallbacks e robustez)
- `coinsApi` com fallbacks para ambientes sem schema completo:
  - Quando a tabela `spicy_coins_wallets` não existe (`PGRST205`), retorna carteira mock para não quebrar o dashboard.
  - Quando a tabela de transações não existe, retorna dados mock ou listas vazias.
  - Referência: [api.ts (coinsApi)](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/lib/api.ts#L175-L270)
- `bookingApi` retorna lista vazia quando a tabela `bookings` está ausente:
  - Referência: [api.ts (bookingApi)](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/lib/api.ts#L137-L156)
- Outras APIs disponíveis:
  - `userApi`, `modelApi`, `messagesApi` em [api.ts](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/lib/api.ts)

### Páginas de Dashboard Criadas/Atualizadas
- Dashboard genérico: [app/dashboard/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/page.tsx)
- Dashboard por papel:
  - Cliente: [app/dashboard/client/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/client/page.tsx)
  - Modelo: [app/dashboard/model/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/model/page.tsx)
  - Admin (raiz): [app/dashboard/admin/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/page.tsx)
- Subpáginas do Admin:
  - Usuários: [admin/users/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/users/page.tsx)
  - Modelos: [admin/models/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/models/page.tsx)
  - Assinaturas: [admin/subscriptions/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/subscriptions/page.tsx)
  - Suporte: [admin/support/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/support/page.tsx)
  - Editor de Conteúdo: [admin/wysiwyg-editor/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/wysiwyg-editor/page.tsx)

### Notas de Desenvolvimento
- Preview de desenvolvimento configurado em porta alternativa para evitar conflitos:
  - `http://localhost:3002/`
- Middleware de proteção:
  - [lib/supabase/middleware.ts](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/lib/supabase/middleware.ts#L46-L65)

---

## 🧪 Modo Demo/Mock e Parâmetros para Integração Real

### Objetivo
Manter todas as páginas e fluxos funcionais com dados mockados e fallbacks, garantindo testes de interface e navegação. Após a validação visual, substituir gradualmente pelos dados reais do Supabase.

### Diretivas de Demo
- Links e páginas devem ser funcionais e navegáveis:
  - Exemplos ajustados:
    - Botão “Ver Perfil Completo” aponta para perfil: [featured-profiles.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/components/featured-profiles.tsx)
    - Ação rápida no dashboard envia para páginas existentes: [dashboard-interface.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/components/dashboard-interface.tsx#L268-L274)
- Fallbacks em APIs quando tabelas não existem:
  - `coinsApi`: retorna carteira mock e transações mock quando `spicy_coins_*` não está criado.
  - `bookingApi`: retorna lista vazia quando `bookings` não está criado.

### WYSIWYG (Admin) e Conteúdo de Páginas
- Editor Admin: [admin/wysiwyg-editor/page.tsx](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/wysiwyg-editor/page.tsx)
  - Modo Página: salva conteúdo no localStorage quando `NEXT_PUBLIC_DEMO_MODE=true`
    - Implementação: [page.tsx:L118-L131](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/wysiwyg-editor/page.tsx#L118-L131)
    - Chave: `wysiwyg:page:hero` com estrutura `{ title, meta_description, content_html, updated_at }`
  - Modo Blog: persiste posts em um array no localStorage
    - Implementação: [page.tsx:L88-L99](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/app/dashboard/admin/wysiwyg-editor/page.tsx#L88-L99)
    - Chave: `wysiwyg:blog:posts` com itens `{ id, title, content_html, meta_description, created_at }`
- Hero (Home) consome conteúdo salvo:
  - Carrega título e meta-description de `wysiwyg:page:hero`
    - Leitura: [hero.tsx:L15-L22](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/components/hero.tsx#L15-L22)
    - Renderização: [hero.tsx:L55-L73](file:///c:/Users/hakun/Documents/trae_projects/SPICYAPP/components/hero.tsx#L55-L73)
- Como testar no modo demo:
  - Entrar como Admin: `admin@email.com` / `admin1`
  - Abrir Editor: Dashboard Admin → “Abrir WYSIWYG Editor”
  - Selecionar “Página”, preencher Título e Meta Description, salvar
  - Voltar à Home e verificar Headline/Subheadline atualizadas

### Parâmetros (a serem trocados por dados reais)
- Feature flag:
  - `NEXT_PUBLIC_DEMO_MODE=true` (definido em `.env.example` e copiado para `.env.local`) para controlar uso de mocks/fallbacks no client.
- Tabelas Supabase esperadas:
  - `users`: `id`, `email`, `name`, `user_type`, `is_verified`, `is_premium`, `created_at`, `updated_at`
  - `model_profiles`: `id`, `user_id`, `artistic_name`, `location_city`, `location_state`, `is_online`, `services[]`, `created_at`, `updated_at`
  - `model_photos`: `id`, `profile_id`, `photo_url`, `is_primary`, `order_index`, `created_at`
  - `bookings`: `id`, `client_id`, `model_profile_id`, `service`, `booking_date`, `duration`, `total_amount`, `status`, `created_at`, `updated_at`
  - `spicy_coins_wallets`: `user_id`, `balance`, `total_earned`, `created_at`, `updated_at`
  - `spicy_coins_transactions`: `id`, `user_id`, `type`, `amount`, `description`, `status`, `created_at`
  - `conversations`: `id`, `participant_1`, `participant_2`, `last_message_id`, `updated_at`, `created_at`
  - `messages`: `id`, `conversation_id`, `sender_id`, `content`, `created_at`
- Contratos de API (biblioteca `lib/api.ts`):
  - `coinsApi.getWallet(userId)`: retorna `{ user_id, balance, total_earned, created_at, updated_at }`
  - `coinsApi.getTransactions(userId, limit)`: retorna `Transaction[]`
  - `coinsApi.updateBalance(userId, amount, type)`: atualiza saldo e retorna carteira
  - `bookingApi.getByUser(userId, userType)`: retorna lista de reservas/agendamentos
  - `messagesApi.getConversations(userId)`: retorna conversas com relacionamento
  - `messagesApi.getMessages(conversationId, limit)`: retorna mensagens
- Rotas que permanecem como demo até integração:
  - `/dashboard/*` (cliente, modelo, admin): dados básicos + mocks visuais
  - `/social/*` (explore, messages, profile): usa mocks e rotas funcionais
  - `/profile/[id]`: página funcional com navegação; dados podem ser mock ou reais conforme disponibilidade

### Procedimento de Migração para Dados Reais
- Habilitar `DEMO_MODE=false` e criar tabelas listadas acima no Supabase.
- Remover fallbacks do `coinsApi` e `bookingApi` gradualmente.
- Validar Guards e fluxos de login com usuários reais.
- Adicionar componentes de loading e empty states com base no estado real das tabelas.

---

## 📜 Histórico de Versões / Progresso

### v0.5.1 - Configuração Git
- **Data:** 2026-01-05
- **Status:** Repositório local configurado.
- **Git/Controle de Versão:**
  - Remote `origin` configurado para: `https://github.com/roninyasukesan/SPICYAPP.git`
  - Usuário local configurado: `roninyasukesan`
  - Email local: `moneytalkstattoo@gmail.com`

### v0.5.0 (Atual) - Persistência Demo & Gestão Admin
- **Data:** 2026-01-05
- **Status:** Interface estável com persistência local (Demo Mode).
- **Novidades:**
  - **Admin - Gestão de Usuários (Demo):** Adicionar, verificar, tornar premium e suspender usuários (persiste em `localStorage`).
  - **Admin - Gestão de Modelos (Demo):** Gerenciar perfis de modelos, fotos e status (persiste em `localStorage`).
  - **Modelos - Gestão de Conteúdo:** Nova aba no dashboard para upload simulado de fotos/posts (persiste em `localStorage`).
  - **Autenticação:** Login simulado com contas de teste (`cliente`, `modelo`, `admin`) e persistência de sessão.
  - **WYSIWYG:** Edição de conteúdo da Home e Blog com salvamento local.
- **Git/Controle de Versão:**
  - Repositório local ativo.
  - Remote: Pendente configuração para `roninyasukesan` (comando `git remote -v` retornou vazio).

### v0.4.0 - Dashboards por Papel
- Criação de dashboards específicos para Cliente, Modelo e Admin.
- Implementação de Guards (proteção de rotas) baseados no tipo de usuário.

### v0.3.0 - UI & Navegação
- Correção de links quebrados.
- Implementação de layouts responsivos e componentes Shadcn/UI.
- Home Page com Hero dinâmico.

