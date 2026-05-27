---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
inputDocuments:
  - "docs/product-brief-agenda-clean-2026-03-10 2.md"
  - "_bmad-output/planning-artifacts/prd.md"
date: 2026-04-22
project: agenda-clean
author: Emanoel
---

# UX Design Specification agenda-clean

**Author:** Emanoel  
**Date:** 2026-04-22

---

## Executive Summary

### Project Vision

**agenda-clean** transforma o agendamento de serviços de limpeza de sofá de um processo manual e fragmentado (WhatsApp, ligações, anotações) em um fluxo digital centralizado, sem conflitos e acessível em tempo real para cliente e prestador.

A inovação está em remover toda fricção: cliente agenda autonomamente com Google OAuth em 2 cliques (zero cadastro manual), enquanto o sistema garante automaticamente zero double-booking através de validação em tempo real. O administrador gerencia a agenda completa com status estruturado (solicitado → confirmado → em_atendimento → concluído/cancelado), refletindo o ciclo operacional real.

### Target Users

#### Cliente: "Ana, a usuária que agenda"

- **Quem:** Qualquer pessoa com conta Google que contrata limpeza de sofá (dona de casa, profissional, inquilino, proprietário, qualquer faixa etária)
- **Contexto:** Decisão rápida e impulsiva — ao sentir necessidade, quer resolver na hora, principalmente via celular
- **Dor Principal:** Processo manual (WhatsApp/ligação), sem confirmação imediata, sem histórico
- **Objetivo UX:** Agendar em menos de 1 minuto, com confirmação instantânea de disponibilidade, sem fricção de autenticação
- **Sucesso Percebido:** "Pronto, agendado! Não precisei falar com ninguém!"

#### Admin: "O Gestor"

- **Quem:** Dono do negócio ou atendente designado — papel único no sistema
- **Contexto:** Acessa do celular e desktop, consulta a agenda ativamente, gerencia de qualquer lugar
- **Dor Principal:** Agenda descentralizada (WhatsApp + anotações), risco de conflitos de horário, sem visão consolidada
- **Objetivo UX:** Gerenciar agenda completa, alterar status rapidamente, sem risco de double-booking
- **Sucesso Percebido:** "Tudo centralizado, sem WhatsApp, sem confusão"

### Key Design Challenges

1. **Zero Fricção de Autenticação:** Google OAuth deve funcionar perfeitamente em primeira tentativa — qualquer falha quebra a promessa de "2 cliques"
2. **Confiança em Disponibilidade:** Cliente precisa entender claramente se slot está disponível ou não — ambiguidade causa abandono
3. **Conflito de Horário Zero:** Sistema deve ser 100% confiável em bloquear double-booking, mesmo sob concorrência
4. **Mobile-First mas Desktop-Ready:** Cliente agenda principalmente mobile (impulsivamente), mas admin acessa desktop + mobile
5. **Status Transparente:** Cliente e admin precisam entender status atual do agendamento sem confusão

### Design Opportunities

1. **Feedback Instantâneo:** Validação em tempo real de disponibilidade cria confiança imediata ("pronto!") vs. "aguarde confirmação"
2. **Economia de Tempo Percebida:** Eliminar WhatsApp economiza tempo real — design pode reforçar essa economia
3. **Visibilidade de Agenda:** Painel centralizado com status colorido/visual cria sensação de controle total para o admin
4. **Histórico para Cliente:** Mesmo não sendo MVP, sinalizar futuramente "ver histórico" cria retention

---

## Core User Experience

### Defining Experience

O coração do agenda-clean é a **criação de agendamento com validação instantânea de disponibilidade**. Para o cliente, o fluxo reduz-se a: Google OAuth (1 clique) → preencher 4 campos (endereço, data, horário, observações) → clique "Agendar" → confirmação imediata "Pronto! Agendado!".

Para o admin, a experiência core é **visualizar toda agenda centralizada e gerenciar status em um único lugar**, eliminando completamente a necessidade de WhatsApp.

**O que torna effortless:**
- Login automático com Google (sem cadastro)
- Form simples com 4 campos apenas (obstáculos minimizados)
- Validação em tempo real (cliente sabe instantaneamente se pode agendar)
- Painel admin com visão 360° (nada fica escondido)
- Ciclo de status intuitivo (solicitado → confirmado → em_atendimento → concluído/cancelado)

### Platform Strategy

**Web SPA (Single Page Application)** desenvolvida em React + Vite, responsivo do mobile ao desktop.

**Mobile-First Approach:** Cliente agenda principalmente via celular (decisão impulsiva, qualquer lugar). Layout otimizado para touch, forms grandes e fáceis de preencher, botões generosos.

**Desktop Support:** Admin acessa principalmente desktop durante o trabalho, mas precisa de acessibilidade mobile para emergências. Painel agendável em ambas as plataformas.

**Sem Offline Mode:** MVP requer internet — não priorizar sincronização offline.

**Stack Alinhado:** React + Vite (frontend), Node.js + Express (backend), PostgreSQL (banco). shadcn/ui para componentes acessíveis e consistentes.

### Effortless Interactions

As interações que devem ser **totalmente naturais**, sem fricção:

1. **Google OAuth Login:** Um clique, já está dentro — zero campos adicionais
2. **Auto-Profile Creation:** Primeiro login cria perfil automaticamente (cliente não vê formulários adicionais)
3. **Form de Agendamento:** 4 campos claros, labels explícitos, validação em tempo real (não deixa submeter inválido)
4. **Feedback de Disponibilidade:** Cliente vê "✅ Disponível" ou "❌ Ocupado" em tempo real enquanto preenche
5. **Confirmação Visual:** Após criar agendamento, cliente vê card de confirmação com detalhes (endereço, data, horário, status)
6. **Admin Status Update:** Um clique para mudar status (sem confirmações extra, sem diálogos chatos)
7. **Visibilidade de Agenda:** Admin abre painel e vê TODOS agendamentos de uma vez (sem filtros obrigatórios, tudo visível)

### Critical Success Moments

Os momentos que definem se o produto funciona ou falha:

1. **Primeiro Agendamento do Cliente:** Cliente cria primeiro agendamento → vê confirmação instantânea → pensa "pronto, agendado!". Se aqui falhar (erro, confusão), abandona.

2. **Validação de Conflito:** Cliente tenta agendar slot ocupado → sistema bloqueia + oferece alternativa. Se aqui falhar (deixa double-booking), destrói confiança.

3. **Admin Vê Agenda Completa:** Gestor abre painel → visualiza todos agendamentos de forma clara. Se aqui falhar (agenda confusa, lenta, incompleta), volta ao WhatsApp.

4. **Admin Altera Status:** Gestor clica em agendamento → muda status → vê alteração refletida. Se aqui falhar (status não atualiza, confusão), não adota.

5. **Experiência com Google OAuth:** Usuário clica "Entrar com Google" → autentica sem erros. Se aqui falhar (erro de OAuth, lentidão), abortam agendamento.

### Experience Principles

Princípios que guiam todas as decisões de design:

1. **Velocity Over Perfection:** Cliente agenda rápido, sem pensar. Cada clique economizado conta.

2. **Clarity Over Features:** Agendamento simples, sem opções confusas. Admin vê 100% da agenda, sem buscar/filtrar para achar coisa.

3. **Instant Feedback:** Cliente valida disponibilidade enquanto preenche. Admin vê status updates ao vivo. Nada aguarda backend silenciosamente.

4. **Automatic Protection:** Sistema bloqueia double-booking, não deixa usuário errar. Segurança é automática, invisível para o user.

5. **Platform-Appropriate Design:** Mobile tem buttons grandes e flows curtos. Desktop aproveita real estate para mostrar mais informação de uma vez.

---

## Desired Emotional Response

### Primary Emotional Goals

**Para o Cliente (Ana):**
- **Emoção Primária:** "Resolvido!" — sensação de que o problema foi solucionado instantaneamente, sem fricção, sem espera
- **Micro-emoções:** Controle (sabia que estava disponível), Confiança (confirmação imediata), Alívio (não precisa interagir com ninguém)
- **Resultado esperado:** Ana sai da experiência se sentindo eficiente, empoderada, liberada de uma tarefa

