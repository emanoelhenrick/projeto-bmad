---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - "_bmad-output/planning-artifacts/prd.md"
  - "_bmad-output/planning-artifacts/architecture.md"
  - "_bmad-output/planning-artifacts/ux-design-specification.md"
projectName: "agenda-clean"
date: "2026-05-27"
requirementsExtracted:
  functionalRequirements: 33
  nonFunctionalRequirements: 24
  uxDesignRequirements: 41
  architectureRequirements: 27
  totalRequirements: 125
epicsDesigned: 6
storiesCreated: 26
epicApprovalStatus: "approved"
storiesApprovalStatus: "approved"
validationStatus: "complete"
readyForImplementation: true
---

# agenda-clean - Epic Breakdown & User Stories

## Overview

This document provides the complete epic and story breakdown for **agenda-clean**, decomposing requirements from the PRD, Architecture, and UX Design into implementable, prioritized user stories.

**Project Vision:** Transforme agendamento manual caótico (WhatsApp/ligação) em um processo digital, centralizado e sem conflitos — onde cliente agenda autonomamente em tempo real e admin tem visibilidade total.

---

## Requirements Inventory

### Functional Requirements

**Authentication & User Management (FR1-5):**
- FR1: Usuário pode fazer login com conta Google OAuth 2.0
- FR2: Conta é criada automaticamente no primeiro login bem-sucedido
- FR3: Sistema diferencia entre papel "cliente" e "admin" baseado em email configurado
- FR4: Usuário autenticado é redirecionado para sua área (cliente → agendamentos; admin → painel)
- FR5: Usuário pode fazer logout e retorna para página de login

**Client Booking (FR6-13):**
- FR6: Cliente pode criar novo agendamento através do formulário
- FR7: Cliente fornece obrigatoriamente: endereço, data, horário
- FR8: Sistema valida disponibilidade em tempo real durante criação
- FR9: Se slot indisponível, sistema retorna erro + oferece 2-3 horários alternativos
- FR10: Se slot disponível, agendamento criado com status `solicitado`
- FR11: Cliente recebe confirmação visual imediata ("Agendado para DD/MM/YYYY às HH:mm")
- FR12: Cliente visualiza lista de TODOS seus próprios agendamentos com status
- FR13: Cliente pode clicar em agendamento para visualizar detalhes completos

**Admin Agenda Management (FR14-19):**
- FR14: Admin visualiza TODOS agendamentos de TODOS clientes em uma única visão
- FR15: Admin pode filtrar agendamentos por data específica
- FR16: Admin visualiza: cliente, endereço, data, hora, status
- FR17: Admin pode alterar status de qualquer agendamento com um clique
- FR18: Status válidos: `confirmado`, `em_atendimento`, `concluído`, `cancelado`
- FR19: Admin recebe feedback visual quando status alterado com sucesso

**Availability & Conflict Management (FR20-24):**
- FR20: Sistema impede fisicamente 2 agendamentos no mesmo dia + hora
- FR21: Tentativa de conflito retorna erro ao cliente
- FR22: Agendamentos cancelados liberam imediatamente o slot
- FR23: Sistema recalcula disponibilidade em tempo real
- FR24: Conflito é impossível mesmo com múltiplas requisições simultâneas

**Data Persistence & Integrity (FR25-28):**
- FR25: Cada agendamento persistido com: id, cliente, endereço, data, hora, status, timestamps
- FR26: Alterações de status persistidas e refletidas ao recarregar
- FR27: Nenhum agendamento perdido (backup automático diário)
- FR28: Cada agendamento com `created_at` e `updated_at` timestamps

**Session & Security Basics (FR29-33):**
- FR29: Sessão do usuário persiste enquanto browser aberto (JWT)
- FR30: Logout destroy a sessão
- FR31: Cliente NÃO visualiza agendamentos de outros clientes
- FR32: Cliente NÃO consegue alterar status
- FR33: Admin consegue visualizar e gerenciar todos agendamentos

### Non-Functional Requirements

**Performance (NFR1-6):**
- NFR1: Initial page load completa em < 3 segundos (mobile 4G)
- NFR2: Interactions retornam feedback em < 100ms
- NFR3: API responses em < 500ms (P95)
- NFR4: Validação de conflito em < 200ms
- NFR5: Admin dashboard carrega em < 1 segundo
- NFR6: SPA bundle ≤ 200KB (gzipped)

**Security (NFR7-14):**
- NFR7: Toda comunicação via HTTPS
- NFR8: Autenticação via Google OAuth 2.0
- NFR9: Sessão usa JWT tokens (stateless, secure)
- NFR10: Dados sensíveis não logados ou expostos em errors
- NFR11: Credenciais encryption at rest
- NFR12: CORS e CSRF protections implementados
- NFR13: Backend valida TODAS requisições
- NFR14: Rate limiting: máximo 100 req/minuto por IP

**Reliability & Uptime (NFR15-19):**
- NFR15: Sistema disponível ≥ 99% durante testes
- NFR16: Downtime planejado comunicado 24h antes
- NFR17: Backup automático BD 1x/dia
- NFR18: Backup testado mensalmente
- NFR19: Dados nunca perdidos por falha de deploy

**Accessibility (NFR20-24):**
- NFR20: Todos inputs/buttons acessíveis via teclado
- NFR21: Semantic HTML5 (<button>, <form>, <label>)
- NFR22: Cores com contraste adequado
- NFR23: Alt text em todas imagens relevantes
- NFR24: shadcn/ui com acessibilidade built-in

### UX Design Requirements

**Client Login & Onboarding:**
- UX-DR1: One-click Google OAuth login without manual signup form
- UX-DR2: Auto-profile creation on first Google login (use name+email from Google)
- UX-DR3: Redirect to client home after login (no redundant data entry)

**Booking Form (Client):**
- UX-DR4: BookingForm component with 4 mandatory fields: Address, Date, Time, Observations
- UX-DR5: Real-time validation feedback (✅ green or ❌ red) as user fills form
- UX-DR6: Date picker restricts to future dates only
- UX-DR7: Availability indicator shows "✅ Disponível" or "❌ Ocupado" as user selects time
- UX-DR8: If slot occupied, offer 2-3 alternative times with 1-click apply
- UX-DR9: Large form fields and buttons (mobile-friendly touch targets 44px+)
- UX-DR10: "Agendar" button enabled only when all fields valid and no conflict

