---
stepsCompleted: [1, 2, 3, 4, 5, 6]
inputDocuments: []
date: 2026-03-10
author: Gazai
project: agenda-clean
---

# Product Brief: agenda-clean

<!-- Content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

**agenda-clean** é um sistema web dedicado para uma empresa de limpeza de sofá que digitaliza e organiza o processo de agendamento do zero. Hoje, o fluxo de marcação é manual e informal (WhatsApp/ligação), gerando falta de visibilidade para o prestador, sem histórico organizado para o cliente e risco constante de conflito de horários. O sistema resolve isso com autenticação via Google (zero fricção de cadastro), agendamento self-service pelo cliente com controle automático de disponibilidade, e um painel administrativo para gestão completa dos atendimentos por um único administrador.

---

## Core Vision

### Problem Statement

Empresas de limpeza de sofá operam agendamentos de forma manual e fragmentada — via mensagens, ligações ou planilhas — sem um sistema centralizado que dê visibilidade ao prestador ou conveniência ao cliente. Isso resulta em conflitos de horário, falta de histórico e experiência de agendamento ruim.

### Problem Impact

- **Para o cliente:** Processo lento, sem confirmação imediata, sem histórico de serviços realizados.
- **Para o negócio:** Risco de double-booking, sem visão consolidada da agenda, gestão manual e suscetível a erros.
- **Consequência:** Perda de profissionalismo percebido e potencial perda de clientes por má experiência.

### Why Existing Solutions Fall Short

Soluções genéricas de agendamento (Calendly, Google Agenda) não possuem: controle de status customizado por tipo de serviço, integração nativa com perfil do cliente, nem a simplicidade de login social sem cadastro manual — criando barreiras de adoção tanto para o prestador quanto para o cliente.

### Proposed Solution

Sistema web com autenticação exclusiva via Google OAuth 2.0, onde:
- **Clientes** fazem login com conta Google, têm perfil criado automaticamente no primeiro acesso, agendam serviços informando endereço, data, horário e observações, e visualizam seu histórico de agendamentos.
- **Administrador único** visualiza todos os agendamentos e gerencia seu ciclo de vida através dos status: `solicitado → confirmado → em_atendimento → concluído / cancelado`.
- O **sistema impede conflito de horário** automaticamente, desconsiderando agendamentos cancelados no cálculo de disponibilidade.

### Key Differentiators

- **Zero fricção de onboarding**: Login com Google elimina cadastro manual — o cliente já está dentro com 1 clique.
- **Controle de disponibilidade embutido**: Regra de negócio que bloqueia double-booking (exceto cancelados) é automática e transparente.
- **Ciclo de vida de atendimento completo**: Status customizados refletem a realidade operacional do negócio de limpeza.
- **Foco de nicho**: Sistema desenhado especificamente para o fluxo de uma empresa de limpeza de sofá — não um agendador genérico adaptado.

---

## Target Users

### Primary Users

#### Persona 1 — Cliente: "Ana, a usuária que agenda"
**Perfil:** Qualquer pessoa com conta Google que contrata limpeza de sofá. Perfil intencional amplo — pode ser dona de casa, profissional, inquilino ou proprietário, de qualquer faixa etária com acesso à internet.

**Contexto:** Chegou ao serviço por qualquer canal — indicação, busca no Google, redes sociais ou já é cliente recorrente. A decisão de agendar é **rápida e impulsiva** — ao sentir a necessidade, quer resolver na hora.

**Dores atuais:**
- Precisa entrar em contato manualmente (WhatsApp/ligação) e aguardar resposta para confirmar disponibilidade.
- Não tem histórico dos serviços contratados.
- Não sabe se o horário que quer está disponível sem perguntar.

**Fluxo de uso:**
1. Abre o sistema no celular ou desktop
2. Clica em "Entrar com Google" → autenticado via OAuth em 1 clique
3. Conta criada automaticamente no primeiro acesso
4. Acessa a área de agendamentos
5. Cria novo agendamento informando endereço, data e horário
6. Sistema valida disponibilidade em tempo real:
   - ✅ Disponível → agendamento criado com status `solicitado`
   - ❌ Indisponível → sistema informa e solicita escolha de outro horário
