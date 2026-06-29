# Manus Dependency Audit - Schrool Platform

## Executive Summary
This document identifies ALL Manus dependencies in the codebase that must be removed or replaced to achieve complete autonomy.

---

## CRITICAL DEPENDENCIES (Must Remove)

### 1. **Manus OAuth System** 
**Files:** `server/_core/oauth.ts`, `server/_core/sdk.ts`, `server/_core/types/manusTypes.ts`

**What it does:**
- Handles user authentication via Manus OAuth
- Creates session tokens using Manus SDK
- Stores `openId` (Manus user identifier)

**Current flow:**
1. User clicks "Login with Manus"
2. Redirected to Manus OAuth portal
3. Manus returns `code` and `state`
4. Backend exchanges for access token
5. Backend gets user info via Manus SDK
6. Creates session token using Manus SDK

**Replacement needed:**
- Email/password authentication
- JWT token system
- Database-based user management

---

### 2. **Manus SDK** 
**Files:** `server/_core/sdk.ts`

**Dependencies:**
- `OAuthService` - Manus OAuth
- `LLMService` - Manus LLM API
- `NotificationService` - Manus notifications
- `DataApiService` - Manus data API

**Replacement needed:**
- Remove SDK entirely
- Replace with direct implementations

---

### 3. **Manus Environment Variables**
**Current env vars that are Manus-specific:**
- `OAUTH_SERVER_URL` - Manus OAuth server
- `VITE_OAUTH_PORTAL_URL` - Manus login portal
- `VITE_APP_ID` - Manus application ID
- `OWNER_OPEN_ID` - Manus user ID
- `OWNER_NAME` - Manus user name
- `BUILT_IN_FORGE_API_URL` - Manus API
- `BUILT_IN_FORGE_API_KEY` - Manus API key
- `VITE_FRONTEND_FORGE_API_KEY` - Manus frontend key
- `VITE_FRONTEND_FORGE_API_URL` - Manus frontend API

**Keep (not Manus-specific):**
- `DATABASE_URL` - Database connection
- `JWT_SECRET` - JWT signing key
- `BREVO_API_KEY` - Brevo email service
- `STRIPE_*` - Stripe payment keys
- `VITE_ANALYTICS_*` - Analytics keys

---

## SECONDARY DEPENDENCIES (Can Keep or Replace)

### 4. **LLM Integration**
**Files:** `server/_core/llm.ts`

**Current:** Uses Manus Forge API for LLM
**Status:** Optional - can keep for now or replace with OpenAI

---

### 5. **Notification System**
**Files:** `server/_core/notification.ts`

**Current:** Uses Manus notification service
**Status:** Can replace with Brevo email notifications

---

### 6. **Storage System**
**Files:** `server/storage.ts`, `server/_core/storage.ts`

**Current:** Uses Manus S3 storage
**Status:** Can replace with AWS S3 or keep if needed

---

## FILES TO MODIFY

### Backend (Server)
- [ ] `server/_core/oauth.ts` - REMOVE entirely
- [ ] `server/_core/sdk.ts` - REMOVE entirely
- [ ] `server/_core/types/manusTypes.ts` - REMOVE entirely
- [ ] `server/_core/index.ts` - Remove OAuth route registration
- [ ] `server/_core/context.ts` - Update context to use JWT instead of Manus session
- [ ] `server/_core/env.ts` - Remove Manus env vars
- [ ] `server/auth.logout.test.ts` - Update tests
- [ ] `server/lessons.test.ts` - Update tests
- [ ] `server/admin.enhancements.test.ts` - Update tests
- [ ] `server/emailService.ts` - Update magic link URL
- [ ] `server/routes/magicLink.ts` - Update to use JWT instead of SDK
- [ ] `server/routers/enrollmentNew.ts` - Update base URL

### Frontend (Client)
- [ ] `client/src/_core/hooks/useAuth.ts` - Update auth hook
- [ ] `client/src/const.ts` - Remove GitHub OAuth, update login flow
- [ ] `client/src/App.tsx` - Update login/logout UI
- [ ] `client/src/pages/Home.tsx` - Update login button

### Configuration
- [ ] `package.json` - Remove Manus-specific dependencies
- [ ] `.env.example` - Update environment variables
- [ ] `vite.config.ts` - Remove Manus-specific config

---

## NEW IMPLEMENTATION REQUIRED

### 1. **Independent Authentication System**
- Email/password registration
- Email verification
- Password reset
- JWT token generation and validation
- Session management

### 2. **Database Schema Updates**
- Remove `openId` field (Manus user ID)
- Add `password_hash` field
- Add `email_verified` field
- Add `verification_token` field
- Add `password_reset_token` field

### 3. **New API Endpoints**
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/verify-email` - Email verification
- `POST /auth/forgot-password` - Password reset request
- `POST /auth/reset-password` - Password reset
- `GET /auth/me` - Get current user

### 4. **Email Templates**
- Welcome email with verification link
- Password reset email
- Login confirmation email

---

## IMPLEMENTATION PLAN

### Phase 1: Database & Schema (1 hour)
- [ ] Update Drizzle schema
- [ ] Create migration
- [ ] Add password hashing library (bcrypt)

### Phase 2: Authentication Service (2 hours)
- [ ] Create auth service with email/password logic
- [ ] Implement JWT token generation
- [ ] Implement password hashing
- [ ] Create email verification system

### Phase 3: API Endpoints (1.5 hours)
- [ ] Create auth routes
- [ ] Implement registration endpoint
- [ ] Implement login endpoint
- [ ] Implement email verification
- [ ] Implement password reset

### Phase 4: Context & Middleware (1 hour)
- [ ] Update context to use JWT
- [ ] Update middleware to validate JWT
- [ ] Update protectedProcedure

### Phase 5: Frontend Updates (1.5 hours)
- [ ] Create login page
- [ ] Create registration page
- [ ] Update auth hook
- [ ] Update App.tsx routing

### Phase 6: Testing (1 hour)
- [ ] Test registration flow
- [ ] Test login flow
- [ ] Test email verification
- [ ] Test password reset

### Phase 7: Heroku Deployment (1 hour)
- [ ] Create Procfile
- [ ] Create Heroku configuration
- [ ] Set environment variables
- [ ] Deploy and test

---

## ESTIMATED TOTAL TIME
**8-10 hours of focused work**

---

## VERIFICATION CHECKLIST

After implementation, verify:
- [ ] No imports from `server/_core/sdk.ts`
- [ ] No imports from `server/_core/oauth.ts`
- [ ] No references to `openId` in user-facing code
- [ ] No Manus environment variables used
- [ ] All tests pass with new auth system
- [ ] Login/logout works without Manus
- [ ] Email verification works
- [ ] Password reset works
- [ ] JWT tokens are properly validated
- [ ] Session management works correctly

---

## NOTES

- This is a COMPLETE REWRITE of the authentication system
- All existing user data will need migration
- The system will be 100% independent of Manus
- Ready for deployment to any infrastructure (Heroku, AWS, etc.)