**Booking Confirmation (Client):**
- UX-DR11: ConfirmationCard component with green background, checkmark, and booking details
- UX-DR12: Show confirmation immediately after successful booking (< 1 second)
- UX-DR13: Display booking details: date, time, address, status (Solicitado)
- UX-DR14: Auto-dismiss confirmation after 5 seconds or manual "OK" click
- UX-DR15: Booking appears in client's list after confirmation

**Client Booking List:**
- UX-DR16: Display all client's bookings as cards with status color (left border)
- UX-DR17: Each card shows: date, time, address, status badge
- UX-DR18: Status colors: Yellow (Solicitado), Blue (Confirmado), Purple (Em Atendimento), Green (Concluído), Gray (Cancelado)
- UX-DR19: Cards responsive: 1 column mobile, 1-2 columns desktop

**Admin Dashboard:**
- UX-DR20: AdminDashboard shows all bookings in responsive grid (2-4 columns)
- UX-DR21: Optional date filter (visible by default, filter is optional not mandatory)
- UX-DR22: Each booking card displays: time, client name, address, status badge, action buttons
- UX-DR23: Distinct status colors for instant visual recognition
- UX-DR24: 10+ bookings visible without mandatory scroll on desktop

**Admin Booking Management:**
- UX-DR25: BookingCard component with status left border (color-coded)
- UX-DR26: Action buttons for status transitions: Confirmar, Iniciar, Concluir, Cancelar
- UX-DR27: One-click status update (no confirmation dialogs)
- UX-DR28: Toast feedback appears after status change: "Status atualizado para [status]"
- UX-DR29: Status badge shows current status with icon (✓, ▶, ✔, ✖)

**Status Badge Component:**
- UX-DR30: StatusBadge component with 5 variants (Solicitado, Confirmado, Em Atendimento, Concluído, Cancelado)
- UX-DR31: Each status has distinct color (yellow, blue, purple, green, gray) + icon

**Design System & Styling:**
- UX-DR32: Implement TailwindCSS + shadcn/ui as design system foundation
- UX-DR33: Use system font stack for typography (no custom fonts to reduce load)
- UX-DR34: Spacing scale based on 4px multiples (xs=4px, sm=8px, md=12px, lg=16px, xl=24px)
- UX-DR35: Status colors configured as TailwindCSS theme (easy customization)
- UX-DR36: Smooth transitions 150-200ms (not too fast, respects motion preferences)

**Accessibility Compliance:**
- UX-DR37: All text+background pairs meet WCAG AA contrast (≥4.5:1)
- UX-DR38: Use color + symbols for status (not color alone)
- UX-DR39: All form inputs have explicit labels
- UX-DR40: Keyboard navigation works (Tab through all interactive elements)
- UX-DR41: semantic HTML5 throughout (proper button/form/label tags)

### Additional Requirements (Architecture & Infrastructure)

**Backend Infrastructure:**
- AR1: Express.js REST API with structured response envelope
- AR2: Prisma ORM for type-safe database access
- AR3: PostgreSQL database with unique constraint on (date, time) to prevent double-booking
- AR4: Passport.js for Google OAuth 2.0 integration
- AR5: JWT token management (24h expiration, localStorage storage)
- AR6: Middleware stack: auth verification, error handling, rate limiting

**Frontend Infrastructure:**
- AR7: React 18 + Vite for SPA development
- AR8: React Router v7 for client-side navigation
- AR9: React Context API for auth state management
- AR10: Custom hooks for data fetching (useApi, useAuth, useBookings)

**Database & Data Layer:**
- AR11: Prisma migrations for schema versioning
- AR12: Users table: id, email, name, role, created_at, updated_at
- AR13: Bookings table: id, user_id, address, date, time, status, notes, created_at, updated_at
- AR14: Database-level unique constraint: @@unique([date, time])

**Deployment & CI/CD:**
- AR15: GitHub Actions CI/CD (test on push, deploy on merge to main)
- AR16: Frontend deployment to Vercel (automatic from main branch)
- AR17: Backend deployment to Render (webhook trigger)
- AR18: Database: Supabase PostgreSQL with automatic backups

**API Endpoints (MVP):**
- AR19: POST /api/bookings (create new booking with conflict detection)
- AR20: GET /api/bookings (list bookings, admin bypass for all, client filtered by user_id)
- AR21: PATCH /api/bookings/:id/status (update booking status with validation)
- AR22: POST /api/auth/google (OAuth callback handling)
- AR23: POST /api/auth/logout (destroy session)

**Conflict Prevention Logic:**
- AR24: Backend SELECT query before INSERT to check for conflicts
- AR25: Validate status != 'cancelled' when checking for conflicts
- AR26: Database atomic transaction to prevent race conditions
- AR27: Error response with code SLOT_OCCUPIED (409) and alternative suggestions

---

## Requirements Coverage Map

| Requirement | Epic | Story | Implementation |
|---|---|---|---|
| FR1: Google OAuth login | Epic 1 | 1.1 | Passport.js setup + Google strategy |
| FR2: Auto-profile creation | Epic 1 | 1.2 | authService.createUserFromGoogleProfile() |
| FR3: Role differentiation | Epic 1 | 1.1 | User model with role field |
| FR4: Redirect after login | Epic 1 | 1.3 | React Router protected routes |
| FR5: Logout | Epic 1 | 1.4 | useAuth logout() + clear localStorage |
| FR6-13: Client booking | Epic 2 | 2.1-2.5 | BookingForm, AvailabilityIndicator, confirmation |
| FR14-19: Admin dashboard | Epic 3 | 3.1-3.4 | AdminDashboard, BookingCard, status update |
| FR20-24: Conflict prevention | Epic 4 | 4.1-4.3 | bookingService validation, DB constraint |
| FR25-28: Data persistence | Epic 4 | 4.4 | Prisma migrations, timestamps |
| FR29-33: Security basics | Epic 5 | 5.1-5.3 | JWT middleware, role check, CORS |
| NFR1-6: Performance | Epic 6 | 6.1 | Vite optimization, bundle analysis |
| NFR7-14: Security hardening | Epic 5 | 5.2-5.4 | HTTPS, rate limiting, validation |
| NFR15-24: Reliability & accessibility | Epic 6 | 6.2-6.4 | Testing, accessibility audit, deployment |