**Para o Admin (Gestor):**
- **Emoção Primária:** "Organizado!" — sensação de que tudo está centralizado, sem caos, sem risco de erro
- **Micro-emoções:** Tranquilidade (zero chance de double-booking), Foco (sem distrações de WhatsApp), Profissionalismo (operação limpa e confiável)
- **Resultado esperado:** Gestor sai da experiência se sentindo no controle, preparado, profissional

### Emotional Journey Mapping

**Jornada do Cliente:**

1. **Descoberta ("Curiosidade"):** Cliente descobre o sistema → sente curiosidade de tentar
2. **Entry ("Segurança"):** Clica "Entrar com Google" → autentica rapidamente → sente segurança (não é uma armadilha)
3. **Core Action ("Agência"):** Preenche form + vê validação em tempo real → sente agência (controla o fluxo)
4. **Sucesso ("Alívio + Vitória"):** Clica agendar → vê confirmação → sente alívio profundo + pequena vitória ("pronto!")
5. **Saída ("Satisfação"):** Vê seu agendamento confirmado → sente satisfação, resolve sair

**Jornada do Admin:**

1. **Entry ("Preparação"):** Admin faz login → acessa painel → sente preparação para o dia
2. **Visão ("Controle"):** Vê agenda completa de uma vez → sente controle total, tranquilidade
3. **Ação ("Eficiência"):** Clica no agendamento, muda status → vê atualizar → sente eficiência
4. **Segurança ("Confiança"):** Sabe que sistema bloqueia conflitos → sente confiança na integridade
5. **Satisfação ("Profissionalismo"):** Termina dia sabendo que tudo foi gerenciado bem → sente profissionalismo

### Micro-Emotions

| Emoção | Quando? | Detalhe |
|---|---|---|
| **Confiança vs. Desconfiança** | Ao validar disponibilidade | Cliente precisa ACREDITAR que o "✅ Disponível" é real e não vai conflitar depois |
| **Alívio vs. Ansiedade** | Após confirmar agendamento | Cliente sente alívio se vê confirmação imediata; ansiedade se fica em "processando..." |
| **Controle vs. Impotência** | Ao gerenciar status (admin) | Gestor sente controle ao mudar status 1-clique; impotência se demora ou fica confuso |
| **Clareza vs. Confusão** | Status do agendamento | Cliente precisa entender status atual sem ambiguidade |
| **Eficiência vs. Frustração** | Ao tentar agendar slot ocupado | Recuperação elegante com alternativas evita frustração; bloqueio duro sem opção frustra |
| **Delight vs. Neutralidade** | Confirmação visual | Feedback visual alegre (verde, ícone check) cria pequeno delight; cinza/neutral é invisível |

### Design Implications

**Para criar "Resolvido" (Cliente):**
- ✅ Confirmação instantânea visível (não "processando...")
- ✅ Feedback de sucesso alegre (verde, ícone, congratulações leves)
- ✅ Mostrar detalhes do agendamento na confirmação (prova de que funcionou)
- ✅ Retirar opções confusas (não oferecer "adicionar mais", "editar agora", etc.)

**Para criar "Organizado" (Admin):**
- ✅ Agenda completa visível de uma vez (não precisa filtrar, procurar)
- ✅ Status com cores distintas (solicitado=amarelo, confirmado=azul, em_atendimento=roxo, concluído=verde)
- ✅ Transições de status instantâneas (um clique, vê mudança)
- ✅ Zero diálogos de confirmação ("tem certeza?") — confiança no sistema

**Para evitar Confusão:**
- ❌ Não usar múltiplas interfaces de agendamento (cliente confunde cliente vs. admin)
- ❌ Não deixar status ambíguo (exemplo: "em progresso" vs. "em atendimento")
- ❌ Não oferecer muitos filtros/opções na primeira visão

**Para evitar Ansiedade:**
- ❌ Não deixar em "processando..." sem feedback
- ❌ Não redirecionar para verificação de email/SMS
- ❌ Não deixar agendamento em estado limbo (deve estar sempre claro)

### Emotional Design Principles

1. **Validation Creates Confidence:** Feedback instantâneo (validação em tempo real, confirmação visual) cria confiança. Delays criam ansiedade.

2. **Clarity Reduces Anxiety:** Status crystal-clear, cores consistentes, linguagem simples reduzem ansiedade. Ambiguidade aumenta.

3. **Effortless = Empowering:** Quanto menos cliques/decisões, mais empoderado o usuário se sente ("eu consigo").

4. **Visual Delight Without Friction:** Pequenos prazeres visuais (confete leve, animação sutil, ícone animado) criam alegria SEM interromper o fluxo.

5. **Admin as Backbone:** Gestor se sente profissional quando a interface reflete sua autoridade e responsabilidade (sem subestimar com clicks extras).

---

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**Google Calendar / Calendly:**
- ✅ **Força:** Grid/calendar view oferece visão consolidada de tempo — exatamente o que o admin precisa
- ✅ **Força:** Cores distinct por status (booked/available/tentative) criam clareza instantânea
- ✅ **Força:** Hovering mostra detalhes sem poluir a view principal
- ⚠️ **Learning:** Calendly é muito focado em "disponibilidade da outra pessoa" — nosso caso é inverso (agenda é interna)

**Uber / WhatsApp:**
- ✅ **Força:** Status atualiza em tempo real (cliente vê motorista chegando) — confiança pura
- ✅ **Força:** Confirmações visuais alegres e rápidas (check mark, fundo verde) criam delight
- ✅ **Força:** "Pronto!" em lugar de "Processando..." — feedback instantâneo não deixa em dúvida
- ⚠️ **Learning:** Uber tem muita complexidade geolocalização — nosso caso é mais simples, vantagem nossa

**Google / Spotify OAuth:**
- ✅ **Força:** Um clique, já logado — zero cadastro manual
- ✅ **Força:** Auto-profile creation (não pede nome, email novamente)
- ✅ **Força:** ConfiançaBranding — "Entrar com [Google]" é reassuring
- ⚠️ **Learning:** Ambos oferem fallback (email manual) — decidimos não oferecer no MVP (força simplicity)

**Mercado Livre / Shopify:**
- ✅ **Força:** Histórico/recibos claros — usuário confia porque pode verificar o que foi feito
- ✅ **Força:** Status rastreável e transparente em cada passo
- ✅ **Força:** Detalhes contextuais (quem, quê, quando, onde) — nada fica escondido
- ⚠️ **Learning:** Ambos oferecem muitas opções de filtro — vamos simplificar pro MVP

### Transferable UX Patterns

| Padrão | Origem | Por Que Adoptar | Aplicação no agenda-clean |
|---|---|---|---|
| **Color-Coded Status** | Google Calendar, Mercado Livre | Clareza instantânea sem ler | Solicitado=🟡 Amarelo, Confirmado=🔵 Azul, Em Atendimento=🟣 Roxo, Concluído=🟢 Verde, Cancelado=⚪ Cinza |
| **Instant Confirmation** | Uber, WhatsApp | Confiança imediata, sem waiting | Cliente vê "✅ Agendado com sucesso!" com detalhes do agendamento em card visual |
| **Hovering Detail Reveal** | Google Calendar | Visão limpa + info on-demand | Admin passa mouse em agendamento, vê endereço + observações em popup/tooltip |
| **Real-Time Status Update** | Uber, WhatsApp | Feeling of control | Admin muda status, cliente vê atualização (futuro: WebSocket; MVP: reload) |
| **One-Click OAuth** | Google, Spotify | Zero friction onboarding | "Entrar com Google" é o único botão na home — nada mais |
| **Auto-Profile Creation** | Google, Spotify | Skip redundant forms | Primeiro login Google → cria perfil com nome+email do Google → pronto |
| **Prominent Call-to-Action** | Uber, Mercado Livre | Guide user to core action | Botão "Agendar Novo" (ou similar) é grande, colorido, acima da fold |
| **Timeline/Step Indicator** | Mercado Livre, Shopify | Psychological comfort in process | (Futuro) Mostrar status agendamento evoluindo (solicitado → confirmado → etc) |

### Anti-Patterns to Avoid

