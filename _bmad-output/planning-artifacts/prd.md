---
stepsCompleted: [1, 2, "2b", "2c", 3, 4, "5-skipped", "6-skipped", 7, 8, 9, 10, 11]
inputDocuments:
  - "docs/product-brief-agenda-clean-2026-03-10 2.md"
workflowType: 'prd'
briefCount: 1
researchCount: 0
projectDocsCount: 0
date: 2026-04-08
classification:
  projectType: web_app
  domain: general
  complexity: low
  projectContext: greenfield
  phase: mvp_validation
vision:
  statement: "Transformar agendamento caótico (WhatsApp/ligação) em um processo digital, centralizado e sem conflitos — onde cliente agenda por conta própria em tempo real e admin tem visibilidade total."
  differentiators:
    - "Zero Fricção: Cliente não precisa conversar com ninguém. Login com Google + 2 cliques = agendado"
    - "Smart: Sistema bloqueia double-booking automaticamente — sem risco de conflito"
    - "Profissional: Status de ciclo de vida reflete a operação real"
  insight: "A empresa de limpeza não precisa de mais features. Precisa sair do manual e entrar no automático."
---

# Product Requirements Document - agenda-clean

**Autor:** Emanoel
**Data:** 2026-04-08

## Executive Summary

**agenda-clean** é um sistema web que transforma o agendamento de serviços de limpeza de sofá de um processo manual e fragmentado (WhatsApp, ligação, anotações) em um fluxo digital centralizado, sem conflitos e acessível em tempo real.

Hoje, a empresa opera agendamentos informais que resultam em conflitos de horário, falta de histórico, e experiência ruim tanto para cliente quanto para prestador. O sistema resolve isso permitindo que clientes agendem de forma autônoma via login com Google, enquanto o prestador gerencia toda agenda através de um painel administrativo único com ciclo de vida de atendimento estruturado.

O MVP é um aplicativo web single-page para validação rápida com um cliente específico. Foco: eliminar fricção do agendamento e eliminar double-booking automaticamente.

### O que Torna Especial

- **Zero Fricção de Onboarding:** Cliente não precisa fazer cadastro manual. Login com Google cria conta automaticamente e permite agendar em 2 cliques.
- **Inteligência de Conflito:** Sistema bloqueia automaticamente a tentativa de agendar dois serviços no mesmo dia/horário, exceto quando slots foram cancelados (que voltam a ficar disponíveis).
- **Operação Profissional:** Status estruturado (solicitado → confirmado → em_atendimento → concluído/cancelado) reflete o ciclo real do atendimento.

**Insight Central:** Não é sobre adicionar features. É sobre transformar "manual" em "automático". Tudo mais é detalhe.

## Project Classification

| Dimensão | Valor |
|---|---|
| **Tipo de Produto** | Web App (SPA) — React + Vite |
| **Domínio** | Geral (Operação de Negócio Local) |
| **Complexidade** | Baixa — agendamento simples, sem regulações especiais |
| **Contexto** | Greenfield — construindo do zero |
| **Fase** | MVP em validação |

## Success Criteria

### User Success (Cliente)

O cliente consegue agendar um serviço do zero até confirmação de disponibilidade **sem contato manual com o prestador**. Sucesso é medido por:

- ✅ Usuário completa fluxo de agendamento em uma única sessão (login → endereço → data/horário → confirmação)
- ✅ Usuário recebe confirmação imediata se o horário está disponível ou sugestão de alternativas
- ✅ Usuário consegue visualizar histórico completo de seus agendamentos com status atual
- ✅ Experiência sem fricção: zero frustração com processo de autenticação ou agendamento

### Business Success (Admin/Prestador)

O prestador de serviço consegue gerenciar toda sua agenda através do painel, eliminando riscos operacionais. Sucesso é medido por:

- ✅ **Zero double-bookings:** Nenhum conflito de horário registrado via sistema
- ✅ **Adoção:** Admin utiliza o painel para **100% das atualizações de status** (não volta ao WhatsApp)
- ✅ **Visibilidade completa:** Admin tem visão centralizada da agenda sem precisar de múltiplas ferramentas
- ✅ **Tempo economizado:** Redução significativa do tempo gasto respondendo dúvidas sobre disponibilidade

### Technical Success

O sistema está pronto para produção quando todos os requisitos funcionam sem falhas críticas:

