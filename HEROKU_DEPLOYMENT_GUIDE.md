# SCHROOL Platform - Heroku Deployment Guide

## Prerequisites

1. **Heroku Account**: apidial@gmail.com (existing account)
2. **GitHub OAuth App**: Already created with credentials
   - Client ID: `Ov23lieIR2vQDLT0FGno`
   - Client Secret: `c1843a5003a12a24e801e775b1ce27d01606dbfb`
   - Callback URL: `https://schrool-platform.herokuapp.com/api/oauth/callback`
3. **Heroku CLI**: Install from https://devcenter.heroku.com/articles/heroku-cli

## Step 1: Create Heroku App

```bash
# Login to Heroku
heroku login

# Create new app
heroku create schrool-platform

# Verify app was created
heroku apps:info schrool-platform
```

**Expected Output:**
- App URL: `https://schrool-platform.herokuapp.com`
- Git URL: `https://git.heroku.com/schrool-platform.git`

## Step 2: Add MySQL Database

Choose ONE of these MySQL addons (both have free tiers):

### Option A: JawsDB MySQL (Recommended)
```bash
heroku addons:create jawsdb:kitefin -a schrool-platform
```

### Option B: ClearDB MySQL
```bash
heroku addons:create cleardb:ignite -a schrool-platform
```

**Verify database was added:**
```bash
heroku config:get DATABASE_URL -a schrool-platform
```

This should output a MySQL connection string like:
```
mysql://username:password@hostname:3306/database_name
```

## Step 3: Set Environment Variables

```bash
# GitHub OAuth credentials
heroku config:set GITHUB_CLIENT_ID=Ov23lieIR2vQDLT0FGno -a schrool-platform
heroku config:set GITHUB_CLIENT_SECRET=c1843a5003a12a24e801e775b1ce27d01606dbfb -a schrool-platform
heroku config:set GITHUB_CALLBACK_URL=https://schrool-platform.herokuapp.com/api/oauth/callback -a schrool-platform

# JWT Secret (generate a secure random string)
heroku config:set JWT_SECRET=$(openssl rand -base64 32) -a schrool-platform

# Node environment
heroku config:set NODE_ENV=production -a schrool-platform

# Verify all environment variables
heroku config -a schrool-platform
```

**Expected environment variables:**
- `DATABASE_URL` (automatically set by MySQL addon)
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`
- `GITHUB_CALLBACK_URL`
- `JWT_SECRET`
- `NODE_ENV`

## Step 4: Initialize Git Repository (if not already done)

```bash
cd /path/to/schrool-platform

# Initialize git if needed
git init

# Add Heroku remote
heroku git:remote -a schrool-platform

# Verify remote was added
git remote -v
```

## Step 5: Deploy to Heroku

```bash
# Add all files
git add .

# Commit changes
git commit -m "Initial deployment with GitHub OAuth"

# Push to Heroku (this triggers the build and deployment)
git push heroku main
```

**If your branch is named 'master' instead of 'main':**
```bash
git push heroku master
```

**Build Process:**
Heroku will automatically:
1. Install dependencies (`pnpm install`)
2. Run build script (`pnpm run build`)
3. Start the app using Procfile (`node dist/index.js`)

## Step 6: Run Database Migrations

```bash
# Connect to Heroku app and run migrations
heroku run pnpm db:push -a schrool-platform
```

This will:
1. Generate migration files from `drizzle/schema.ts`
2. Apply migrations to the Heroku MySQL database
3. Create all necessary tables (users, lessons, enrollments, etc.)

## Step 7: Verify Deployment

```bash
# Open the app in browser
heroku open -a schrool-platform

# View logs
heroku logs --tail -a schrool-platform
```

**Test the following:**
1. Navigate to `/login` - should see "Secure authentication powered by GitHub"
2. Click "Login as Student" - should redirect to GitHub OAuth
3. Complete GitHub OAuth flow - should redirect back and create session
4. Dashboard should load with user data

## Step 8: Verify Zero Manus Branding

**Checklist:**
- [ ] Login page shows "Secure authentication powered by GitHub"
- [ ] No "Manus" text visible anywhere
- [ ] GitHub OAuth login flow works
- [ ] Session persists across page refreshes
- [ ] All 4 dashboards load correctly (Student, Parent, Teacher, Admin)

## Troubleshooting

### Build Fails
```bash
# Check build logs
heroku logs --tail -a schrool-platform

# Common issues:
# - Missing dependencies: Check package.json
# - TypeScript errors: Run `pnpm check` locally first
# - Build script fails: Test `pnpm build` locally
```

### Database Connection Fails
```bash
# Verify DATABASE_URL is set
heroku config:get DATABASE_URL -a schrool-platform

# Test database connection
heroku run node -e "console.log(process.env.DATABASE_URL)" -a schrool-platform
```

### OAuth Callback Fails
```bash
# Verify GitHub OAuth callback URL matches Heroku app URL
# Should be: https://schrool-platform.herokuapp.com/api/oauth/callback

# Check GitHub OAuth app settings at:
# https://github.com/settings/developers
```

### App Crashes on Startup
```bash
# View crash logs
heroku logs --tail -a schrool-platform

# Restart app
heroku restart -a schrool-platform

# Check dyno status
heroku ps -a schrool-platform
```

## Post-Deployment Tasks

### 1. Set Up Custom Domain (Optional)
```bash
heroku domains:add www.schrool.com -a schrool-platform
```

### 2. Enable SSL (Automatic with Heroku)
Heroku automatically provides SSL certificates for all apps.

### 3. Monitor Application
```bash
# View metrics
heroku metrics -a schrool-platform

# View logs
heroku logs --tail -a schrool-platform
```

### 4. Scale Dynos (if needed)
```bash
# Check current dyno status
heroku ps -a schrool-platform

# Scale up (costs money)
heroku ps:scale web=2 -a schrool-platform
```

## Important Notes

1. **Free Tier Limitations:**
   - App sleeps after 30 minutes of inactivity
   - 550-1000 free dyno hours per month
   - Database storage limits (5MB for ClearDB, 5MB for JawsDB free tier)

2. **Database Backups:**
   - Free tier does NOT include automatic backups
   - Consider upgrading to paid tier for production use

3. **Environment Variables:**
   - Never commit `.env` files to git
   - Always use `heroku config:set` to manage secrets

4. **GitHub OAuth:**
   - Callback URL must exactly match Heroku app URL
   - Update GitHub OAuth app if you change Heroku app name

## Success Criteria

✅ App accessible at https://schrool-platform.herokuapp.com
✅ Login page shows GitHub branding (no Manus references)
✅ GitHub OAuth login works end-to-end
✅ Users can access all 4 dashboards
✅ Database tables created and accessible
✅ No errors in Heroku logs

## Support

If deployment fails, check:
1. Heroku logs: `heroku logs --tail -a schrool-platform`
2. Build logs: Look for errors during `git push heroku main`
3. Environment variables: `heroku config -a schrool-platform`
4. Database connection: `heroku run node -e "console.log(process.env.DATABASE_URL)" -a schrool-platform`