| Anti-Padrão | Por Quê Evitar | Cenário a Evitar |
|---|---|---|
| **Multiple Login Options** | Confunde usuário | ❌ "Entrar com Google" + "Entrar com Email" + "Entrar com Facebook" — escolha paralisa |
| **Delayed Feedback** | Cria ansiedade | ❌ Cliente clica "Agendar" e fica "Processando..." por 5 segundos |
| **Ambiguous Status** | Gera dúvida | ❌ Status diz "Em Progresso" — cliente pensa "ainda não confirmou?" |
| **Heavy Filtering/Search** | Força usuário a navegar | ❌ Admin precisa abrir 5 menus para achar um agendamento |
| **Redundant Forms** | Critica desnecessária | ❌ "Entrou com Google, mas agora pede email novamente" |
| **Excessive Confirmations** | Quebra o flow | ❌ "Tem certeza?", "Confirma mesmo?", "Última chance!" — annoying |
| **Color Overload** | Confusão visual | ❌ Mais de 5 cores diferentes na interface = caos cromático |
| **Buried Information** | Força busca | ❌ Endereço do agendamento está em um submenu — cliente tem que clicar 3x |

### Design Inspiration Strategy

**O Que Adoptar Diretamente:**

1. **One-Click OAuth with Google** — exatamente como Google/Spotify fazem
2. **Color-Coded Status** — 4-5 cores claras, consistentes em toda interface
3. **Instant Confirmation Visual** — card verde com checkmark, detalhes do agendamento
4. **Auto-Profile Creation** — não refazer cadastro após OAuth
5. **Prominent CTA** — botão "Agendar Novo" grande + acima da fold

**O Que Adaptar para Nosso Caso:**

1. **Calendar View** — Google Calendar é semanal/mensal com muitos detalhes. Nosso: simplificar para lista com filtro por data (MVP)
2. **Status Timeline** — Mercado Livre mostra timeline visual. Nosso: status simples sem timeline (V1), Add timeline em V2
3. **Real-Time Updates** — Uber tem geolocalização live. Nosso: cliente recarrega pra ver atualização (MVP), WebSocket futuro

**O Que NÃO Fazer:**

1. ❌ Múltiplas opções de login (confunde)
2. ❌ Esperar mais de 2 segundos sem feedback (cria ansiedade)
3. ❌ Status ambíguo ou vago
4. ❌ Forçar admin a filtrar/buscar (tudo deve caber na view)
5. ❌ Pedir dados novamente após OAuth (redundância mata confiança)
6. ❌ Confirmações em cascata ("tem certeza?", "confirma mesmo?")

---

## Design System Foundation

### Design System Choice

**TailwindCSS + shadcn/ui** como fundação para o design do agenda-clean.

**Por quê:**

1. **MVP Velocity:** Componentes prontos (botões, forms, cards, modais) aceleram desenvolvimento em semanas, não meses
2. **React-Native:** shadcn/ui usa Radix UI (acessibilidade de primeira classe), perfeito para React
3. **Customização Marca:** TailwindCSS permite customizar cores, tipografia, spacing facilmente — criando identidade visual própria sem parecer genérico
4. **Comunidade & Docs:** Stack mais popular em startups modernas — abundância de exemplos, soluções prontas
5. **Bundle Size:** Leve (importante para mobile), principalmente com Vite
6. **Escalabilidade:** Começa rápido no MVP, expande facilmente para V2+ sem reescrever tudo

### Rationale for Selection

**Fatores do projeto:**

| Fator | Peso | Decisão |
|---|---|---|
| **Timeline (4-6 semanas MVP)** | Alto | ✅ TailwindCSS+shadcn = rápido |
| **Team Size (1-2 devs)** | Alto | ✅ Sem overhead de setup custom |
| **Stack definido (React+Vite)** | Alto | ✅ shadcn é feito pra React |
| **Brand Customização** | Médio | ✅ TailwindCSS é super customizável |
| **Mobile-First** | Médio | ✅ Ambos são mobile-friendly |
| **Acessibilidade** | Alto | ✅ radix-ui (base de shadcn) = WCAG built-in |

**Alternativa considerada: Chakra UI**
- Também excelente, mas um pouco mais pesado
- Menos controle fino de customização
- Rejeitada em favor de TailwindCSS (mais leve + mais controle)

**Alternativa considerada: Material Design**
- Muito genérico, pareceria com centenas de apps
- Menos flexibilidade visual
- Rejeitada em favor de customização + identidade única

### Implementation Approach

**Estrutura de Design System:**

```
📦 Design System (TailwindCSS + shadcn)
├─ 🎨 Theme Colors
│  ├─ Status: Verde (concluído), Azul (confirmado), Amarelo (solicitado), 
│  │           Roxo (em_atendimento), Cinza (cancelado)
│  ├─ Primary: Cor de marca para CTAs
│  ├─ Neutral: Grays para backgrounds, borders
│  └─ Semantic: Success, warning, error colors
│
├─ 📝 Typography
│  ├─ Body: Roboto/Inter (sans-serif, readability)
│  ├─ Heading: Roboto Bold (hierarchy clara)
│  └─ Size scale: xs, sm, base, lg, xl (consistent scaling)
│
├─ 📏 Spacing
│  ├─ Scale: 4px, 8px, 12px, 16px, 24px, 32px (TailwindCSS default)
│  ├─ Gaps: Entre elementos coerentes
│  └─ Padding: Forms, cards, containers
│
└─ 🧩 Components (shadcn/ui)
   ├─ Form Elements: Button, Input, Select, Textarea, Checkbox, Radio
   ├─ Data Display: Card, Table, Badge, Avatar
   ├─ Feedback: Alert, Toast, Dialog, Skeleton
   ├─ Navigation: Tabs, Breadcrumb
   └─ Layouts: Sidebar, Sheet (mobile menu)
```

**Componentes Custom (agenda-clean específico):**

```
📦 Custom Components
├─ BookingForm (form cliente para criar agendamento)
├─ AdminDashboard (visão completa de agenda)
├─ StatusBadge (badge com status colorido)
├─ AvailabilityIndicator (✅ Disponível / ❌ Ocupado indicador)
├─ BookingCard (card individual de agendamento)
└─ TimeSlotPicker (seletor de data/horário com validação)
```

### Customization Strategy