- ✅ Autenticação Google funciona end-to-end sem erros
- ✅ Banco de dados persiste dados corretamente (nenhuma perda de agendamentos)
- ✅ Sistema responsivo e acessível em navegadores desktop e mobile
- ✅ Validação de conflito de horário funciona 100% das tentativas
- ✅ Performance aceitável (carregamento rápido, sem lags)

### Measurable Outcomes

| Métrica | Target MVP | Como Medir |
|---|---|---|
| Taxa de conclusão de agendamento | ≥ 80% | Usuários que iniciaram fluxo que completaram e salvaram agendamento |
| Conflitos de horário (double-booking) | 0 | Auditoria manual de agendamentos salvos no BD |
| Taxa de sucesso de autenticação | 100% | Teste automatizado + observação de primeiros 50 usuários |
| Adoção pelo admin | 100% | Observação: todas as atualizações de status vêm pelo painel |
| Disponibilidade do sistema | ≥ 99% | Uptime monitorado durante período de teste |

## Product Scope

### MVP - Minimum Viable Product

**Essential para validar a hipótese:**

- Autenticação via Google OAuth 2.0 (cliente + admin)
- Criação automática de conta no primeiro acesso
- Cliente: criar agendamento com endereço, data, horário, observações
- Cliente: visualizar seus own agendamentos + detalhes
- Admin: visualizar todos agendamentos + filtrar por data
- Admin: alterar status de agendamento (ciclo completo)
- Validação de conflito: bloquear two slots no mesmo dia/horário
- Agendamentos cancelados liberam slots para novos agendamentos

**Resultado esperado:** Validar que cliente agenda autonomamente e admin remove fricção operacional.

### Growth Features (Post-MVP)

**Features que aumentam valor, mas podem esperar:**

- Notificações (e-mail, SMS, WhatsApp)
- Cancelamento de agendamento pelo próprio cliente
- Edição de agendamento pelo cliente
- Múltiplos admins / controle de permissões
- Pagamento online
- Seleção de tipo de serviço / precificação
- Dashboard com gráficos e relatórios
- Sistema de avaliação / feedback
- Integração com Google Calendar

### Vision (Future)

**Onde o produto ideal chegaria:**

- Automação completa: notificações automáticas antes do agendamento
- Marketplace: múltiplas empresas de limpeza usando a plataforma
- Analytics: dados de demanda para ajudar prestador a ajustar preço e horários
- Mobile app nativo para conveniência máxima
- Integrações com sistemas de pagamento e CRM

## User Journeys

### Journey #1: Ana — "O Primeiro Agendamento" (Happy Path)

**Persona:** Cliente que precisa agendar limpeza de forma rápida e sem fricção.

**Situação:** Ana acordou e notou que seu sofá está muito sujo. Precisa de limpeza urgente.

**Jornada:**
1. Ana abre o site no celular
2. Vê "Entrar com Google" → clica → já está autenticada (usa Gmail dela)
3. Sistema cria perfil automaticamente
4. Ela vai para área de agendamentos
5. Preenche: endereço, data (hoje às 18h), observações ("sofá da sala, muito sujo")
6. Clica "Agendar"
7. Sistema valida: "Slot 18h hoje está **DISPONÍVEL**" ✅
8. Agendamento criado com status `solicitado`
9. Ana vê confirmação + histórico do seu agendamento
10. Momento "aha!": "Pronto, agendado! Não precisei falar com ninguém!"

**Capabilities Revealed:**
- Google OAuth login sem cadastro manual
- Auto-profile creation
- Agendamento form com validação de disponibilidade em tempo real
- Histórico de agendamentos do cliente
- Confirmação imediata

---

### Journey #2: Ana — "Slot Indisponível" (Edge Case - Recovery)

**Persona:** Cliente tentando agendar horário já ocupado.

**Situação:** Ana tenta agendar para amanhã às 14h, mas o slot está ocupado.

**Jornada:**
1. Ana preenche agendamento para amanhã 14h
2. Sistema valida: "Slot 14h amanhã está **OCUPADO**" ❌
3. Sistema oferece alternativas: "Disponível às 15h ou 16h?"
4. Ana escolhe 15h
5. Sistema confirma novo agendamento
6. Momento de resolução: "Ok, 15h funciona pra mim"

