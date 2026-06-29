# Heroku Deployment Test Checklist

## Pre-Deployment Testing
- [ ] Test production build locally
- [ ] Verify build produces correct output files
- [ ] Check for any build errors or warnings

## Heroku Setup
- [ ] Create Heroku app: `heroku create schrool-platform`
- [ ] Add MySQL addon: `heroku addons:create jawsdb:kitefin`
- [ ] Verify DATABASE_URL is set

## Environment Variables
- [ ] Set GITHUB_CLIENT_ID
- [ ] Set GITHUB_CLIENT_SECRET
- [ ] Set GITHUB_CALLBACK_URL
- [ ] Set JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Verify all env vars with `heroku config`

## Deployment
- [ ] Initialize git repository
- [ ] Add Heroku remote
- [ ] Commit all changes
- [ ] Push to Heroku: `git push heroku main`
- [ ] Monitor build logs for errors

## Database Setup
- [ ] Run migrations: `heroku run pnpm db:push`
- [ ] Verify tables created successfully

## Testing
- [ ] Open app: `heroku open`
- [ ] Verify login page shows GitHub branding
- [ ] Verify NO Manus badge appears
- [ ] Test GitHub OAuth login flow
- [ ] Verify session persists
- [ ] Test dashboard access
- [ ] Check Heroku logs for errors

## Success Criteria
- [ ] App accessible at schrool-platform.herokuapp.com
- [ ] Zero Manus branding visible
- [ ] GitHub OAuth works end-to-end
- [ ] All dashboards load correctly
- [ ] No errors in logs
