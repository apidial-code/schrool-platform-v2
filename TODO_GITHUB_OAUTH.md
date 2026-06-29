# GitHub OAuth Migration - URGENT

## Priority: CRITICAL (Board Credibility Issue)

### Phase 1: GitHub OAuth Setup
- [ ] Create GitHub OAuth App at https://github.com/settings/developers
- [ ] Get Client ID and Client Secret
- [ ] Configure callback URL for Heroku deployment
- [ ] Document OAuth app settings

### Phase 2: Code Migration
- [ ] Replace Manus OAuth with GitHub OAuth in server/_core/auth.ts
- [ ] Update OAuth callback route
- [ ] Update login URL generation
- [ ] Remove Manus OAuth dependencies
- [ ] Update environment variables (GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET)
- [ ] Test locally

### Phase 3: Heroku Deployment Setup
- [ ] Create Heroku app
- [ ] Configure MySQL database on Heroku (ClearDB or JawsDB)
- [ ] Set environment variables on Heroku
- [ ] Configure buildpacks (Node.js)
- [ ] Set up GitHub integration for auto-deploy

### Phase 4: Deploy & Test
- [ ] Deploy to Heroku
- [ ] Test GitHub OAuth login flow
- [ ] Verify database connectivity
- [ ] Test all core features
- [ ] Provide URL to General for board presentation

## Success Criteria
✅ No Manus branding on login page
✅ Professional GitHub OAuth login
✅ Deployed on Heroku (enterprise platform)
✅ General can confidently present to board