**Capabilities Revealed:**
- Real-time availability validation
- Graceful error handling (não falha, oferece alternativas)
- Alternative slot suggestions
- Conflict prevention

---

### Journey #3: Gestor — "Gerenciamento Centralizado" (Admin Happy Path)

**Persona:** Prestador/Admin responsável por toda agenda e equipe.

**Situação:** É segunda-feira, o gestor precisa estar a par de toda agenda da semana.

**Jornada:**
1. Gestor acessa o painel (já autenticado com Google)
2. Visualiza **todos os agendamentos da semana** em tabela centralizada
3. Vê status de cada um: solicitado, confirmado, em_atendimento, concluído
4. Cliente Ana agendou para hoje 18h, status `solicitado`
5. Gestor clica em Ana → muda status para `confirmado`
6. Gestor prepara equipe: "Temos limpeza hoje às 18h em [endereço]"
7. Às 18h, inicia atendimento → marca como `em_atendimento`
8. Termina atendimento → marca como `concluído`
9. Momento de delight: "Tudo centralizado, sem WhatsApp, sem confusão"

**Capabilities Revealed:**
- Admin dashboard com visão completa de agenda
- Filtro por data
- Status lifecycle management (solicitado → confirmado → em_atendimento → concluído/cancelado)
- Status update interface intuitiva

---

### Journey #4: Gestor — "Proteção contra Double-Booking" (System Protection)

**Persona:** Admin tentando adicionar agendamento manualmente para horário já ocupado.

**Situação:** Gestor recebe um cliente por telefone e tenta criar agendamento manualmente para horário já ocupado.

**Jornada:**
1. Admin tenta criar agendamento para hoje 18h (mesmo horário de Ana)
2. Sistema valida e retorna: "**Conflito!** Já existe agendamento às 18h hoje" ❌
3. Admin não consegue forçar — sistema bloqueia
4. Admin liga de volta: "Só temos 15h livre, data X"
5. Momento crucial: "**Zero conflito de horário aconteceu**"

**Capabilities Revealed:**
- Backend conflict detection logic
- System-enforced business rules (não deixa usuário errar)
- Reliable data integrity

---

### Journey Requirements Summary

**User Experience Requirements:**
- Frictionless authentication (Google OAuth, auto-profile)
- Real-time availability feedback
- Graceful error handling with alternatives
- Clear status visibility

**Admin/Operational Requirements:**
- Centralized dashboard with complete visibility
- Simple status management interface
- Automatic conflict prevention
- Reliable data persistence

**System Requirements:**
- Conflict detection algorithm (same day + same time)
- Status lifecycle enforcement
- Data validation at all entry points

## Web App Specific Requirements

### Project-Type Overview

**agenda-clean** é desenvolvido como uma **Single Page Application (SPA)** usando React + Vite. Toda a lógica e renderização de UI acontece no navegador, enquanto a API gerencia dados e regras de negócio no backend. Essa arquitetura permite performance rápida, menor latência nas interações, e experiência fluida no cliente e admin.

### Technical Architecture Considerations

**Frontend Architecture:**
- **SPA (Single Page Application)**: React 18+ com Vite como bundler
- **Responsivo Mobile-First**: Suporta desktop e mobile browsers
- **Modern Browsers Only**: Chrome, Firefox, Safari (últimas 2 versões), Edge
- **Styling**: TailwindCSS + shadcn/ui para componentes acessíveis e consistentes
- **State Management**: Context API ou gerenciador leve (para simplicidade MVP)

**Backend Architecture:**
- **Framework**: Node.js + Express
- **Database**: PostgreSQL com Prisma ORM
- **Authentication**: Passport.js + Google OAuth 2.0 + JWT
- **API Style**: RESTful com endpoints bem definidos

**Data Flow:**
1. Cliente faz ação na UI (ex: "criar agendamento")
2. SPA envia requisição para API
3. Backend valida (conflitos, autenticação, negócio)
4. Backend persiste ou retorna erro
5. SPA atualiza UI baseado em resposta

### Browser & Device Support

- **Desktop**: Chrome, Firefox, Safari, Edge (últimas 2 versões)
- **Mobile**: iOS Safari, Chrome Mobile (últimas 2 versões)
- **Responsividade**: Mobile-first design (79px+ width no mínimo)
- **Offline**: MVP sem suporte offline (sempre precisa de internet)