---

## Epic List

1. **Epic 1: Authentication & User Management** — Enable secure login with Google OAuth and automatic profile creation
2. **Epic 2: Client Booking System** — Allow clients to create bookings with real-time availability validation and confirmation
3. **Epic 3: Admin Dashboard & Management** — Provide admins complete visibility of all bookings and easy status management
4. **Epic 4: Conflict Prevention & Data Integrity** — Guarantee zero double-bookings through multi-layer validation
5. **Epic 5: Security & Session Management** — Implement secure session handling and authorization controls
6. **Epic 6: Performance, Monitoring & Deployment** — Ensure fast performance, reliability, and production readiness

---

## Epic 1: Authentication & User Management

**Epic Goal:** Enable secure, frictionless authentication using Google OAuth with automatic profile creation, setting the foundation for two-role access (client and admin).

**Success Criteria:**
- ✅ Users can login with Google in one click
- ✅ User accounts auto-create on first login
- ✅ Client and admin users are differentiated
- ✅ Sessions persist while browser is open
- ✅ Logout completely destroys session
- ✅ Protected routes prevent unauthorized access

**Dependencies:** None (foundational)

---

### Story 1.1: Google OAuth Login Implementation

**As a** client or admin user,
**I want** to authenticate using my Google account,
**So that** I can access the agenda-clean system without manual registration.

**Acceptance Criteria:**

**Given** the user is on the login page
**When** the user clicks "Entrar com Google"
**Then** the browser redirects to Google OAuth consent screen
**And** after consent, returns to agenda-clean authenticated

**Given** the user is authenticated with Google
**When** the user loads the app
**Then** the app recognizes the authentication state
**And** the user is not redirected to login page

**Given** the user has valid Google credentials
**When** the user completes OAuth flow
**Then** a JWT token is issued
**And** the token is stored in localStorage (MVP simple approach)

**And** the user is redirected to appropriate dashboard (client or admin based on backend config)

**Implementation Notes:**
- Use Passport.js with Google OAuth 2.0 strategy
- Endpoint: POST /api/auth/google (OAuth callback)
- Response: { success: true, user: { id, email, name, role }, token: "jwt...", timestamp }
- Error handling: { success: false, error: { code, message }, timestamp }

---

### Story 1.2: Automatic User Profile Creation

**As a** new user logging in for the first time,
**I want** my user profile to be created automatically,
**So that** I don't have to fill out additional registration forms.

**Acceptance Criteria:**

**Given** the user is logging in for the first time via Google
**When** the OAuth callback is processed
**Then** authService.createUserFromGoogleProfile() is called
**And** a new user record is inserted in the users table with:
- email (from Google)
- name (from Google profile)
- role = 'client' (default)
- created_at = now

**Given** the user logs in again with same Google account
**When** the OAuth callback is processed
**Then** no duplicate user is created
**And** existing user record is returned (idempotent)

**And** the user is redirected without seeing any "complete your profile" forms

**Implementation Notes:**
- Prisma query: upsert user by email (create if not exists, return if exists)
- Email is unique key for user lookup
- Role can be overridden in backend config for admin accounts

---

### Story 1.3: Role-Based Navigation After Login

**As a** logged-in user,
**I want** to be redirected to my appropriate dashboard after login,
**So that** clients see booking interface and admins see management dashboard.

**Acceptance Criteria:**

**Given** a client user completes OAuth
**When** redirected post-login
**Then** the app navigates to /client (client dashboard)
**And** the client sees "Agendar Novo" and their booking list

**Given** an admin user completes OAuth
**When** redirected post-login
**Then** the app navigates to /admin (admin dashboard)
**And** the admin sees full agenda view with all bookings

**Given** a user accesses a protected route they don't have permission for
**When** useAuth hook checks role
**Then** the app prevents access
**And** redirects to appropriate dashboard

**Implementation Notes:**
- React Router: <ProtectedRoute> component checks user.role
- useAuth hook provides: user, token, login(), logout()
- AuthContext wraps entire app for global auth state

---

### Story 1.4: Session Persistence with JWT

**As a** logged-in user,
**I want** my session to persist while my browser is open,
**So that** I don't have to login again on every page reload.

**Acceptance Criteria:**

**Given** a user is authenticated with a JWT token
**When** the user reloads the page
**Then** the app reads token from localStorage
**And** the user remains authenticated
**And** no new login is required

**Given** the JWT token exists in localStorage
**When** making API requests
**Then** the Authorization header includes: "Bearer <token>"
**And** backend authMiddleware verifies the token
**And** the request is authorized

**Given** more than 24 hours have passed since login
**When** a user tries to use the app
**Then** the token expires
**And** the app redirects to login page
**And** shows message: "Session expired, please login again"

**Implementation Notes:**
- JWT stored in localStorage (MVP approach; httpOnly in V2)
- Token expiration: 24h
- useAuth hook on app mount checks token validity
- authMiddleware on backend validates JWT signature

---

### Story 1.5: Logout & Session Destruction

**As a** logged-in user,
**I want** to logout and completely destroy my session,
**So that** my account is no longer accessible from this browser.

**Acceptance Criteria:**

**Given** a logged-in user
**When** the user clicks "Logout" button
**Then** localStorage is cleared (JWT token removed)
**And** auth state is cleared
**And** the user is redirected to login page

**Given** the user logs out
**When** they try to access a protected route
**Then** they are redirected to login page
**And** a new authentication is required

**Implementation Notes:**
- Logout endpoint: POST /api/auth/logout (confirms on backend, not mandatory for MVP)
- Frontend: useAuth().logout() clears localStorage and resets context
- No token = redirect to login by ProtectedRoute

---

## Epic 2: Client Booking System