7. Visualiza histórico dos seus próprios agendamentos

**Capacidades:**
- Login com conta Google
- Agendar serviço de limpeza (endereço, data, horário, observações)
- Visualizar seus agendamentos e status

**Momento "aha!":** Agendamento criado imediatamente, sem precisar falar com ninguém, com confirmação de disponibilidade em tempo real.

---

#### Persona 2 — Admin: "O Gestor"
**Perfil:** Dono do negócio ou atendente designado — papel único no sistema, identificado por e-mail fixo na configuração.

**Contexto:** Acessa o sistema de onde estiver — layout responsivo para celular e desktop. Não depende de notificações push no MVP: consulta a agenda ativamente.

**Dores atuais:**
- Agenda descentralizada em conversas de WhatsApp e anotações manuais.
- Risco constante de conflito de horários.
- Sem visão consolidada do status de cada atendimento.

**Fluxo de uso:**
1. Login com conta Google (conta admin única pré-configurada)
2. Visualiza todos os agendamentos de todos os clientes
3. Atualiza status conforme evolução do atendimento: `solicitado → confirmado → em_atendimento → concluído / cancelado`
4. Agendamentos cancelados não bloqueam o slot — sistema recalcula disponibilidade automaticamente

**Capacidades:**
- Visualizar todos os agendamentos
- Alterar status de qualquer agendamento

**Momento "aha!":** Agenda centralizada, sem conflitos, gerenciável de qualquer dispositivo.

---

### Secondary Users

N/A — O MVP contempla apenas dois papéis: cliente e admin.

---

### User Journey

| Etapa | Cliente | Admin |
|---|---|---|
| **Descoberta** | Qualquer canal (Google, redes, indicação) | N/A — acesso direto |
| **Onboarding** | Login Google → conta criada automaticamente | Login Google → acesso admin imediato |
| **Uso principal** | Criar agendamento + visualizar histórico | Visualizar agenda + atualizar status |
| **Validação** | Sistema confirma disponibilidade em real-time | Sistema bloqueia double-booking automaticamente |
| **Momento de valor** | Agendamento criado sem fricção | Agenda centralizada e sem conflitos |
| **Recorrência** | Retorna quando precisa de novo serviço | Uso diário para gerenciar atendimentos |

---

## Success Metrics

O sistema agenda-clean será considerado bem-sucedido no MVP quando todos os critérios de aceite funcionais forem atendidos e os usuários completarem seus objetivos principais sem fricção.

### Critérios de Aceite do MVP (Definition of Done)

| # | Critério | Como Validar |
|---|---|---|
| 1 | Login com Google funciona end-to-end | Usuário clica em "Entrar com Google", autentica via OAuth e acessa o sistema |
| 2 | Conta criada automaticamente no primeiro login | Novo usuário Google → registro automático no banco sem ação manual |
| 3 | Usuário consegue criar um agendamento | Fluxo completo: endereço + data + horário + observações → agendamento salvo |
| 4 | Agendamento salvo corretamente no banco | Dados persistidos com todos os campos e status `solicitado` |
| 5 | Usuário visualiza seus próprios agendamentos | Lista exibe apenas agendamentos do usuário logado, com status atualizado |
| 6 | Administrador visualiza todos os agendamentos | Painel admin exibe agendamentos de todos os clientes |
| 7 | Administrador altera status de agendamento | Admin pode mover qualquer agendamento pelos status do ciclo de vida |
| 8 | Sistema impede dois agendamentos no mesmo dia e horário | Tentativa de agendar slot ocupado retorna erro de indisponibilidade |
| 9 | Agendamentos cancelados não bloqueiam o slot | Slot com agendamento cancelado fica disponível para novo agendamento |

---

### Business Objectives

