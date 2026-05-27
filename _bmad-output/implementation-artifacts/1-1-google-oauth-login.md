---
storyId: 1.1
epicId: 1
title: "Google OAuth Login Implementation"
status: ready-for-dev
priority: critical
complexity: medium
estimatedStoryPoints: 5
createdDate: 2026-05-27
projectName: agenda-clean
---

# Story 1.1: Google OAuth Login Implementation

## Story Statement

**As a** client or admin user,
**I want** to authenticate using my Google account,
**So that** I can access the agenda-clean system without manual registration.

---

## Acceptance Criteria

### AC1: Google OAuth Button on Login Page
**Given** the user is on the login page  
**When** the user sees the page loaded  
**Then** a prominent button "Entrar com Google" is visible  
**And** the button has a Google icon  
**And** the button is styled consistently with UX design specs  

### AC2: OAuth Redirect Flow
**Given** the user is on the login page  
**When** the user clicks "Entrar com Google"  
**Then** the browser redirects to Google OAuth consent screen  
**And** the user can authenticate with their Google account  
**And** after consent, the browser redirects back to agenda-clean

### AC3: JWT Token Issuance
**Given** the user completes OAuth flow successfully  
**When** Google returns authorization code  
**Then** backend exchanges code for token with Google  
**And** a JWT token is issued by agenda-clean backend  
**And** JWT contains: user id, email, role (client/admin), issued_at, expires_at  
**And** token is signed with RS256 (for scalability)

### AC4: Token Storage
**Given** authentication is successful  
**When** JWT token is created  
**Then** token is returned to frontend  
**And** frontend stores token in localStorage  
**And** localStorage key is: `agenda-clean-auth-token`

### AC5: Dashboard Redirect
**Given** JWT token is issued  
**When** redirect occurs  
**Then** user is redirected to appropriate dashboard  
**And** client users go to `/client` route  
**And** admin users go to `/admin` route  
**And** redirect decision is based on `role` claim in JWT

### AC6: Authentication State Persistence
**Given** user has valid JWT in localStorage  
**When** user reloads the page  
**Then** app recognizes authentication state  
**And** user is NOT redirected to login page  
**And** existing dashboard is shown  

### AC7: Error Handling - OAuth Failure
**Given** OAuth flow fails (user denies, network error, etc.)  
**When** error is returned from Google  
**Then** user is redirected back to login page  
**And** error message displayed: "Autenticação com Google falhou. Tente novamente."  
**And** error is logged (not exposed to user)

### AC8: Error Handling - Backend Token Exchange Fails
**Given** backend is unable to exchange authorization code  
**When** Google OAuth succeeds but backend exchange fails  
**Then** user sees error: "Erro no servidor. Tente novamente mais tarde."  
**And** user is redirected to login page  
**And** error is logged for debugging

---

## Technical Requirements

### Backend Implementation

#### Technologies & Libraries
- **Framework:** Express.js 4.19+ (already in package.json)
- **Authentication:** Passport.js with `passport-google-oauth20` strategy
- **JWT Handling:** `jsonwebtoken` (already in package.json)
- **Environment Variables:** `dotenv` (already in package.json)
- **Database:** Prisma ORM with PostgreSQL (already configured)
- **Language:** TypeScript 5.6+

#### Required Environment Variables
```
GOOGLE_CLIENT_ID=<get from Google Cloud Console>
GOOGLE_CLIENT_SECRET=<get from Google Cloud Console>
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback (dev) or https://agenda-clean-backend.render.com/api/auth/google/callback (prod)
JWT_SECRET=<generate strong random string>
FRONTEND_URL=http://localhost:5173 (dev) or https://agenda-clean.vercel.app (prod)
```

#### Database Schema (Prisma)
Already in `prisma/schema.prisma`:
```prisma
model User {
  id        String    @id @default(cuid())
  email     String    @unique
  name      String
  role      String    @default("client")  // "client" or "admin"
  bookings  Booking[]
  createdAt DateTime  @default(now())
}
```

#### Passport Configuration
Create `src/config/passport.ts`:
- Configure Google OAuth 2.0 strategy with GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL
- Strategy should call `User.upsert()` to handle both new and existing users (idempotent)
- Extract: email, name, photo from Google profile
- Set role: default "client" (admins configured separately)