**Theme Configuration (TailwindCSS):**

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'status-requested': '#FCD34D',    // Solicitado - Amarelo
        'status-confirmed': '#3B82F6',    // Confirmado - Azul
        'status-in-service': '#8B5CF6',   // Em Atendimento - Roxo
        'status-completed': '#10B981',    // Concluído - Verde
        'status-cancelled': '#D1D5DB',    // Cancelado - Cinza
      },
    },
  },
};
```

**Componentes shadcn/ui instalados:**

```bash
# Essentials para MVP
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add card
npx shadcn-ui@latest add form
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add select
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add alert
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add table
```

**Design Tokens (CSS Variables):**

- **Colors:** Status colors, primary, neutral, semantic
- **Typography:** Font families, sizes, weights, line-heights
- **Spacing:** Margem, padding, gaps (múltiplos de 4px)
- **Shadows:** Sutil (não pesado), para elevação de cards
- **Border Radius:** Consistent (4px for small, 8px for medium)
- **Transitions:** Smooth (150-200ms) sem overhead

---

## Core User Experience

### Defining Experience

O agenda-clean possui **duas experiências definidoras**, uma para cada persona:

**1. Cliente — "Agendar em menos de 1 minuto com confirmação instantânea"**

Ana é a definição de sucesso quando: preenche 4 campos (endereço, data, horário, observações) → valida disponibilidade em tempo real → clica "Agendar" → vê confirmação visual allegre em menos de 5 segundos totais. Sem esperar email, sem "aguarde resposta", sem ambiguidade. **Pronto!**

**2. Admin — "Visualizar agenda completa + gerenciar status em 1 página"**

Gestor é bem-sucedido quando: abre dashboard → vê todos os agendamentos de uma vez (sem filtro forçado) → identifica status por cores → clica 1 vez para mudar status → vê atualização instantânea. Sem WhatsApp, sem duplicação, sem risco de conflito. **Tudo centralizado!**

### User Mental Model

**Cliente (Ana):**
- Expectativa: "Quando clico agendar, já dá resposta. Como Uber chama carro."
- Prédio mental: Form simples → resposta imediata → agendado
- O.que não espera: Esperar email, fazer cadastro extra, preencher muitos campos

**Admin (Gestor):**
- Expectativa: "Abro app, vejo agenda toda, mudo o que precisar em 1 clique."
- Prédio mental: Dashboard com todos agendamentos → mudança de status → pronto
- O que não espera: Buscar agendamento, confirmações em cascata, status ambíguo

### Success Criteria

**Para Cliente:**
- ✅ Form de agendamento completado em < 2 minutos
- ✅ Validação disponibilidade < 500ms (feedback instantâneo)
- ✅ Confirmação visual clara (card verde com checkmark)
- ✅ Agendamento aparece na lista do cliente imediatamente
- ✅ Cliente nunca vê erro genérico (sempre oferecida alternativa)

**Para Admin:**
- ✅ Todos agendamentos visíveis SEM filtro obrigatório
- ✅ Status atualiza < 100ms após clicar
- ✅ Cores status são distintas e intuitivas
- ✅ Zero diálogos "tem certeza?" (confiança no sistema)
- ✅ Admin consegue gerenciar 100% da agenda sem WhatsApp

### Novel UX Patterns

**O agenda-clean utiliza padrões estabelecidos (não inventa roda):**

- ✅ **Google OAuth:** Padrão conhecido, não é novel
- ✅ **Color-coded status:** Google Calendar, Shopify — estabelecido
- ✅ **Real-time validation:** Estabelecido (Gmail, Slack)
- ✅ **One-click actions:** Uber, WhatsApp — estabelecido

**Inovação está na COMBINAÇÃO:**

- **Combinação única:** Zero cadastro (OAuth) + validação instantânea + confirmação visual alegre + ciclo de status estruturado = novo para agendamento de limpeza
- **Não estamos inventando:** Estamos combinando padrões conhecidos de forma elegante para resolver problema específico

### Experience Mechanics

#### Para Cliente — Criar Agendamento

**1. Initiation (Onde começa?)**
- Cliente está na home depois de logar
- Vê botão grande "Agendar Novo Serviço" (CTA prominente, cores primárias)
- Momento: Quando cliente decide que quer agendar

**2. Interaction (O que acontece?)**

*Opção A (Recomendada — Inline/Expanding):*
- Clica "Agendar Novo Serviço"
- Form expande na página (ou modal pequeno)
- 4 campos: Endereço (text), Data (date picker), Horário (time picker), Observações (textarea)
- Cada campo tem label claro + placeholder

*Validação em tempo real (conforme preenche):*
- Data: "Apenas datas futuras" (campo não deixa selecionar passado)
- Horário: Após preencher data+horário, sistema consulta backend
  - Se disponível: "✅ Disponível às [horário]" (verde)
  - Se ocupado: "❌ Este horário está ocupado" (vermelho) + oferece "Disponível às 15h?" com 1-click alternative

**3. Feedback (Como sabe que está funcionando?)**
- Indicadores visuais em tempo real:
  - ✅ Verde com ícone check = disponível
  - ❌ Vermelho com ícone X = ocupado
  - ⏳ Loads spinner enquanto valida (< 500ms, não deve aparecer geralmente)
- Botão "Agendar" só vira enabled quando todos campos preenchidos + validação passa
- Sem mensagens de erro abusivas (sempre construtivas + solução)

**4. Completion (Como sabe que terminou?)**
- Card aparece com fundo verde: "✅ Agendado com sucesso!"
- Exibe detalhes: "Seu agendamento para [DATA] às [HORÁRIO] em [ENDEREÇO] foi criado. Status: Solicitado."
- Card desaparece em 5 segundos, OR cliente clica "OK"
- Form retorna ao estado initial (limpo)
- Agendamento aparece na lista abaixo com status amarelo "Solicitado"

#### Para Admin — Gerenciar Agenda

**1. Initiation (Onde começa?)**
- Admin faz login → é redirecionado para /admin/dashboard
- Dashboard abre com título "Agenda de Atendimentos"
- Vê lista/grid de TODOS agendamentos por padrão

**2. Interaction (O que acontece?)**

*Visualização (Option A — Tabela; Option B — Cards):*

**Option A — Tabela (Recomendada para desktop, expandível para mobile):**
```
| Cliente | Data | Horário | Endereço | Observ. | Status | Ação |
|---------|------|---------|----------|---------|--------|------|
| Ana     | 25/4 | 14:00   | Rua X... | Sofá... | 🟡... | [v] |
| João    | 25/4 | 15:00   | Rua Y... | ...     | 🔵... | [v] |
```

- Header com colunas: Cliente, Data, Horário, Endereço (truncado), Status (cor), Ação
- Ordenada por data ASC (próximas datas primeiro)
- Filtro optional por data (simples date picker, NÃO obrigatório)
- 10+ agendamentos na view de uma vez (scrollável)

**Option B — Cards (Mobile-friendly):**
- Cada agendamento é um card
- Card colorido por status (fundo com cor status)
- Info: Cliente | Data Horário | Endereço | Status
- Bottom: Botões de ação (Confirmar, Iniciar, Concluir, Cancelar)

*Interação ao clicar:*
- Clica em agendamento (qualquer parte do row/card)
- Detalhes expandem (inline) ou modal abre com:
  - Cliente: nome, telefone (futura)
  - Agendamento: data, horário, endereço
  - Observações (full text)
  - Botões de ação: Confirmar | Iniciar Atendimento | Concluir | Cancelar

**3. Feedback (Como sabe que está funcionando?)**
- Ao clicar ação:
  - Botão fica loading por < 500ms
  - Status do card muda cor instantaneamente (🟡 → 🔵 → 🟣 → 🟢)
  - Toast aparece: "Status atualizado para Confirmado"
  - Sem diálogo "tem certeza?" (confiança absoluta no sistema)

**4. Completion (Como sabe que terminou?)**
- Agenda permanece visível, sempre atualizada
- Admin pode continuar alterando status de outros agendamentos
- Não há "fim" — é gerenciamento contínuo

---

## Visual Design Foundation

### Color System

**Estratégia:** Paleta moderna, confiável e acessível com foco em clareza de status.

**Cor Primária (Marca):** Azul confiável (`#3B82F6` ou similar)
- Usado em CTAs principais ("Agendar Novo", "Confirmar", etc.)
- Headers, destaques, elementos de poder

**Cor Secundária:** Verde sucesso (`#10B981` ou similar)
- Confirmações positivas, status completo
- Feedback de sucesso

**Status Colors (Semantic):**

| Status | Cor | Hex | Uso |
|---|---|---|---|
| **Solicitado** | Amarelo | `#FCD34D` | 🟡 Agendamento novo, pendente de confirmação |
| **Confirmado** | Azul | `#3B82F6` | 🔵 Admin confirmou, agendado para ir |
| **Em Atendimento** | Roxo/Indigo | `#8B5CF6` | 🟣 Serviço está acontecendo agora |
| **Concluído** | Verde | `#10B981` | 🟢 Serviço finalizado com sucesso |
| **Cancelado** | Cinza | `#D1D5DB` | ⚪ Agendamento cancelado, slot liberado |

**Cores Neutras (Backgrounds & Text):**

- **Background primário:** Branco puro (`#FFFFFF`)
- **Background secundário:** Cinza muito leve (`#F9FAFB`)
- **Text primário:** Cinza escuro (`#111827`)
- **Text secundário:** Cinza médio (`#6B7280`)
- **Borders:** Cinza leve (`#E5E7EB`)

**Cores Semânticas (Feedback):**

- **Sucesso:** Verde `#10B981` (agendamento criado)
- **Aviso:** Amarelo `#F59E0B` (atenção, validação)
- **Erro:** Vermelho `#EF4444` (problema, slot ocupado)
- **Info:** Azul `#3B82F6` (informação, notificação)

**Acessibilidade:**

- ✅ Todos os pares text+background têm contraste ≥ 4.5:1 (WCAG AA)
- ✅ Usado color + symbols para status (não somente cor) — e.g., "✅ Verde Concluído" (não apenas verde)
- ✅ Links sublinhados ou com ícone + cor

### Typography System

**Estratégia:** Sans-serif moderno, hierarquia clara, otimizado para legibilidade mobile.

**Font Stack:**

```css
/* Primary: System Font (moderno, leve, rápido) */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
  sans-serif;
```

Fallback: Inter (do Google Fonts) se preferir explícito.

**Type Scale:**

| Nível | Tamanho | Peso | Uso |
|---|---|---|---|
| **H1** | 32px | Bold (700) | Títulos de página (Admin Dashboard) |
| **H2** | 24px | Bold (700) | Seções principais |
| **H3** | 20px | Semibold (600) | Subtítulos, card headers |
| **Body** | 16px | Regular (400) | Texto principal |
| **Body Small** | 14px | Regular (400) | Texto secundário, labels |
| **Caption** | 12px | Regular (400) | Datas, horários, informações pequenas |
| **Button** | 16px | Semibold (600) | Botões e CTAs |