### SEO & Discoverability

**MVP:** Sem requisitos SEO. Cliente de negócio acessa por link direto (não precisa aparecer no Google). Pagina estática de landing pode incluir:
- Descrição básica do serviço
- Link para sistema de agendamento
- Contato do prestador

### Real-Time Requirements

**MVP:** Sem WebSocket ou real-time. Abordagem simples:
- Cliente recarrega página para ver status atualizado
- Admin recarrega painel para ver novos agendamentos
- Sincronização manual suficiente para MVP

**Growth (Pós-MVP):** WebSocket para notificações live e atualizações automáticas de status.

### Accessibility (WCAG)

**MVP:** Acessibilidade básica (sem requisito formal):
- Semantic HTML5 (usar tags corretas: `<button>`, `<form>`, `<label>`)
- Alt text em imagens
- Cores com contraste adequado (não precisa WCAG AA, mas não roxo em preto)
- Navegação por teclado funcional (todos inputs alcançáveis via Tab)
- shadcn/ui já fornece muita acessibilidade automática

**Growth (Pós-MVP):** Certificação WCAG 2.1 Level AA se escalar.

### Performance Targets

- **Initial Load**: < 3s (mobile 4G)
- **Interaction Response**: < 100ms
- **API Response**: < 500ms (P99)
- **Bundle Size**: < 200KB (gzipped)

### Deployment Architecture

**Frontend:**
- Vercel (free tier) com automatic deployments from Git
- CDN global incluso
- HTTPS automático

**Backend:**
- Render (free tier) ou Railway
- Auto-restart if fails
- PostgreSQL: Supabase free tier

**Database:**
- PostgreSQL em Supabase
- Backups automáticos diários
- SSL encrypted connection

## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** Problem-Solving MVP  
**Core Philosophy:** Resolver o problema específico (agendamento sem conflito) com máxima simplicidade. Foco no essencial que valida a hipótese.

**What We're NOT Building in MVP:**
- Notificações (email, SMS, push)
- Sistema de avaliação/feedback
- Relatórios e analytics
- Múltiplos admins
- Pagamento online
- App mobile nativo

**What We ARE Building:**
- Autenticação Google zero-friction
- Agendamento cliente simples (endereço + data + horário)
- Painel admin para gerenciar agenda
- Proteção automática contra double-booking
- Ciclo de vida de status estruturado

### MVP Feature Set (Phase 1: MVP)

**Timeline:** 4-6 semanas de desenvolvimento

**Core User Journeys Supported:**
1. Ana — Primeiro agendamento (happy path)
2. Ana — Slot indisponível (error recovery)
3. Gestor — Gerenciamento centralizado
4. Gestor — Proteção contra double-booking

**Must-Have Capabilities (MVP):**

| Capability | Descrição |
|---|---|
| **Google OAuth Login** | Cliente e admin fazem login com Google |
| **Auto-Profile Creation** | Perfil criado automaticamente no primeiro login |
| **Simple Booking Form** | Cliente preenche: endereço, data, horário |
| **Real-Time Availability Check** | Sistema valida conflito imediatamente |
| **Booking Confirmation** | Agendamento salvo com status `solicitado` |
| **Admin Dashboard** | Visão completa de todos agendamentos |
| **Date Filter** | Admin filtra por data (busca simples) |
| **Status Lifecycle** | Admin altera status: solicitado → confirmado → em_atendimento → concluído/cancelado |
| **Conflict Prevention** | Sistema bloqueia automaticamente double-booking |
| **Cancelled Slot Release** | Agendamentos cancelados liberam slot imediatamente |

**Out of MVP Scope:**
- ❌ Histórico de agendamentos para cliente (view-only em v2)
- ❌ Cancelamento de agendamento pelo cliente (apenas admin cancela)
- ❌ Edição de agendamento (fixo após criação)
- ❌ Observações/notas no agendamento
- ❌ Múltiplos tipos de serviço
- ❌ Notificações automáticas

### Post-MVP Features

**Phase 2 (Growth - 6-12 semanas após MVP):**

Funcionalidades que aumentam valor mas podem esperar:

- Notificações por email cliente (confirmação + lembretes)
- Cliente visualiza histórico de seus agendamentos
- Cliente pode cancelar próprio agendamento (com confirmação admin)
- Admin pode editar agendamento
- Dashboard com gráficos básicos (agendamentos por semana)
- Tipos de serviço selecionáveis
- Precificação básica por tipo