- **Digitalização completa do agendamento:** Eliminar o fluxo manual via WhatsApp/ligação como canal primário de agendamento.
- **Zero conflitos de horário:** Nenhum double-booking possível via sistema — regra de negócio enforced automaticamente.
- **Autonomia do cliente:** Cliente agenda sem precisar interagir com o prestador, reduzindo carga operacional do admin.
- **Visibilidade operacional:** Admin tem visão centralizada e em tempo real de toda a agenda do negócio.

---

### Key Performance Indicators

| KPI | Indicador de Sucesso | Tipo |
|---|---|---|
| Taxa de conclusão do agendamento | ≥ 80% dos usuários que iniciam o fluxo concluem o agendamento | Qualidade UX |
| Zero double-bookings | 0 conflitos de horário registrados via sistema | Confiabilidade |
| Autenticação sem falhas | 100% dos logins Google completados com sucesso | Técnico |
| Adoção pelo admin | Admin utiliza o painel para todas as atualizações de status | Operacional |
| Disponibilidade do sistema | Sistema disponível para uso (responsivo e sem erros críticos) | Técnico |

---

## MVP Scope

### Core Features

**Autenticação**
- Login exclusivo via Google OAuth 2.0
- Criação automática de conta no primeiro acesso
- Identificação de papel: cliente ou admin (baseado em e-mail configurado)
- Proteção de rotas por papel (cliente não acessa painel admin e vice-versa)
- Após autenticação, usuário é redirecionado automaticamente para a área de agendamentos

**Cliente — Agendamento**
- Criar agendamento informando: endereço, data, horário e observações
- Validação de disponibilidade em tempo real (slot ocupado → erro + solicitação de novo horário)
- Agendamento criado com status inicial `solicitado`
- Visualizar lista dos próprios agendamentos com status atualizado
- Visualizar detalhes de um agendamento específico (endereço, data, horário, observações, status)

**Administrador — Gestão**
- Visualizar todos os agendamentos de todos os clientes
- Filtrar agendamentos por data
- Alterar status de qualquer agendamento: `solicitado → confirmado → em_atendimento → concluído / cancelado`

**Regras de Negócio**
- Dois agendamentos não podem ocupar o mesmo dia e horário simultaneamente
- Agendamentos com status `cancelado` liberam o slot para novo agendamento
- Apenas o admin pode alterar status; cliente não pode editar ou cancelar pelo sistema

**Stack Técnica MVP**
- Frontend: React + Vite + TailwindCSS + shadcn/ui (responsivo mobile-first)
- Backend: Node.js + Express + Prisma ORM
- Banco de dados: PostgreSQL
- Autenticação: Passport.js + Google OAuth 2.0 + JWT
- Deploy sugerido: Vercel (frontend) + Render (backend) + Supabase (PostgreSQL)

---

### Out of Scope para o MVP

- Notificações (e-mail, SMS, WhatsApp ou push)
- Cancelamento de agendamento pelo próprio cliente
- Edição de agendamento pelo cliente
- Múltiplos admins
- Pagamento online
- Seleção de tipo de serviço ou precificação
- Dashboard com gráficos e relatórios
- Sistema de avaliação / feedback
- Integração com calendários externos (Google Calendar, etc.)

---

### MVP Success Criteria

O MVP está pronto para produção quando todos os critérios de aceite forem validados end-to-end:

1. ✅ Login com Google funciona
2. ✅ Conta criada automaticamente no primeiro login
3. ✅ Cliente cria agendamento com sucesso
4. ✅ Agendamento salvo no banco com dados completos e status `solicitado`
5. ✅ Cliente visualiza apenas seus agendamentos e detalhes de cada um
6. ✅ Admin visualiza todos os agendamentos com filtro por data
7. ✅ Admin altera status de agendamento
8. ✅ Sistema impede dois agendamentos no mesmo slot
9. ✅ Agendamentos cancelados não bloqueiam o slot

---

### Future Vision

Pós-MVP a ser definido em momento oportuno pelo negócio.
