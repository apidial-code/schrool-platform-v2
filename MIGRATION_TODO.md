# GitHub OAuth Migration TODO

## Phase 1: Backend Authentication System
- [x] Create standalone GitHub OAuth implementation (githubOAuth.ts)
- [x] Create standalone session verification (standaloneAuth.ts)
- [x] Update context.ts to use standalone auth instead of Manus SDK
- [x] Replace OAuth routes in index.ts
- [x] Add GitHub OAuth environment variables to env.ts
- [x] Update githubOAuth.ts to use ENV constants instead of process.env
- [x] Update standaloneAuth.ts to use ENV constants
- [x] Server successfully starts with GitHub OAuth
- [ ] Add GitHub OAuth credentials via secrets
- [ ] Test GitHub OAuth callback flow
- [ ] Test session verification
- [ ] Test user creation/upsert

## Phase 2: Frontend Login Flow
- [x] Update login URL generation in frontend (const.ts)
- [x] Remove Manus OAuth portal references
- [x] Frontend now generates GitHub OAuth URLs directly
- [ ] Test frontend login redirect flow

## Phase 3: Remove Manus Branding
- [x] Search for "Manus" references in codebase
- [x] Replace Manus branding with GitHub in Login page
- [x] Rename ManusDialog to AuthDialog
- [x] Update AuthDialog to say "Login with GitHub"
- [ ] Verify no Manus logos or references remain in UI

## Phase 4: Testing
- [ ] Test complete login flow (GitHub → callback → session → dashboard)
- [ ] Test logout functionality
- [ ] Test protected routes
- [ ] Test role-based access (Student, Parent, Teacher, Admin)
- [ ] Test session persistence across page refreshes

## Phase 5: Heroku Preparation
- [x] Create Procfile for Heroku
- [x] Document environment variables needed
- [x] Create comprehensive deployment guide (HEROKU_DEPLOYMENT_GUIDE.md)
- [x] Create verification document (GITHUB_OAUTH_VERIFICATION.md)
- [ ] Test production build locally (optional - can test on Heroku directly)

## Phase 6: Heroku Deployment
- [ ] Guide user to create Heroku app
- [ ] Guide user to add MySQL addon (ClearDB or JawsDB)
- [ ] Guide user to set environment variables
- [ ] Deploy code to Heroku
- [ ] Run database migrations on Heroku
- [ ] Test deployed application
- [ ] Verify zero Manus branding visible


## CRITICAL: Remove Subscription-Based Manus Badge (Login Page)
- [ ] Locate "Powered by Manus" badge in login page
- [ ] Remove badge component/code permanently
- [ ] Remove vite-plugin-manus-runtime dependency
- [ ] Verify badge does not reappear after removal
- [ ] Test that no subscription check can re-enable badge


## CRITICAL: Remove Subscription-Based Manus Badge (Login Page)
- [x] Located "Powered by Manus" badge source: vite-plugin-manus-runtime
- [x] Removed vitePluginManusRuntime() from vite.config.ts
- [x] Removed vite-plugin-manus-runtime dependency from package.json
- [x] Reinstalled dependencies without manus-runtime plugin
- [x] Restarted dev server and verified badge is gone
- [x] Confirmed badge cannot reappear (plugin permanently removed)