**Line Height & Letter Spacing:**

- **Headings:** line-height 1.2 (compacto, impactante)
- **Body:** line-height 1.5 (confortável para leitura)
- **Form labels:** line-height 1.4
- **Letter spacing:** Normal (não adicionar espaço extra)

**Font Pairing:**

- Usar **UMA única fonte** (sans-serif system font) em toda interface
- Variação vem de size, weight, color — não múltiplas fonts
- Mantém simplicidade, carrega mais rápido, menos decisões

### Spacing & Layout Foundation

**Sistema de Spacing (Múltiplos de 4px):**

```
Base Unit: 4px

Spacing Scale:
xs: 4px (entre elementos muuuito próximos)
sm: 8px (entre form fields, small gaps)
md: 12px (padrão entre componentes)
lg: 16px (seções, cards, espaçamento regular)
xl: 24px (seções maiores, espaçamento aéreo)
xxl: 32px (entre grandes seções)
```

**Aplicação Prática:**

| Elemento | Spacing |
|---|---|
| **Padding em buttons** | 8px horizontal, 4px vertical (sm + xs) |
| **Padding em cards** | 16px (lg) |
| **Margin entre campos form** | 12px (md) |
| **Margin entre seções** | 24px (xl) |
| **Gap entre grid items** | 16px (lg) |

**Grid & Layout:**

- **Desktop:** 12-column grid (mais espaço)
- **Tablet:** 8-column grid (intermediário)
- **Mobile:** 4-column grid (simplificado) ou single-column layout
- **Max-width:** 1200px (não deixa interface muito larga)

**Densidades de Informação:**

- **Cliente Home:** Aéreo (muito espaço branco, respira)
  - 1-2 grandes botões
  - Muita respiração entre seções
  
- **Admin Dashboard:** Mais compacto (velocidade + contexto)
  - Tabela com 10+ linhas visíveis
  - Mas ainda com nice padding (não apertado)

### Accessibility Considerations

**Color Contrast (WCAG Level AA - Mínimo 4.5:1):**

- ✅ Todos os pares text+background testados
- ✅ Status colors + letras: "✅ Verde" não só cor verde
- ✅ Links sublinhados + diferentes cor (não somente cor)

**Typography Legibilidade:**

- ✅ Tamanho mínimo: 14px (caption) — OK, não muito pequeno
- ✅ Line-height 1.5 em body (confortável, não aperto)
- ✅ Body text: 16px primário (mobile-friendly)

**Responsividade:**

- ✅ Buttons 44px+ (recomendação mobile touch)
- ✅ Inputs com height 40px+ (fácil tocar com dedo)
- ✅ Links com padding ao redor (hit target maior)

**Motion & Animation:**

- ✅ Transições suave (150-200ms) mas não muito slow
- ✅ Preferir opacity fade do que slide (acessível para motion-sensitive)
- ✅ Sem animações que disparam automaticamente (cumpre motion preferences)

**Dark Mode (Futuro):**

- Sistema de cores preparado para dark mode em V2+
- Tokens de cor semânticos (não hard-coded hex values)

---

## Design Direction Decision

### Design Directions Explored

Foram exploradas 4 abordagens visuais distintas:

1. **✨ Minimalista Moderno:** Espaço branco abundante, interface aérea, foco total no CTA principal
2. **⚡ Eficiente Compacto:** Mais informação visível de uma vez, densidade otimizada, bom para admin
3. **📱 Card-Based Mobile:** Totalmente baseado em cards, móvel-first, elemento independente e tátil
4. **🏢 Dashboard Empresarial:** Table-based com máxima densidade, professional, orientado para dados

### Chosen Direction

**Minimalista Moderno** — Design aéreo, espaçoso, orientado ao cliente

**Por quê:**

1. **Alinha com core experience:** Cliente agenda em < 1 minuto, sem distrações. Espaço branco reforça simplicidade.
2. **Mobile-first excellence:** Botões grandes, campos claros, sem clutter — perfeito para decisão impulsiva
3. **Emotional goal "Resolvido!":** Interface aérea cria sensação de controle e clareza, não ansiedade
4. **Velocity:** Cliente não precisa entender contexto complexo — só agendar. Interface reflete isso.
5. **Diferenciação:** Agradadores compactos parecem "pesados"; minimalista é "clean" e "profissional"

**Admin:** Para o admin, adaptamos a direção 1 com card-based compacto (mistura com elementos de direção 3) para eficiência mantendo minimalismo.

### Design Rationale

**Para Cliente:**

- ✅ Página home com bem-vindo + botão "Agendar Novo" grande (espaço respirável)
- ✅ Form de agendamento com 4 campos, labels claros, muita respiração entre elementos
- ✅ Confirmação visual alegre (card verde com checkmark, detalhes)
- ✅ Lista de agendamentos apenas se houver (cliente novo vê empty state positivo, não lista vazia)

**Para Admin:**

- ✅ Dashboard compacto (mais informação, mas ainda aéreo)
- ✅ Cards em grid 2-4 colunas (responsive)
- ✅ Cada card mostra: hora, cliente, endereço sumário, status colorido, botões de ação
- ✅ Filtro por data simples (optional, não obrigatório)
- ✅ Sem tabela → cards são mais táteis e mobile-friendly

### Implementation Approach

**Componentes Principais (Cliente):**

```
📱 Cliente Home
├─ Welcome Section (vazio e espaçoso)
│  ├─ Heading: "Bem-vindo, [Nome]!"
│  ├─ Subheading: "Pronto para agendar?"
│  └─ CTA Button: "+ Agendar Novo Serviço" (grande, azul, destacado)
│
├─ Agendamentos do Cliente (se houver)
│  └─ Cards stacked (1 coluna mobile, 1-2 desktop)
│     ├─ Cards com status colorido (left border)
│     ├─ Info: data, horário, endereço, status
│     └─ Sem botões de ação (read-only MVP)
│
└─ Form de Agendamento (modal/inline expandível)
   ├─ 4 campos grandes
   ├─ Labels + placeholders claros
   ├─ Validação em tempo real
   └─ Confirmação green card após submit
```

**Componentes Principais (Admin):**

```
📊 Admin Dashboard
├─ Header: "Agenda de Atendimentos"
├─ Filtro simples: Data picker (opcional)
│
└─ Agendamentos Cards Grid
   ├─ Responsive: 2-4 colunas dependendo de screen
   ├─ Cada card:
   │  ├─ Status color (left border)
   │  ├─ Hora destacada
   │  ├─ Cliente nome
   │  ├─ Endereço + observações sumário
   │  └─ Botões de ação (Confirmar, Iniciar, Concluir, Cancelar)
   │
   └─ Todos agendamentos visíveis sem scroll forçado (até 8-10 cards)
```

**Visual Consistency:**

- **Spacing:** 24px entre seções grandes (cliente), 16px entre cards (admin)
- **Typography:** Uma font, sizes: H2=24px, Body=16px, Small=14px
- **Colors:** Paleta status (amarelo/azul/roxo/verde/cinza) consistente
- **Interactions:** Botões com hover states, cards com subtle shadow on hover

---

## User Journey Flows

### Cliente — Primeiro Agendamento (Happy Path)

**Descrição:** Ana descobre o app, faz login com Google, e cria seu primeiro agendamento em menos de 1 minuto.

```
       START
         ↓
    Ana Vê Home
    (Bem-vindo + CTA)
         ↓
  Clica "Agendar Novo"
         ↓
  Form Abre com 4 Campos
  • Endereço (text input)
  • Data (date picker)
  • Horário (time picker)
  • Observações (textarea)
         ↓
  Ana Preenche CADA CAMPO
         ├─ Sistema Valida em Tempo Real
         │  ├─ Invalid → Feedback Vermelho + Tooltip
         │  └─ Valid → Feedback Verde ✓
         ↓
  Todos 4 Campos Preenchidos + Válidos
         ↓
  Clica "Agendar"
         ↓
  Backend Valida (2ª Camada)
  • Verifica conflito
  • Confirma disponibilidade
         ├─ ❌ Conflict → Card Erro (oferece alternativa)
         └─ ✅ Ok → Sucesso
         ↓
  🟢 Card Verde "✅ Agendado com Sucesso!"
  • Mostra: Data, Horário, Endereço
  • Status: 🟡 Solicitado
  • Desaparece em 5s ou clique "OK"
         ↓
  Form Limpa (reset)
         ↓
  Agendamento Aparece na Lista
  (Cliente vê seu agendamento com status)
         ↓
       END (Sucesso!)
```