#### JWT Middleware
Create `src/middleware/auth.ts`:
- Middleware to verify JWT tokens on protected routes
- Extract token from Authorization header: `Bearer <token>`
- Verify signature using JWT_SECRET
- Check token expiration
- Attach user object to `req.user` for downstream handlers

#### API Routes
Create `src/routes/auth.ts`:

**Route 1: GET /api/auth/google**
- Passport middleware: `passport.authenticate('google', { scope: ['profile', 'email'] })`
- Initiates Google OAuth flow

**Route 2: GET /api/auth/google/callback**
- Passport callback handler
- On success: generate JWT token, redirect to FRONTEND_URL/auth-success?token=<jwt>
- On failure: redirect to FRONTEND_URL/auth-failed

**Route 3: POST /api/auth/verify**
- Accepts JWT token in body or Authorization header
- Returns: `{ valid: true, user: { id, email, name, role } }` or error

#### Response Format (API Contracts)
All responses follow this format:
```json
{
  "success": true/false,
  "data": { ... },
  "error": { "code": "ERROR_CODE", "message": "Human readable" },
  "timestamp": "2026-05-27T14:30:00Z"
}
```

**OAuth Callback Success Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "user": { "id": "...", "email": "...", "name": "...", "role": "client" },
    "expiresIn": 86400
  },
  "timestamp": "..."
}
```

### Frontend Implementation

#### Technologies & Libraries
- **Framework:** React 18.3+ with TypeScript
- **Routing:** React Router v7
- **Context:** React Context API for auth state
- **HTTP Client:** Native Fetch API

#### Auth Context (`src/context/AuthContext.tsx`)
Create context provider to manage:
- Current user state
- JWT token
- Loading state
- Login/logout functions
- Role-based access checks

#### Login Page (`src/pages/LoginPage.tsx`)
- Simple page with Google OAuth button
- Button URL: `http://localhost:3000/api/auth/google` (dev)
- Styling: TailwindCSS + shadcn/ui Button component
- Button text: "Entrar com Google"
- Include Google icon (use react-icons or similar)

#### Auth Success Handler (`src/pages/AuthSuccess.tsx` or route handler)
- Parse query param: `?token=<jwt>`
- Store token in localStorage
- Decode JWT to extract user role
- Redirect to `/client` or `/admin` based on role

#### Protected Routes (`src/components/ProtectedRoute.tsx`)
- Wrapper component for routes requiring authentication
- Check localStorage for token
- If no token: redirect to login
- If token exists: verify it's valid, render protected component
- Handle token expiration: show "Session expired" and redirect to login

#### useAuth Hook (`src/hooks/useAuth.ts`)
- Custom hook to access auth context
- Methods: `login()`, `logout()`, `isAuthenticated()`, `getUser()`
- Automatically reads token from localStorage on app mount

### UX Requirements

**From UX Design Spec:**
- Login page should be simple, uncluttered
- Google OAuth button should be primary call-to-action
- No additional form fields (email, password)
- Loading state while OAuth is processing
- Clear error messages if OAuth fails
- Redirect should be instant upon success
- Mobile-friendly button sizing (44px+ touch target)

---

## Implementation Tasks

### Backend Tasks

- [ ] **Task 1: Setup Passport.js Google Strategy** (AC1, AC3, AC7, AC8)
  - [ ] Install `passport-google-oauth20` (already in package.json)
  - [ ] Create `src/config/passport.ts` with Google strategy configuration
  - [ ] Configure User upsert logic (idempotent)
  - [ ] Test OAuth flow locally with Google OAuth credentials

- [ ] **Task 2: Implement JWT Middleware & Token Generation** (AC3, AC4)
  - [ ] Create `src/middleware/auth.ts` for JWT verification
  - [ ] Implement JWT signing in auth controller
  - [ ] Set token expiration: 24 hours
  - [ ] Test token generation and verification

- [ ] **Task 3: Setup Auth Routes** (AC1, AC2, AC7, AC8)
  - [ ] Create `src/routes/auth.ts` with OAuth endpoints
  - [ ] Route: GET /api/auth/google (initiates flow)
  - [ ] Route: GET /api/auth/google/callback (OAuth callback)
  - [ ] Route: POST /api/auth/verify (token verification)
  - [ ] Implement error handling and logging
  - [ ] Test all routes with Postman or curl