**Phase 3 (Expansion - Roadmap futuro):**

Visão de longo prazo:

- Múltiplos admins com permissões
- Sistema de pagamento online
- Integração com Google Calendar para auto-calendário
- Notificações por WhatsApp (via API)
- App mobile nativa (iOS + Android)
- Marketplace: múltiplas empresas de limpeza na plataforma
- Analytics avançado de demanda

### Risk Mitigation Strategy

**Technical Risks:**

| Risk | Mitigation |
|---|---|
| **Google OAuth complexity** | Usar Passport.js (biblioteca simplifica 80%) + documentação clara |
| **Database conflicts** | Validação no backend (não confiar só em frontend) + testes de concorrência |
| **Performance sob carga** | MVP é single-customer (não precisa escalar agora), monitore performance mesmo assim |
| **Browser compatibility** | Suporte moderno only (Chrome, Firefox, Safari 2 últimas versões) |

**Market Risks:**

| Risk | Validation Strategy |
|---|---|
| **Cliente não adota (fica WhatsApp)** | Pilotar com 1 cliente real durante MVP, treinar pessoalmente, feedback semanal |
| **UX confusa** | Testes com 5-10 usuários reais antes de launch, ajustar baseado em feedback |
| **Conflito de horário ainda acontece** | Testes automatizados que validam 100% das tentativas de double-booking |

**Resource Risks:**

| Risk | Contingency |
|---|---|
| **Menos tempo que planejado** | Se ficar apertado, remova: date filter avançado, observações, tipos de serviço |
| **Equipe menor** | MVP pode ser feito com 1 dev full-stack + 1 designer/PM (comunique com usuário semanalmente) |
| **Escolha tech errada** | Stack já é standard (React/Node/Postgres), documentação abundante |

### MVP Success Definition

MVP está **pronto para produção** quando:

✅ **Critérios de Aceite (todos presentes):**
1. Login Google funciona end-to-end
2. Conta criada automaticamente no primeiro login
3. Cliente cria agendamento com sucesso
4. Agendamento salvo no BD com todos dados
5. Client vê confirmação + seu agendamento na lista
6. Admin vê TODOS agendamentos
7. Admin altera status de qualquer agendamento
8. Sistema impede double-booking (tentativa retorna erro)
9. Agendamentos cancelados liberam slots

✅ **Validação com Cliente Real:**
- Cliente usa sistema por 1 semana
- Realiza mínimo 20 agendamentos
- Taxa de conclusão ≥ 80%
- Sem frustração com UX
- Admin consegue gerenciar agenda sem WhatsApp

✅ **Technical Health:**
- Uptime ≥ 99% durante semana de teste
- Nenhuma perda de agendamento (BD confiável)
- Performance < 3s load, < 100ms interaction
- Todos endpoints testados (automated)

### Resource & Timeline Estimate

**Team Composition:**
- 1 Developer Full-Stack (React + Node.js)
- 1 Designer/PM (UI/UX + product decisions)
- 1 QA/Tester (ou dev faz testing também)

**Effort Estimate:**
- Backend API: 2-3 semanas
- Frontend SPA: 2-3 semanas
- Testing + deployment setup: 1 semana
- **Total: 4-6 semanas de desenvolvimento**

**Plus:**
- 1 semana de pilot com cliente real
- 1 semana de ajustes baseado em feedback

## Functional Requirements

### Authentication & User Management

- FR1: Usuário pode fazer login com conta Google OAuth 2.0
- FR2: Conta é criada automaticamente no primeiro login bem-sucedido
- FR3: Sistema diferencia entre papel "cliente" e "admin" baseado em email configurado no backend
- FR4: Usuário autenticado é redirecionado para sua área correspondente (cliente → agendamentos; admin → painel de gestão)
- FR5: Usuário pode fazer logout e retorna para página de login

### Client Booking