**Epic Goal:** Enable clients to easily create bookings with real-time availability validation, immediate confirmation, and visibility of their booking history.

**Success Criteria:**
- ✅ Clients can create bookings in < 2 minutes
- ✅ Real-time availability validation (< 500ms response)
- ✅ Clear confirmation when booking succeeds
- ✅ Graceful error handling with alternative suggestions
- ✅ Clients see their booking in list immediately
- ✅ Clients can view booking details

**Dependencies:** Epic 1 (authentication)

---

### Story 2.1: Booking Form Component with Validation

**As a** client,
**I want** to fill out a simple form with my booking details,
**So that** I can request a service appointment.

**Acceptance Criteria:**

**Given** a client is on their dashboard
**When** they click "+ Agendar Novo Serviço"
**Then** a BookingForm appears with 4 fields:
- Address (text input, required)
- Date (date picker, required)
- Time (time picker, required)
- Observations (textarea, optional)

**Given** the form is empty
**When** the user starts typing an address
**Then** field label shows "Endereço" clearly
**And** placeholder text guides (e.g., "Rua X, Número Y")

**Given** the user fills all required fields
**When** validation passes
**Then** the "Agendar" button becomes enabled (clickable)
**And** the button is blue and prominent

**Given** a field has invalid input (e.g., past date)
**When** the user attempts to confirm
**Then** the field shows error message
**And** the "Agendar" button remains disabled

**Implementation Notes:**
- BookingForm component built with shadcn/ui form components
- Client-side validation (immediate feedback)
- Date picker restricts to future dates: new Date() + 1 day minimum
- All 3 fields (address, date, time) required before submit allowed
- Form styling: large inputs (44px+ height), mobile-friendly

---

### Story 2.2: Real-Time Availability Validation

**As a** client filling out a booking form,
**I want** to see instantly if my preferred time is available,
**So that** I know immediately if I need to choose a different time.

**Acceptance Criteria:**

**Given** the user has selected a date and time
**When** 500ms have passed
**Then** the frontend calls GET /api/bookings/availability?date=X&time=Y
**And** AvailabilityIndicator shows the result:
- ✅ Verde "Disponível" if slot is free
- ❌ Vermelho "Ocupado" if slot is taken

**Given** the slot is available
**When** the indicator shows green
**Then** the "Agendar" button is enabled
**And** user can proceed to submit

**Given** the slot is occupied
**When** the indicator shows red
**Then** the "Agendar" button is disabled
**And** suggestion appears: "Disponível às 15h?"

**Given** validation is in progress
**When** < 500ms loading spinner appears (if needed)
**Then** spinner disappears quickly (most validations < 200ms)

**Implementation Notes:**
- Call backend on date+time selection change
- Backend: SELECT * FROM bookings WHERE date=X AND time=Y AND status != 'cancelled'
- Response: { available: true/false, suggestions: ["15:00", "16:00"] }
- Cache not needed for MVP (frequency low, data real-time critical)

---

### Story 2.3: Conflict Prevention with Alternative Suggestions

**As a** client trying to book an occupied slot,
**I want** the system to offer me alternative times,
**So that** I can quickly find another time that works.

**Acceptance Criteria:**

**Given** the user has selected an occupied time slot
**When** the AvailabilityIndicator shows red "Ocupado"
**Then** below the time field appears text: "✨ Sugestão: Disponível às 15h?"
**And** the suggestion is a clickable link/button

**Given** the user clicks the suggestion "Disponível às 15h?"
**When** the click is processed
**Then** the time field updates to "15:00"
**And** the system revalidates
**And** the green checkmark appears (assuming 15h is free)

**Given** the user wants to manually try another time
**When** they manually change the time field
**Then** the system revalidates (500ms delay)
**And** shows availability for the new time

**Given** multiple alternative times exist
**When** the validation returns suggestions
**Then** 2-3 alternatives are offered
**And** the nearest available time is suggested first

**Implementation Notes:**
- Backend returns up to 3 alternative times when slot occupied
- Example response: { available: false, suggestions: ["15:00", "16:00", "17:00"] }
- Frontend parses suggestions and displays as clickable items
- Clicking suggestion updates time field + retrigs validation

---

### Story 2.4: Booking Confirmation with Success Card

**As a** client who has successfully booked,
**I want** to see a clear confirmation with my booking details,
**So that** I know the booking was successful and have a record.

**Acceptance Criteria:**

**Given** the user has submitted a valid booking
**When** backend returns success (201)
**Then** a green ConfirmationCard appears with:
- ✅ Icon (animated checkmark)
- Text: "✅ Agendado com Sucesso!"
- Booking details:
  - Data: "25/04/2026"
  - Horário: "14:00"
  - Endereço: "[address provided]"
  - Status: 🟡 "Solicitado"

**Given** the confirmation card is displayed
**When** 5 seconds have passed
**Then** the card auto-dismisses (fades out)
**Or** the user can click "OK" to manually dismiss

**Given** the booking is confirmed
**When** the user looks at the form
**Then** the form is reset (all fields cleared)
**And** the BookingForm is ready for another booking

**And** the new booking appears in the client's list below
**With** status badge 🟡 "Solicitado"