- [ ] **Task 4: Environment Configuration** (AC1, AC2, AC3)
  - [ ] Add GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET to .env.local
  - [ ] Add JWT_SECRET, FRONTEND_URL to .env.local
  - [ ] Document all required env vars in .env.example
  - [ ] Verify dev vs prod configurations

- [ ] **Task 5: Database & Prisma** (AC3)
  - [ ] Verify User model exists in prisma/schema.prisma
  - [ ] Run migrations: `npm run prisma:migrate dev`
  - [ ] Test User.upsert() logic

### Frontend Tasks

- [ ] **Task 6: Create Auth Context & useAuth Hook** (AC4, AC6)
  - [ ] Create `src/context/AuthContext.tsx`
  - [ ] Implement: AuthProvider, useAuth hook
  - [ ] Read token from localStorage on app mount
  - [ ] Verify token validity, refresh if needed
  - [ ] Export user state and methods

- [ ] **Task 7: Build Login Page** (AC1, AC2)
  - [ ] Create `src/pages/LoginPage.tsx`
  - [ ] Add "Entrar com Google" button
  - [ ] Style with TailwindCSS + shadcn/ui
  - [ ] Add Google icon
  - [ ] Responsive design for mobile + desktop
  - [ ] Add loading state while OAuth is processing

- [ ] **Task 8: Auth Callback Handler** (AC4, AC5)
  - [ ] Create auth callback route/page
  - [ ] Parse ?token= query parameter
  - [ ] Store token in localStorage (key: `agenda-clean-auth-token`)
  - [ ] Decode JWT and extract role
  - [ ] Redirect to `/client` or `/admin` based on role

- [ ] **Task 9: Implement Protected Routes** (AC5, AC6, AC7)
  - [ ] Create `src/components/ProtectedRoute.tsx`
  - [ ] Check localStorage for token
  - [ ] If no token: redirect to login
  - [ ] If token invalid/expired: clear localStorage, redirect to login, show "Session expired"
  - [ ] Wrap client and admin routes with ProtectedRoute

- [ ] **Task 10: Error Handling & User Feedback** (AC7, AC8)
  - [ ] Toast/notification component for error messages
  - [ ] Display error if OAuth fails
  - [ ] Display error if token exchange fails
  - [ ] Log errors to console (dev) / error tracking (prod)

- [ ] **Task 11: Testing** (All ACs)
  - [ ] Manual end-to-end test: Click Google button → OAuth flow → Dashboard
  - [ ] Test token persistence: Reload page → still authenticated
  - [ ] Test error flow: Deny OAuth consent → redirected to login with error message
  - [ ] Test mobile responsiveness

---

## Project Structure & File Organization

### Backend Structure
```
backend/
├── src/
│   ├── config/
│   │   └── passport.ts              [NEW] Google OAuth strategy config
│   ├── middleware/
│   │   └── auth.ts                  [NEW] JWT verification middleware
│   ├── routes/
│   │   └── auth.ts                  [NEW] OAuth endpoints
│   ├── controllers/
│   │   └── authController.ts        [NEW] OAuth callback logic
│   ├── app.ts                       [MODIFY] Register auth routes
│   └── server.ts
├── prisma/
│   └── schema.prisma                [VERIFY] User model exists
└── .env.local                       [MODIFY] Add Google + JWT env vars
```

### Frontend Structure
```
frontend/
├── src/
│   ├── context/
│   │   └── AuthContext.tsx          [NEW] Auth state management
│   ├── pages/
│   │   ├── LoginPage.tsx            [NEW] Google OAuth button
│   │   ├── AuthSuccess.tsx          [NEW] Handle callback
│   │   ├── ClientDashboard.tsx      [MODIFY] Wrap with ProtectedRoute
│   │   └── AdminDashboard.tsx       [MODIFY] Wrap with ProtectedRoute
│   ├── hooks/
│   │   └── useAuth.ts               [NEW] Auth context hook
│   ├── components/
│   │   └── ProtectedRoute.tsx       [NEW] Route guard
│   ├── App.tsx                      [MODIFY] Add routes
│   └── main.tsx
```