- FR6: Cliente pode criar novo agendamento através do formulário
- FR7: Cliente fornece obrigatoriamente: endereço, data, horário (hora do dia em que deseja)
- FR8: Sistema valida disponibilidade em tempo real durante criação
- FR9: Se slot está indisponível (já agendado), sistema retorna erro claro + oferece 2-3 horários alternativos
- FR10: Se slot está disponível, agendamento é criado imediatamente com status `solicitado`
- FR11: Cliente recebe confirmação visual imediata ("Agendado para DD/MM/YYYY às HH:mm")
- FR12: Cliente visualiza lista de TODOS seus próprios agendamentos com status atual de cada um
- FR13: Cliente pode clicar em um agendamento para visualizar detalhes completos (endereço, data, hora, status)

### Admin Agenda Management

- FR14: Admin visualiza TODOS agendamentos de TODOS os clientes em uma única visão
- FR15: Admin pode filtrar agendamentos por data específica (hoje, semana, mês)
- FR16: Admin visualiza para cada agendamento: nome cliente, endereço, data, hora, status atual
- FR17: Admin pode alterar status de qualquer agendamento com um clique
- FR18: Status válidos que admin pode selecionar: `confirmado`, `em_atendimento`, `concluído`, `cancelado`
- FR19: Admin recebe feedback visual quando status é alterado com sucesso

### Availability & Conflict Management

- FR20: Sistema impede fisicamente 2 agendamentos no mesmo dia + hora (validação backend)
- FR21: Tentativa de criar agendamento em slot ocupado (status != cancelado) retorna erro ao cliente
- FR22: Agendamentos com status `cancelado` liberam imediatamente aquele slot para novo agendamento
- FR23: Sistema recalcula disponibilidade em tempo real (não cacheia inválido)
- FR24: Conflito é impossível mesmo se múltiplas requisições chegarem simultâneas (database-level locking)

### Data Persistence & Integrity

- FR25: Cada agendamento é persistido no banco de dados com: id único, cliente, endereço, data, hora, status, timestamps
- FR26: Alterações de status são persistidas e refletem imediatamente para admin que recarrega
- FR27: Nenhum agendamento é perdido (dados são backup automático diário)
- FR28: Cada agendamento tem `created_at` e `updated_at` timestamps

### Session & Security Basics

- FR29: Sessão do usuário persiste enquanto browser está aberto (JWT ou similar)
- FR30: Logout destroy a sessão (usuário precisa fazer login de novo)
- FR31: Cliente NÃO consegue visualizar agendamentos de outros clientes
- FR32: Cliente NÃO consegue alterar status de agendamentos
- FR33: Admin consegue visualizar e gerenciar todos agendamentos (autorização implementada)

## Non-Functional Requirements

### Performance

- NFR1: Initial page load (SPA bundle) completa em < 3 segundos (mobile 4G)
- NFR2: User interactions (click, form submit) retornam feedback visual em < 100ms
- NFR3: API responses completam em < 500ms (P95)
- NFR4: Validação de conflito de horário retorna resultado em < 200ms
- NFR5: Admin dashboard carrega com < 1 segundo
- NFR6: SPA bundle gzipped ≤ 200KB para rápido carregamento

### Security

- NFR7: Toda comunicação é via HTTPS (encrypted in transit)
- NFR8: Autenticação via Google OAuth 2.0 (não requer gerenciamento de senha)
- NFR9: Sessão do usuário usa JWT tokens (stateless, secure)
- NFR10: Dados sensíveis (endereço do cliente) não são logados ou expostos em erro messages
- NFR11: Banco de dados usa encryption at rest para credenciais
- NFR12: CORS e CSRF protections implementados
- NFR13: Backend valida TODAS requisições (nunca confiar em frontend)
- NFR14: Rate limiting implementado (ex: máximo 100 requisições/minuto por IP)

### Reliability & Uptime

- NFR15: Sistema está disponível para uso ≥ 99% do tempo durante semana de teste
- NFR16: Downtime planejado é comunicado 24h antes (manutenção, deploy)
- NFR17: Backup automático do banco de dados 1x por dia
- NFR18: Backup é testado mensalmente (restore test)
- NFR19: Dados nunca são perdidos por falha de deploy ou crash do servidor

### Accessibility (Basic)

- NFR20: Todos inputs/buttons acessíveis via teclado (Tab navigation funciona)
- NFR21: Semantic HTML5 (usar <button>, <form>, <label> corretos)
- NFR22: Cores possuem contraste adequado (não roxo em preto)
- NFR23: Alt text em todas imagens relevantes
- NFR24: shadcn/ui components (já possuem acessibilidade built-in)