**Implementation Notes:**
- ConfirmationCard component: green background (#10B981), centered, card style
- Auto-dismiss after 5s using setTimeout
- Trigger: booking created, API returns { success: true, data: { bookingId, ... } }
- Animation: fade-in 150ms, fade-out 300ms (smooth, respects motion preferences)

---

### Story 2.5: View Client's Booking List and Details

**As a** client,
**I want** to see all my bookings in a list with their statuses,
**So that** I can track my upcoming appointments and see their progress.

**Acceptance Criteria:**

**Given** a client has created bookings
**When** they load their dashboard
**Then** a "Meus Agendamentos" section appears
**And** each booking is displayed as a card with:
- Data + Horário (e.g., "25/04 às 14:00")
- Endereço
- Status badge (🟡 Solicitado, 🔵 Confirmado, etc.)
- Left border colored by status

**Given** the client has no bookings
**When** they load the dashboard
**Then** an empty state appears: "Nenhum agendamento ainda. Clique em 'Agendar Novo' para começar!"

**Given** the client clicks on a booking card
**When** the card is clicked
**Then** a detail view/modal appears with full information:
- Cliente: [name]
- Data: [date]
- Horário: [time]
- Endereço: [address]
- Observações: [notes if any]
- Status: [status with color badge]
- (Future: cancel button)

**Given** multiple bookings exist
**When** the list is displayed
**Then** bookings are sorted by date ASC (nearest first)
**And** responsive layout: 1 column mobile, 1-2 columns desktop

**Implementation Notes:**
- Call GET /api/bookings on mount (or when client navigates to dashboard)
- Backend filters: WHERE user_id = current_user.id ORDER BY date ASC
- Response: array of bookings with { id, date, time, address, notes, status, created_at, updated_at }
- Use useBookings custom hook to fetch and manage client's bookings

---

## Epic 3: Admin Dashboard & Management

**Epic Goal:** Provide admins with complete visibility of all bookings and enable easy status management through intuitive UI controls.

**Success Criteria:**
- ✅ Admins see all bookings at a glance
- ✅ Status updates reflect immediately
- ✅ No need for confirmation dialogs (trust in system)
- ✅ Status transitions validated
- ✅ Visual feedback for all actions
- ✅ Mobile and desktop accessible

**Dependencies:** Epic 1 (authentication)

---

### Story 3.1: Admin Dashboard with All Bookings

**As an** admin,
**I want** to view all bookings in one place with complete information,
**So that** I have full visibility into my appointment schedule.

**Acceptance Criteria:**

**Given** an admin logs in
**When** they access /admin/dashboard
**Then** the AdminDashboard loads with all bookings
**And** no mandatory filters (all bookings shown by default)

**Given** the dashboard is loaded
**When** the admin views the screen
**Then** 10+ bookings are visible at once
**And** responsive layout:
- Desktop: 2-4 column grid
- Tablet: 2 column grid
- Mobile: 1 column (stacked)

**Given** multiple bookings are displayed
**When** the admin scans the list
**Then** each booking card shows:
- Horário (time prominent, large font)
- Cliente (client name)
- Endereço (address, may be truncated)
- Status badge (colored: yellow/blue/purple/green/gray)
- Action buttons (Confirmar, Iniciar, Concluir, Cancelar)

**Given** the dashboard is displayed
**When** bookings exceed 10 items
**Then** a scrollable container holds cards
**And** scrolling is smooth without lag

**Implementation Notes:**
- GET /api/bookings (no filter = admin bypass, returns all)
- Response: array of all bookings sorted by date
- AdminDashboard component renders BookingCard components in grid
- Optional filter: date picker (not mandatory, below the fold)

---

### Story 3.2: Status Update with One-Click Interface

**As an** admin managing appointments,
**I want** to quickly change booking status with one click,
**So that** I can keep the schedule updated without friction.

**Acceptance Criteria:**

**Given** an admin is viewing the dashboard
**When** they click a booking card
**Then** the card expands to show full details (inline or modal)
**And** action buttons are prominently displayed:
- "✓ Confirmar" (if status is Solicitado)
- "▶ Iniciar Atendimento" (if status is Confirmado)
- "✔ Concluir" (if status is Em Atendimento)
- "✖ Cancelar" (always available)

**Given** the admin clicks an action button
**When** the button is pressed
**Then** the request is sent to PATCH /api/bookings/:id/status
**And** the status updates on backend
**And** the card immediately reflects the new status color
**And** a toast message appears: "Status atualizado para [new_status]"

**Given** a status change is invalid (e.g., Concluído → Confirmado)
**When** the system validates
**Then** the update is rejected
**And** an error toast appears: "Transição de status inválida"

**And** NO confirmation dialogs ("tem certeza?") — trust the system

**Implementation Notes:**
- Status transitions: Solicitado → Confirmado → Em_Atendimento → Concluído (or Cancelado at any point)
- Backend validates transitions (bookingService.validateStatusTransition())
- Response: { success: true, booking: { ...updated booking object }, timestamp }
- Toast notification: `${t('status.updated')} ${newStatus}`

---

### Story 3.3: Status Color Coding & Visual Feedback

**As an** admin,
**I want** to instantly recognize the status of each booking by color,
**So that** I can scan the agenda at a glance and prioritize work.

**Acceptance Criteria:**

**Given** the admin dashboard displays bookings
**When** the admin looks at each card
**Then** the left border or background has a status-specific color:
- 🟡 Yellow (#FCD34D): Solicitado
- 🔵 Blue (#3B82F6): Confirmado
- 🟣 Purple (#8B5CF6): Em_Atendimento
- 🟢 Green (#10B981): Concluído
- ⚪ Gray (#D1D5DB): Cancelado

**Given** the admin reads a status badge
**When** looking at the card
**Then** the color is accompanied by an icon + text:
- Solicitado: ⏳ "Solicitado"
- Confirmado: ✓ "Confirmado"
- Em_Atendimento: ▶ "Em Atendimento"
- Concluído: ✔ "Concluído"
- Cancelado: ✖ "Cancelado"

**Given** a status change occurs
**When** the admin updates a booking
**Then** the card immediately shows the new color
**And** animation is smooth (200ms transition)
**And** the change is obvious but not jarring

**And** the status color is used consistently across all UI

**Implementation Notes:**
- TailwindCSS theme colors: status-requested, status-confirmed, status-in-service, status-completed, status-cancelled
- StatusBadge component handles all 5 variants
- BookingCard uses status color for left border (visual weight)
- Transitions: CSS transition on bg-color/border-color

---

### Story 3.4: Date Filter for Agenda Management

**As an** admin,
**I want** to filter bookings by date to focus on a specific day,
**So that** I can review and prepare for upcoming appointments.

**Acceptance Criteria:**

**Given** the admin dashboard is displayed
**When** the admin scrolls to top
**Then** an optional date filter appears
**With** text: "Filtrar por Data (opcional)"
**And** a date picker input
**And** button "Aplicar Filtro" or similar

**Given** the admin selects a date
**When** they apply the filter
**Then** the dashboard shows only bookings for that date
**And** bookings are sorted by time ASC
**And** a reset link "Mostrar Todos" appears

**Given** the admin has not selected a filter
**When** the dashboard loads
**Then** all bookings are shown (default)
**And** filter is non-blocking (usability secondary to defaults)

**And** the filter persists in URL query params (shareable state)

**Implementation Notes:**
- Optional filter (not required for MVP flow)
- GET /api/bookings?date=2026-04-25 (backend filters)
- Frontend manages filter state in URL: /admin?date=2026-04-25
- Reset: remove query param, show all bookings

---

## Epic 4: Conflict Prevention & Data Integrity

**Epic Goal:** Guarantee zero double-bookings through multi-layer validation (frontend, backend, database) and ensure reliable data persistence.

**Success Criteria:**
- ✅ No double-bookings possible (even under concurrency)
- ✅ Database-level constraint prevents conflicts
- ✅ Error messages clear and actionable
- ✅ Cancelled bookings immediately release slots
- ✅ All data persisted reliably with timestamps

**Dependencies:** Epic 2 (booking creation)

---

### Story 4.1: Backend Booking Validation (Conflict Detection)

**As the** system,
**I want** to check for existing bookings before creating a new one,
**So that** no two bookings can exist at the same date and time.

**Acceptance Criteria:**

**Given** a client submits a booking request
**When** the backend receives POST /api/bookings
**Then** bookingService.create() is called
**And** a SELECT query runs: `SELECT * FROM bookings WHERE date = X AND time = Y AND status != 'cancelled'`
**And** the results are checked

**Given** no existing booking found (slot is free)
**When** validation passes
**Then** INSERT is executed
**And** new booking is created with status 'solicitado'
**And** response: { success: true, data: { bookingId, date, time, status }, timestamp }

**Given** an existing booking found (slot occupied)
**When** validation fails
**Then** INSERT is NOT executed
**And** no booking is created
**And** response: { success: false, error: { code: 'SLOT_OCCUPIED', message: 'Slot already booked', suggestedAlternatives: ['15:00', '16:00'] }, timestamp }
**And** HTTP status: 409 Conflict

**And** the backend NEVER trusts frontend validation (server-side check mandatory)

**Implementation Notes:**
- bookingService.create(data, userId) method
- Query: Prisma: bookings.findFirst({ where: { date, time, status: { not: 'cancelled' } } })
- If found: throw ConflictError('SLOT_OCCUPIED')
- Error handler responds with 409 + suggestions
- Suggestions: query next available times for that date

---

### Story 4.2: Database-Level Unique Constraint

**As the** database,
**I want** to enforce at the database level that no two bookings can have the same date and time,
**So that** even if application logic fails, conflicts are impossible.

**Acceptance Criteria:**

**Given** the database schema is created
**When** Prisma migrations run
**Then** Bookings table has constraint: `@@unique([date, time])`
**And** this constraint is enforced by PostgreSQL

**Given** an attempt is made to INSERT two bookings with same date+time
**When** the second INSERT is executed
**Then** PostgreSQL rejects the INSERT
**And** a unique constraint violation error is thrown
**And** the application catches this and responds: { success: false, error: { code: 'SLOT_OCCUPIED' } }

**Given** a booking is cancelled
**When** its status = 'cancelled'
**Then** the unique constraint is NOT bypassed
**And** the slot is logically freed (checked by SELECT WHERE status != 'cancelled' in application)

**And** the constraint is INDEXED for fast lookup

**Implementation Notes:**
- Prisma schema: model Booking { ... @@unique([date, time]) }
- Migrate: `npx prisma migrate dev --name add_unique_date_time_constraint`
- This creates PRIMARY KEY or UNIQUE INDEX at database level
- Note: constraint applies regardless of status, but application logic skips 'cancelled' bookings

---

### Story 4.3: Atomic Transaction for Booking Creation

**As the** system under concurrent load,
**I want** to ensure booking creation is atomic (either fully succeeds or fully fails),
**So that** race conditions cannot create conflicts even with simultaneous requests.

**Acceptance Criteria:**

**Given** two users submit bookings simultaneously for the same slot
**When** both requests arrive within milliseconds
**Then** the booking creation is wrapped in a database transaction
**And** one request succeeds (first to acquire lock)
**And** the second request fails (lock release, conflict detected)
**And** response to second: { success: false, error: { code: 'SLOT_OCCUPIED' } }

**Given** a transaction is in progress
**When** validation fails halfway through
**Then** the entire transaction ROLLBACK
**And** no partial booking is created
**And** database is left in consistent state

**And** transactions use database-level locking to prevent race conditions

**Implementation Notes:**
- Prisma transactions: `await prisma.$transaction(async (tx) => { ... })`
- Within transaction:
  1. SELECT FOR UPDATE to lock
  2. Check if slot exists
  3. If exists: throw error (auto-rollback)
  4. If not: INSERT new booking
- This ensures serializability even under concurrent access

---

### Story 4.4: Data Persistence with Timestamps

**As a** user or admin,
**I want** each booking to have reliable creation and update timestamps,
**So that** I can track when bookings were created and modified.

**Acceptance Criteria:**

**Given** a new booking is created
**When** it is inserted into the database
**Then** it is assigned:
- `id`: unique UUID or CUID
- `created_at`: current timestamp (auto-set by database)
- `updated_at`: current timestamp (auto-set by database)

**Given** a booking is updated (status changed)
**When** the UPDATE query runs
**Then** `updated_at` is automatically updated to current time
**And** `created_at` remains unchanged

**Given** the user or admin queries a booking
**When** the booking is returned
**Then** both `created_at` and `updated_at` are included in response
**And** timestamps are in ISO 8601 format (e.g., "2026-04-25T14:30:00Z")

**And** backup processes include all timestamps for data integrity

**Implementation Notes:**
- Prisma model: `created_at DateTime @default(now())`, `updated_at DateTime @updatedAt`
- These are auto-managed by Prisma
- Responses serialize timestamps as ISO 8601
- Timestamps in UTC timezone (Z suffix)

---

## Epic 5: Security & Session Management

**Epic Goal:** Implement secure session handling, authorization controls, and protect against common attacks (CSRF, CORS, rate limiting).

**Success Criteria:**
- ✅ All communication encrypted (HTTPS)
- ✅ JWT tokens secure and properly validated
- ✅ Role-based access control enforced
- ✅ Rate limiting prevents abuse
- ✅ CORS configured properly
- ✅ Sensitive data not exposed in errors

**Dependencies:** Epic 1 (auth), Epic 2-3 (API endpoints)

---

### Story 5.1: HTTPS and Transport Security

**As a** user,
**I want** all my communication to be encrypted,
**So that** my data cannot be intercepted in transit.

**Acceptance Criteria:**

**Given** the application is deployed
**When** accessed via frontend (Vercel) or backend (Render)
**Then** HTTPS is enforced (not HTTP)
**And** all requests/responses are encrypted

**Given** a user attempts to access via HTTP
**When** they visit http://agenda-clean.com
**Then** they are redirected to https://agenda-clean.com
**And** HTTP redirect is 308 Permanent

**Given** the user transmits sensitive data (address, booking details)
**When** the data is sent over the network
**Then** it is encrypted by HTTPS
**And** no plain-text transmission occurs

**And** SSL certificates are auto-renewed (Vercel + Render handle this)

**Implementation Notes:**
- Vercel auto-enables HTTPS + auto-renews certificates
- Render requires HTTPS setup (enable in settings)
- No need for manual cert management (both services handle)

---

### Story 5.2: JWT Token Security & Validation

**As the** system,
**I want** to validate JWT tokens on every protected request,
**So that** only authenticated users can access their data.

**Acceptance Criteria:**

**Given** a user makes a request to a protected endpoint
**When** they include Authorization header: "Bearer <token>"
**Then** authMiddleware validates the token
**And** JWT signature is verified against the secret key
**And** token expiration is checked

**Given** the token is valid
**When** verification passes
**Then** request.user is populated
**And** the request proceeds to the handler

**Given** the token is invalid (expired, wrong signature)
**When** verification fails
**Then** response: { success: false, error: { code: 'UNAUTHORIZED', message: 'Invalid token' }, timestamp }
**And** HTTP status: 401 Unauthorized

**And** JWT tokens are not transmitted in plain-text responses

**Implementation Notes:**
- JWT Secret stored in environment variable (not in code)
- Middleware: `const decoded = jwt.verify(token, process.env.JWT_SECRET)`
- Payload: { userId, email, role, iat, exp }
- Expiration check: `if (decoded.exp < Date.now() / 1000) throw 'Token expired'`

---

### Story 5.3: Role-Based Authorization

**As the** system,
**I want** to enforce that clients can only see their own bookings,
**And** that admins can see all bookings,
**So that** data access is properly restricted.

**Acceptance Criteria:**

**Given** a client user requests GET /api/bookings
**When** the request is processed
**Then** the query filters: WHERE user_id = authenticated_user.id
**And** the client only sees their own bookings
**And** other clients' bookings are never returned

**Given** an admin user requests GET /api/bookings
**When** the request is processed
**Then** the query has NO user_id filter
**And** the admin sees all bookings from all clients

**Given** a client attempts to modify another client's booking
**When** they POST/PATCH to modify
**Then** the request is rejected
**And** response: { success: false, error: { code: 'FORBIDDEN', message: 'Access denied' }, timestamp }
**And** HTTP status: 403 Forbidden

**And** authorization is checked on backend (never trust frontend role claim)

**Implementation Notes:**
- authMiddleware extracts userId + role from JWT
- adminOnly() middleware checks: if (req.user.role !== 'admin') return 403
- For client resources: always filter WHERE user_id = req.user.id
- Booking update: verify ownership before allowing modification

---

### Story 5.4: Rate Limiting & CSRF Protection

**As the** system,
**I want** to prevent abuse and brute-force attacks,
**So that** the API is protected from malicious overuse.

**Acceptance Criteria:**

**Given** a user makes more than 100 requests per minute
**When** the rate limiter checks
**Then** subsequent requests are rejected
**And** response: { success: false, error: { code: 'RATE_LIMIT_EXCEEDED' }, timestamp }
**And** HTTP status: 429 Too Many Requests

**Given** the rate limit is tracked
**When** users are distinguished by IP address
**Then** each IP has its own counter
**And** window: 15 minutes (or configurable)

**Given** a POST/PATCH/DELETE request is made
**When** CSRF tokens are checked (if implemented)
**Then** the request includes CSRF token in headers
**And** server validates the token before processing

**And** CORS headers are set appropriately (Vercel frontend only)

**Implementation Notes:**
- Use: `express-rate-limit` library
- Config: `rateLimit({ windowMs: 15*60*1000, max: 100 })`
- Applies to all routes (or specific endpoints)
- CSRF: For MVP, use SameSite=Strict cookies + origin validation
- CORS: configured in Express (`cors({ origin: process.env.FRONTEND_URL })`)

---

## Epic 6: Performance, Monitoring & Deployment

**Epic Goal:** Ensure fast performance, reliability, proper monitoring, and smooth deployment to production.

**Success Criteria:**
- ✅ Initial load < 3 seconds
- ✅ API responses < 500ms
- ✅ Uptime >= 99% during testing
- ✅ Bundle optimized (<= 200KB gzipped)
- ✅ Accessibility standards met
- ✅ Error handling comprehensive

**Dependencies:** All previous epics

---

### Story 6.1: Frontend Bundle Optimization

**As a** client with slow mobile connection,
**I want** the app to load quickly,
**So that** I don't abandon the site due to slow load times.

**Acceptance Criteria:**

**Given** a user accesses the site on mobile 4G
**When** the page loads
**Then** initial bundle is <= 200KB (gzipped)
**And** page is interactive in < 3 seconds
**And** Core Web Vitals are all green (Lighthouse)

**Given** the app is built with Vite
**When** `npm run build` is run
**Then** code is minified and optimized
**And** React is built in production mode (tree-shaking, minification)
**And** unused code is removed

**And** bundle analysis shows where bytes are coming from

**Implementation Notes:**
- Vite automatically optimizes on build
- TailwindCSS: PurgeCSS removes unused styles
- Verify with: `npm run build && npx vite analyze`
- Target: < 150KB JS, < 50KB CSS

---

### Story 6.2: Accessibility Audit & Compliance

**As a** user with accessibility needs,
**I want** the app to be accessible,
**So that** I can use it regardless of disabilities.

**Acceptance Criteria:**

**Given** the app is built
**When** accessibility audit is run (Lighthouse, axe)
**Then** all issues are identified
**And** WCAG AA compliance is achieved for MVP

**Given** a user navigates with keyboard only
**When** they use Tab to move through interactive elements
**Then** all buttons, inputs, links are reachable
**And** focus indicator is visible (not hidden)

**Given** a user uses a screen reader
**When** they navigate the page
**Then** all content is announced
**And** form labels are associated with inputs
**And** semantic HTML is used (<button>, <form>, <label>)

**And** color is not the only indicator of status (icons + text also used)

**Implementation Notes:**
- shadcn/ui provides accessibility via Radix UI
- Manual checks: keyboard navigation, screen reader testing
- Lighthouse audit: run on desktop and mobile
- WCAG 2.1 Level AA minimum

---

### Story 6.3: Error Handling & User Feedback

**As a** user experiencing an error,
**I want** clear, helpful error messages,
**So that** I understand what went wrong and how to fix it.

**Acceptance Criteria:**

**Given** an error occurs (booking conflict, network error, etc.)
**When** the error is shown to the user
**Then** the message is clear and actionable
**And** NOT a generic "Error 500" message
**And** specific code provided (e.g., "SLOT_OCCUPIED", "UNAUTHORIZED")

**Given** a network request fails
**When** the user is notified
**Then** an error toast appears
**And** suggestion is provided: "Tentar novamente?" with retry button

**Given** a form has invalid input
**When** validation fails
**Then** the specific field is highlighted
**And** error message appears under the field
**And** NOT in an alert box (inline feedback)

**And** no sensitive data (passwords, tokens) is ever in error messages

**Implementation Notes:**
- Standardized error response: { success: false, error: { code, message }, timestamp }
- Frontend error boundary catches React errors
- Toast component for transient errors
- Inline validation feedback for forms

---

### Story 6.4: Deployment Pipeline & Monitoring

**As a** deployment manager,
**I want** automated deployment from Git,
**So that** new code is deployed reliably and quickly.

**Acceptance Criteria:**

**Given** a commit is pushed to main branch
**When** GitHub Actions workflow runs
**Then** tests are executed (CI)
**And** lint checks pass
**And** build succeeds

**Given** all checks pass
**When** merge to main is confirmed
**Then** frontend auto-deploys to Vercel
**And** backend auto-deploys to Render
**And** deployment completes in < 5 minutes

**Given** the app is deployed
**When** users access the site
**Then** uptime monitoring is active
**And** performance monitoring logs response times
**And** errors are logged (console + monitoring service)

**And** database backups run daily

**Implementation Notes:**
- GitHub Actions: test on push, deploy on merge to main
- Vercel: auto-connects to GitHub, deploys on push to main
- Render: webhook or manual deployment
- Monitoring: Vercel Web Analytics (free tier) + Render logs
- Database: Supabase auto-backups daily

---

## Story Status & Priority

| Epic | Story | Priority | Effort | Status |
|---|---|---|---|---|
| 1 | 1.1 | P0 (MVP) | 3d | Ready |
| 1 | 1.2 | P0 (MVP) | 2d | Ready |
| 1 | 1.3 | P0 (MVP) | 2d | Ready |
| 1 | 1.4 | P0 (MVP) | 2d | Ready |
| 1 | 1.5 | P0 (MVP) | 1d | Ready |
| 2 | 2.1 | P0 (MVP) | 3d | Ready |
| 2 | 2.2 | P0 (MVP) | 3d | Ready |
| 2 | 2.3 | P0 (MVP) | 2d | Ready |
| 2 | 2.4 | P0 (MVP) | 2d | Ready |
| 2 | 2.5 | P0 (MVP) | 2d | Ready |
| 3 | 3.1 | P0 (MVP) | 2d | Ready |
| 3 | 3.2 | P0 (MVP) | 3d | Ready |
| 3 | 3.3 | P0 (MVP) | 1d | Ready |
| 3 | 3.4 | P1 (MVP+) | 1d | Ready |
| 4 | 4.1 | P0 (MVP) | 3d | Ready |
| 4 | 4.2 | P0 (MVP) | 1d | Ready |
| 4 | 4.3 | P0 (MVP) | 2d | Ready |
| 4 | 4.4 | P0 (MVP) | 1d | Ready |
| 5 | 5.1 | P0 (MVP) | 0d | Infra |
| 5 | 5.2 | P0 (MVP) | 2d | Ready |
| 5 | 5.3 | P0 (MVP) | 2d | Ready |
| 5 | 5.4 | P1 (MVP+) | 2d | Ready |
| 6 | 6.1 | P1 (MVP+) | 1d | Ready |
| 6 | 6.2 | P1 (MVP+) | 1d | Ready |
| 6 | 6.3 | P0 (MVP) | 2d | Ready |
| 6 | 6.4 | P0 (MVP) | 1d | Ready |

---

## Sprint Allocation (MVP)

**Sprint 1 (Weeks 1-2): Foundation**
- Epic 1: All stories (authentication & setup)
- Epic 4: Stories 4.1-4.2 (conflict prevention logic)

**Sprint 2 (Weeks 3-4): Client Booking**
- Epic 2: All stories (booking form, validation, list)
- Epic 4: Stories 4.3-4.4 (transactions, timestamps)

**Sprint 3 (Weeks 5-6): Admin + Polish**
- Epic 3: Stories 3.1-3.3 (core admin dashboard + status mgmt)
- Epic 5: Stories 5.2-5.3 (JWT, authorization)
- Epic 6: Stories 6.3-6.4 (error handling, deployment)

**MVP Ready:** All P0 stories completed + tested

**Post-MVP (V2):** P1 stories (advanced filtering, real-time updates, monitoring)

---

_Epic & Story Breakdown Complete. Ready for Sprint Planning & Story Implementation._