**Key Moments:**
- ✅ Feedback validação em tempo real (< 500ms)
- ✅ Confirmação alegre e clara
- ✅ Sem esperar email/SMS
- ✅ Total < 2 minutos

---

### Cliente — Slot Ocupado (Error Recovery)

**Descrição:** Ana tenta agendar em um horário já reservado. Sistema oferece alternativas elegantemente.

```
       START (Slot Ocupado)
         ↓
  Ana Preenche: 25/4, 14:00
         ↓
  Sistema Valida em Tempo Real
         ↓
  ❌ "Este horário está ocupado"
  • Feedback Vermelho com Ícone X
  • Sem bloqueio do form
         ↓
  Sistema Oferece Alternativas
  ├─ "✨ Sugestão: Disponível às 15h?"
  │  └─ Clique para aplicar (1-click)
  │
  └─ Ou: Digita outro horário
         ↓
  Ana Escolhe Alternativa
  (Clica "15h" ou digita novo)
         ↓
  Horário Atualizado para 15h
         ↓
  Sistema Revalida
         ↓
  ✅ "Disponível às 15h!"
  (Feedback Verde)
         ↓
  Ana Clica "Agendar"
         ↓
  Agendamento Criado com 15h
         ↓
  🟢 Confirmação "✅ Agendado para 15h!"
         ↓
       END (Problema Resolvido)
```

**Key Moments:**
- ✅ Recusa elegante (não bloqueio duro)
- ✅ Alternativa oferecida (não deixa "orfão")
- ✅ 1-clique para aceitar sugestão
- ✅ Recuperação natural e resolutiva

---

### Admin — Gerenciar Agenda (Daily Loop)

**Descrição:** Gestor acessa dashboard pela manhã, confirma agenda, monitora atendimentos, e atualiza status ao longo do dia.

```
       MORNING: Setup
         ↓
  Admin Acessa Dashboard
         ↓
  Dashboard Abre com Cards Grid
  • Todos agendamentos do dia visíveis
  • Status coloridos: 🟡 🔵 🟣 🟢 ⚪
         ↓
  Admin Identifica Próximos 3-4
  Agendamentos Pendentes (🟡 Solicitado)
         ↓
  LOOP (Para cada agendamento):
  ┌─────────────────────────────────┐
  │ 1. Clica em Card Solicitado     │
  │ 2. Card Expande / Modal Abre    │
  │    • Cliente: Nome              │
  │    • Agendamento: Data/Hora     │
  │    • Local: Endereço            │
  │    • Obs: Detalhes do serviço   │
  │ 3. Clica "✓ Confirmar"          │
  │ 4. Status Muda: 🟡 → 🔵         │
  │ 5. Toast: "Confirmado!"         │
  │ 6. Card Volta à Grid Atualizado │
  └─────────────────────────────────┘
         ↓
  Morning Complete: Agenda Confirmada
         ↓
       DURING DAY: Monitoring
         ↓
  Cliente Chega para Atendimento #1
         ↓
  Admin Clica "▶ Iniciar Atendimento"
         ↓
  Status Muda: 🔵 → 🟣 Em Atendimento
  (Toast: "Atendimento iniciado")
         ↓
  Admin Monitora Progresso
         ↓
  Serviço Termina
         ↓
  Admin Clica "✔ Concluir"
         ↓
  Status Muda: 🟣 → 🟢 Concluído
  (Toast: "Atendimento concluído")
  • Slot Liberado se Necessário
         ↓
  LOOP Continua para Próximos
  ├─ Próximo cliente chega → Repete
  └─ Se Cliente Cancelar:
     • Admin Clica "✖ Cancelar"
     • Status: [Any] → ⚪ Cancelado
     • Slot Fica Disponível Novamente
         ↓
       END OF DAY
         ↓
  Agenda Completamente Gerenciada
  Tudo em Um Lugar (Sem WhatsApp!)
         ↓
       END (Profissionalismo!)
```

**Key Moments:**
- ✅ Visão completa da agenda (sem buscar)
- ✅ 1-click por ação (sem confirmações extras)
- ✅ Status visual instantâneo (cor muda)
- ✅ Toast feedback suave
- ✅ Zero WhatsApp necessário
- ✅ Controle total, sem distrações

---

## Journey Patterns & Optimization

### Common Patterns Across Journeys

| Padrão | Aplicação | Benefício |
|---|---|---|
| **Real-Time Validation** | Cliente filling form | Feedback instantâneo, confiança |
| **1-Click Alternative** | Cliente slot ocupado | Solução rápida, não abandono |
| **Visual Status Change** | Admin toda ação | Feedback visual claro, satisfação |
| **No Confirmation Dialogs** | Admin + Cliente | Confiança no sistema, velocidade |
| **Progressive Disclosure** | Admin modal | Info completa quando necessária |
| **Toast Feedback** | Admin ação | Confirmação suave, não invasiva |
| **Color-Coded Status** | Ambos | Entendimento instantâneo |

### Flow Optimization Principles

1. **Minimize Steps to Value**
   - Cliente: < 2 minutos agendamento completo
   - Admin: 1 clique = 1 ação (sem cascatas)

2. **Reduce Cognitive Load**
   - Cada página: 1 objetivo primário
   - Sem múltiplas opções confusas
   - Linguagem simples e clara

3. **Provide Clear Feedback**
   - Validação em tempo real (não "processando...")
   - Status visual instantâneo (cores + símbolos)
   - Toast confirmação em todas as ações

4. **Handle Edge Cases Gracefully**
   - Slot ocupado → oferece alternativa (não bloqueia)
   - Erro → mensagem construtiva + solução
   - Cancelamento → slot liberado automaticamente

5. **Create Delight Moments**
   - Confirmação alegre (card verde com checkmark)
   - Feedback visual leve (animação suave 150ms)
   - Sensação de "pronto!" ao finalizar

6. **Mobile-First Interaction**
   - Touch targets 44px+ (fácil tocar)
   - Botões grandes, sem pequeninhos
   - Scroll vertical natural (não lateral)

---

## Component Strategy

### Design System Components Coverage

**shadcn/ui + TailwindCSS fornece (já prontos):**

✅ **Form Elements:**
- Button, Input, Select, Textarea, Checkbox, Radio
- Todos com states (hover, focus, disabled, error)
- Acessibilidade integrada (labels, ARIA)

✅ **Data Display:**
- Card, Badge, Avatar
- Perfeitos para nosso card-based design

✅ **Feedback:**
- Alert, Toast (para notificações)
- Dialog (para modals)

✅ **Layout & Navigation:**
- Tabs, Breadcrumb, Sheet (mobile menu)

**Gap Analysis (Precisa Custom):**

O shadcn fornece a fundação, mas precisamos customizar para o domínio específico de agendamento. Identifiquei 6 componentes que devem ser construídos:

### Custom Components

#### 1. BookingForm

**Propósito:** Form principal de criação de agendamento para cliente.

**Campos:**
- Endereço (text input com autocomplete futuro)
- Data (date picker, apenas datas futuras)
- Horário (time picker com intervalos)
- Observações (textarea com character count)

**Validação em Tempo Real:**
- Cada campo valida conforme preenchido (< 500ms)
- Feedback visual: ✅ verde ou ❌ vermelho com message
- Botão "Agendar" enabled apenas se todos campos válidos + sem conflito

**Error Handling:**
- Se slot ocupado → Card erro com sugestões de horários alternativos
- 1-click para aplicar sugestão

**Estados:**
- Default (form vazio)
- Filling (preenchendo, feedback real-time)
- Validating (spinner < 500ms)
- Error (slot ocupado, oferece alternativa)
- Success (agendamento criado)

#### 2. AvailabilityIndicator

**Propósito:** Feedback em tempo real se horário está disponível ou não.

**Estados:**
- 🟢 Verde "✅ Disponível" (confiança)
- 🔴 Vermelho "❌ Ocupado" (com sugestão)
- ⏳ Spinner (validando, breve)

**Comportamento:**
- Valida conforme usuário preenche data + horário
- Se ocupado, oferece alternativas (1-click para aplicar)
- Sem bloquear form (elegância)