---

## Developer Notes

### Architecture Decisions
- **Token Storage:** localStorage for MVP simplicity (switch to httpOnly cookies in V2 for security)
- **Token Expiration:** 24 hours (sufficient for MVP, refresh token in V2)
- **User Role:** Default "client", admins manually configured in database
- **OAuth Scope:** profile + email only (minimal permissions)
- **Error Logging:** Console in dev, external service (Sentry/LogRocket) in prod

### Known Patterns
- All API responses use structured format: `{ success, data, error, timestamp }`
- All protected routes check for valid JWT before proceeding
- Middleware stacks: authentication → authorization → business logic
- Frontend reads token on app mount to restore session

### Potential Pitfalls to Avoid
- ❌ Don't store token in state only (won't persist on reload) — use localStorage + context
- ❌ Don't forget to handle token expiration (redirect to login)
- ❌ Don't expose JWT_SECRET in frontend code or git history
- ❌ Don't skip error handling for OAuth failures (user needs clear feedback)
- ❌ Don't forget CORS configuration for OAuth callback (backend must accept frontend origin)

### Testing Strategy
1. **Manual E2E:** Click Google button → consent → redirected to dashboard
2. **Token Verification:** Decode JWT and verify claims (id, email, name, role)
3. **Persistence:** Close browser, reopen → still logged in
4. **Error Cases:** Deny OAuth → error message, expired token → redirect to login
5. **Mobile:** Test on iOS Safari and Android Chrome (button sizing, redirect behavior)

### Performance Considerations
- OAuth callback should complete in < 1 second (includes Google round-trip)
- Token verification should be < 50ms (local JWT verification)
- No database queries in critical path except first-time user creation

---

## References

**Source Documents:**
- [PRD - Authentication Requirements](../_bmad-output/planning-artifacts/prd.md#user-management)
- [Epic 1 - Authentication & User Management](../_bmad-output/planning-artifacts/epics-and-stories.md#epic-1-authentication--user-management)
- [Architecture - Authentication & OAuth](../_bmad-output/planning-artifacts/architecture.md#authentication)
- [UX Design - Login Page](../_bmad-output/planning-artifacts/ux-design-specification.md#login-page)

**External References:**
- [Passport.js Google OAuth Documentation](http://www.passportjs.org/docs/google/)
- [jsonwebtoken npm package](https://www.npmjs.com/package/jsonwebtoken)
- [React Router Protected Routes Pattern](https://reactrouter.com/)
- [React Context API](https://react.dev/reference/react/useContext)
- [Google OAuth 2.0 Flow](https://developers.google.com/identity/protocols/oauth2)

---

## Dev Agent Record

### Agent Details
- **Model Used:** Claude Haiku 4.5
- **Created:** 2026-05-27
- **Updated:** 2026-05-27

### Implementation Checklist
- [ ] Backend OAuth setup complete
- [ ] JWT middleware working
- [ ] Auth routes functional
- [ ] Frontend Auth context created
- [ ] Login page built
- [ ] Protected routes working
- [ ] Error handling comprehensive
- [ ] E2E testing passed
- [ ] Responsive design verified
- [ ] Environment variables configured

### Files Created/Modified
- `backend/src/config/passport.ts` — NEW
- `backend/src/middleware/auth.ts` — NEW
- `backend/src/routes/auth.ts` — NEW
- `backend/src/controllers/authController.ts` — NEW
- `frontend/src/context/AuthContext.tsx` — NEW
- `frontend/src/pages/LoginPage.tsx` — NEW
- `frontend/src/pages/AuthSuccess.tsx` — NEW
- `frontend/src/hooks/useAuth.ts` — NEW
- `frontend/src/components/ProtectedRoute.tsx` — NEW
- `backend/.env.local` — MODIFIED (add Google + JWT env vars)
- `frontend/src/App.tsx` — MODIFIED (add auth routes)
- `backend/src/app.ts` — MODIFIED (register auth routes)

### Completion Status
**Status:** Ready for dev-story skill  
**Next Step:** Invoke bmad-dev-story with this story file

---