#### 3. ConfirmationCard

**Propósito:** Card alegre de confirmação após criar agendamento.

**Conteúdo:**
- Ícone checkmark animado
- Texto: "✅ Agendado com Sucesso!"
- Detalhes: Data, Horário, Endereço
- Status badge: 🟡 Solicitado

**Comportamento:**
- Auto-dismisses em 5 segundos
- Ou: clique "OK" para fechar manualmente
- Animação entrada: fade-in suave (150ms)

**Emocional:**
- Fundo verde (#10B981)
- Tipografia alegre (semi-bold)
- Checkmark com pequena animação bounce

#### 4. AdminDashboard

**Propósito:** Visão centralizada de todos agendamentos.

**Layout:**
- Desktop: 2-4 coluna grid responsivo
- Tablet: 2 colunas
- Mobile: 1 coluna stack

**Filtro (Optional):**
- Date picker simples (não obrigatório)
- Mostra todos agendamentos por padrão

**Cada Card Mostra:**
- Status colorido (left border ou badge)
- Hora + Cliente
- Endereço (truncado se long)
- Botões de ação: Confirmar, Iniciar, Concluir, Cancelar

**Responsividade:**
- Desktop: 10+ cards visíveis sem scroll inicial
- Mobile: 1-2 cards visíveis, scroll natural

#### 5. BookingCard

**Propósito:** Card individual de agendamento no dashboard admin.

**Anatomy:**
```
┌─ [Color] Left Border (status)
├─ Header: [Hora] + [Cliente Nome]
├─ Detail: 📍 [Endereço]
├─ Detail: 📝 [Observações truncado]
├─ Status Badge: [Cor Status]
├─ Action Buttons: [Confirmar][Iniciar][...][Cancelar]
└─ Hover: Shadow + slightly elevated
```

**Estados:**
- 🟡 Solicitado (yellow border, "Confirmar" primary)
- 🔵 Confirmado (blue border, "Iniciar" primary)
- 🟣 Em Atendimento (purple border, "Concluir" primary)
- 🟢 Concluído (green border, disabled state)
- ⚪ Cancelado (gray border, disabled state)

**Interações:**
- Clique em card expande / modal abre (detalhes completos)
- 1-click em botão ação (muda status instantaneamente)
- Toast confirma ação ("Status atualizado")

#### 6. StatusBadge

**Propósito:** Badge visual dos 5 status de agendamento.

**Variantes por Status:**

| Status | Cor | Ícone | Uso |
|---|---|---|---|
| Solicitado | 🟡 Amarelo | ⏳ | Cliente novo, aguardando confirmação |
| Confirmado | 🔵 Azul | ✓ | Admin confirmou, pronto para ir |
| Em Atendimento | 🟣 Roxo | ▶ | Serviço em progresso agora |
| Concluído | 🟢 Verde | ✔ | Serviço finalizado |
| Cancelado | ⚪ Cinza | ✖ | Agendamento cancelado |

**Tamanhos:**
- Small: 28px height (em cards)
- Medium: 36px height (em detalhes)

**Acessibilidade:**
- aria-label: "Status: Solicitado" (descriptivo)
- Cor + ícone + texto (não só cor)

---

## Implementation Roadmap

### Phase 1 — Core MVP (Semanas 1-2)

**Componentes Críticos:**

1. **BookingForm**
   - Sem autocomplete endereço (futuro)
   - Validação básica cliente-lado
   - Backend valida conflito

2. **AvailabilityIndicator**
   - Feedback real-time em < 500ms
   - Oferece alternativas

3. **StatusBadge**
   - Todos 5 status implementados
   - Cores corretas, sem animações

4. **BookingCard** (simples)
   - Info básica (hora, cliente, endereço, status)
   - Botões de ação (sem expandir primeiro)

**Resultado:** Cliente consegue agendar, admin consegue gerenciar status.

### Phase 2 — Experience Refinement (Semana 3)

1. **ConfirmationCard**
   - Confirmação alegre pós-agendamento
   - Auto-dismiss em 5s

2. **AdminDashboard**
   - Grid responsivo
   - Filtro data
   - Todos cards visíveis

3. **Toast Feedback**
   - Padronizada em todas ações

**Resultado:** Experiência emocional completa, feedback claro.

### Phase 3 — Polish & Performance (Semana 4)

1. **Animações Suaves**
   - Transições 150-200ms
   - Fade, scale, slide where appropriate
   - Motion preferences respeitadas

2. **Hover States**
   - Cards elevam com shadow
   - Botões mudam cor/scale
   - Links underline on hover

3. **Mobile Perfection**
   - Touch targets exatamente 44px+
   - Sem touch-delay issues
   - Responsive padding/fontsize

**Resultado:** Polish profissional, pronto para produção.

---

### Component Building Strategy

**Base:**
- Todos componentes built on TailwindCSS + shadcn
- Use design tokens (colors, spacing, typography)
- Zero duplicate code (share utilities)

**Reusability:**
- BookingCard pode ser usado em cliente + admin (variant)
- StatusBadge reutilizado em todos agendamentos
- Validation pattern compartilhado

**Accessibility:**
- Todos componentes WCAG AA minimum
- ARIA labels, keyboard navigation
- Color + symbols (não só cor)

---

## UX Consistency Patterns

### Button Hierarchy

**Primary Actions** (Agendar, Confirmar, Iniciar):
- Background: #3B82F6 (azul)
- Text: Branco, semibold
- Padding: 12px 24px (generoso, touch-friendly)
- Hover: Background #2563eb (mais escuro) + shadow 0 4px 12px rgba(37,99,235,0.3)
- Disabled: Background #d1d5db (cinza), opacity 0.5, cursor not-allowed
- Border: none
- Uso: Ações principais que cliente/admin deve priorizar

**Secondary Actions** (Cancelar, Mais Opções, Voltar):
- Background: #f3f4f6 (cinza claro)
- Text: #111827 (preto), medium weight
- Border: 1px solid #e5e7eb
- Padding: 12px 24px (mesmo tamanho de primary)
- Hover: Background #e5e7eb (mais escuro) + subtle shadow
- Disabled: Opacity 0.5
- Uso: Ações alternativas, menos críticas

**Destructive Actions** (Cancelar Agendamento):
- Background: #EF4444 (vermelho)
- Text: Branco, semibold
- Hover: Background #DC2626
- Warning: Confirmar sempre (futuro)
- Uso: Ações que removem/cancelam (raro, apenas admin)

**Focus States:**
- Outline: 2px solid #3B82F6 com 2px offset
- High contrast para keyboard navigation
- Sem remover outline (acessibilidade)

---

### Feedback Patterns

**Success Feedback** (Agendamento Criado, Status Atualizado):
- Card Background: #ECFDF5 (green-50)
- Border Left: 4px #10B981 (green-600)
- Icon: ✅ ou checkmark animado
- Text Color: #065F46 (green-900)
- Toast: Auto-dismiss 5s (pode ser fechado antes)
- Animation: Fade-in 150ms from bottom-right
- Example: "✅ Agendado com sucesso!"

**Error Feedback** (Slot Ocupado, Validação Falhou):
- Card Background: #FEF2F2 (red-50)
- Border Left: 4px #EF4444 (red-600)
- Icon: ❌ ou X
- Text Color: #7F1D1D (red-900)
- Message: Sempre construtiva + oferecer solução
- Animation: Gentle shake (2px, 200ms) — não jarring
- Example: "❌ Este horário está ocupado. Disponível às 15h? [Clique aqui]"

**Validation Feedback** (Campo com Erro):
- Input Border: 2px #EF4444 (red-600) — mais visível que normal
- Label Text: #EF4444
- Helper Text: 12px gray-600, "Este campo é obrigatório"
- Icon: ⚠️ no final do input
- Animation: None (não animado, no flashing)
- Sem som (não intrusive)

**Info/Warning Feedback** (Processando, Atenção):
- Card Background: #FFF3CD (yellow-50)
- Text: #856404 (yellow-900)
- Icon: ⏳ ou ℹ️
- Use: "Aguardando...","Validando...", "Por favor, aguarde"
- Dismissible: Sim (se info), Não (se critical)

**Toast Notifications** (Feedback Suave):
- Position: Bottom-right (desktop), Bottom-center (mobile)
- Background: rgba(17, 24, 39, 0.9) (dark gray)
- Text: Branco
- Max-width: 400px
- Padding: 16px
- Border-radius: 8px
- Auto-dismiss: 5s (success), 10s (error)
- Animation: Slide-up 200ms on enter, Slide-down 200ms on exit
- Stacking: Max 3 toasts, novo empurra antigo

---

### Form Validation Patterns

**Real-Time Validation:**
- Trigger: onBlur (quando sai do campo) para focar UX
- Alternative: onChange com debounce 300ms (futuro)
- Feedback: Instantâneo (< 500ms desde trigger)
- Display: Ícone + helper text abaixo do input

**Inline Error Messages:**
- Position: Imediatamente abaixo do input (2px gap)
- Font-size: 12px (subtle, não dominante)
- Color: #EF4444 (red-600)
- Content: Conciso, acionável ("Campo obrigatório" não "Error validating field")
- Layout: Não ocupar espaço permanente (usa `min-height` para evitar shift)

**Valid Field Feedback:**
- Icon: ✓ (verde, subtle)
- Border: 1px #10B981 pode aparecer (optional)
- Helper text: Pode mostrar dica ("Pronto!" ou similar)
- Não excessivo: Não popup ou animação

**Button State Based on Form:**
- Disabled enquanto houver campo inválido
- Visual: opacity 0.5 ou cinza (disabled appearance)
- Cursor: not-allowed (pointer é inacessível)
- Text ainda legível (não super claro)

**Progressive Disclosure (Slot Ocupado):**
- Não bloquear form (elegância > rigidez)
- Mostrar error junto com sugestões
- 1-click para aplicar sugestão alternativa
- Exemplo: "❌ 14h ocupado → [Confirmar 15h] [Outro horário]"

---

### Modal & Drawer Behavior

**When to Use Modal:**
- Form de agendamento (cliente novo)
- Expandir agendamento para detalhes completos (admin)
- Confirmações críticas (futuro)

**Desktop Modal:**
- Center na tela
- Max-width: 500px (booking form)
- Overlay: rgba(0,0,0,0.5) — 50% transparent
- Padding ao redor: ≥ 20px cada lado

**Mobile Modal:**
- Full-screen (menos padding)
- Bottom-sheet style (drawer from bottom) — opcionalmente
- Max-height: 90vh (deixa espaço pra close button)

**Modal Behavior:**
- Close Button: X no top-right (desktop), top-center (mobile)
- Overlay Click: Fecha modal (best practice)
- Escape Key: Fecha modal (keyboard users)
- Focus Trap: Tab circula dentro do modal (a11y)
- Backdrop: No scroll quando modal aberto

**Animation:**
- Enter: Fade-in overlay + scale modal from center (150ms)
- Exit: Fade-out overlay + scale to 0.95 (100ms)
- Easing: ease-out (natural, não linear)

---

### Empty States

**Cliente — Sem Agendamentos Yet:**
- Illustration: Calendário vazio ou check mark (positive)
- Heading: "Você está em dia! 🎉"
- Subheading: "Faça seu primeiro agendamento quando precisar"
- CTA: "+ Agendar Novo Serviço" grande + azul (prominent)
- Emotion: Relaxado, positivo, convite ação
- Color Palette: Verde + azul (não cinza melancólico)

**Admin — Nenhum Agendamento Today:**
- Heading: "Parabéns! Agenda vazia hoje 📭"
- Subheading: "Próximos agendamentos: dia [Data]"
- Teaser: Calsub próximas datas com counts ("7 agendamentos em 26/04")
- CTA: Opcional (pode navegar pra próximas datas)
- Emotion: Professional, relaxado

**Important:**
- Never say "No data" or "Nothing here"
- Always be positive or action-oriented

---

### Navigation Clarity

**Cliente Navigation (Simple):**
- Home: Welcome + CTA "Agendar Novo"
- My Bookings: List de próprios agendamentos
- Settings: (Futuro — perfil, preferências)

**Admin Navigation (Simple):**
- Dashboard: Main view com todos agendamentos
- Filters: Date picker (sidebar ou top)
- Settings: (Futuro — configurações)

**Breadcrumb:**
- MVP: Não necessário (estrutura muito simples)
- V2: Adicionar se hierarquia crescer
- When: Home > Section > Page (current), similar

**Mobile Navigation:**
- Menu button (≡ hamburger) com Sheet drawer
- Or: Bottom tab bar (admin)
- Client: Simples demais pra menu complexo

---

### Color Consistency Across Patterns

**Palette Applied:**
- Primary Blue #3B82F6: Buttons, CTAs, highlights
- Success Green #10B981: Confirmação, completo
- Warning Yellow #FCD34D: Status "solicitado" (atenção, não urgência)
- Status Indigo #8B5CF6: Status "em_atendimento" (ativo)
- Error Red #EF4444: Erros, problema
- Neutral Gray: Backgrounds, text, disabled

**All Patterns Must Use This Palette:**
- Consistency across all UI
- Reduced cognitive load
- Predictable and trustworthy

---

## Responsive Design Strategy

### Mobile-First Approach (Cliente Ana)

**Base Mobile Layout (320px+):**
- BookingForm: 4 campos empilhados verticalmente
- Button: Full-width (w-100%) com padding generoso (12px 24px)
- Feedback: Toast notifications bottom-center
- Images: Responsivas com srcset, carregam rápido
- Tap Targets: Mínimo 44×44px para dedos (confortável)
- Font: ≥ 16px em inputs (evita auto-zoom iOS)

**User Flow:** Login → 4 Fields → Validation → Confirmation (tudo em mobile viewport comfortable)

### Tablet Enhancement (768px+)

**Dashboard Admin — Transição para Tablet:**
- Sidebar Navigation: Agora estável (não colapsa em hamburger)
- Main Content: 2-coluna (Calendar left + Booking details right)
- Touch Gestures: Swipe para navegar datas, tap para expandir
- Landscape Mode: Horizontal layouts fully functional
- Density: Informação legível sem crowding

### Desktop Expansion (1024px+)

**Dashboard Admin — Desktop Ideal:**
- Layout 3-coluna: (Navigation sidebar | Calendar | Details panel)
- Sidebar: Sempre visível (nunca hamburger)
- Density: Múltiplas operações visíveis ao mesmo tempo
- Keyboard Navigation: Tab order logical (sem Alt+J por enquanto)
- Mouse Interaction: Hover states, context menus (futuro)

### Breakpoint Strategy

Using **Tailwind CSS Breakpoints:**

| Breakpoint | Screen Width | Uso |
|-----------|-------------|-----|
| Mobile (default) | 0px - 639px | Cliente mobile |
| sm | 640px+ | Celular grande |
| md | 768px+ | Tablet portrait (admin) |
| lg | 1024px+ | Desktop (admin ideal) |
| xl | 1280px+ | Large desktop (futuro) |

**Implementação em Tailwind:**

```jsx
// Mobile-first: base styles for small screens
<div className="px-4 py-3 text-sm">
  Mobile layout
</div>

// md: tablet+ gets new layout
<div className="md:px-8 md:py-6 md:text-base md:grid md:grid-cols-2">
  Tablet+ layout
</div>

// lg: desktop gets 3-column
<div className="lg:grid lg:grid-cols-3 lg:gap-8">
  Desktop layout
</div>
```

### Responsive Components

**BookingForm (Client):**
- 320px: Full-width stacked
- 640px+: 2 columns (date/time) + (name/phone)
- Never changes beyond mobile (client use case)

**AdminDashboard:**
- 320px: Not typically used (admin prefers desktop)
- 768px: 2-column (calendar + details)
- 1024px: 3-column (sidebar + calendar + details)
- Sidebar collapses on 768px to hamburger (optional)

**StatusBadge & ConfirmationCard:**
- Responsive padding: 8px 12px (mobile) → 12px 16px (desktop)
- Font-size: 12px (mobile) → 14px (desktop)
- Scales naturally with TailwindCSS

### Performance Considerations

**Image Optimization:**
- Use `next/image` for automatic optimization
- Responsive images with `srcset` for different viewport sizes
- WebP format with PNG fallback
- Lazy loading for images below fold

**CSS Bundling:**
- TailwindCSS: Only include used classes (production build ~15KB)
- Purge unused styles automatically

**JavaScript Splitting:**
- Code split by route (Home vs Admin)
- Lazy load admin components only when needed
- Minimize main bundle (target < 200KB gzip)

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->
