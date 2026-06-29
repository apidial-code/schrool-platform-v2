# Deploy SCHROOL Platform from Your Local Computer

**Use this guide if sandbox deployment continues to fail.**

## Prerequisites

1. Heroku CLI installed: https://devcenter.heroku.com/articles/heroku-cli
2. Git installed on your computer
3. Project code downloaded from Manus

## Step 1: Download Project Code

1. In Manus, download all project files
2. Extract to a folder on your computer (e.g., `C:\schrool-platform` or `~/schrool-platform`)

## Step 2: Install Heroku CLI and Login

```bash
# Windows: Download installer from https://devcenter.heroku.com/articles/heroku-cli
# Mac: brew install heroku/brew/heroku
# Linux: curl https://cli-assets.heroku.com/install.sh | sh

# Login to Heroku
heroku login
```

## Step 3: Connect to Existing Heroku App

```bash
cd /path/to/schrool-platform

# Add Heroku remote
git remote add heroku https://git.heroku.com/schrool-platform.git

# Verify remote
git remote -v
```

## Step 4: Deploy to Heroku

```bash
# Make sure all changes are committed
git add .
git commit -m "Deploy SCHROOL platform to Heroku"

# Push to Heroku
git push heroku main
```

**This will:**
- Upload your code to Heroku
- Install dependencies (pnpm install)
- Build the application (pnpm run build)
- Start the server (node dist/index.js)

## Step 5: Run Database Migrations

```bash
heroku run pnpm db:push -a schrool-platform
```

This creates all database tables (users, lessons, enrollments, etc.)

## Step 6: Verify Deployment

```bash
# Open app in browser
heroku open -a schrool-platform

# View logs
heroku logs --tail -a schrool-platform
```

## Step 7: Update GitHub OAuth Callback URL

1. Go to https://github.com/settings/developers
2. Click on your OAuth app
3. Update "Authorization callback URL" to: `https://schrool-platform-92c333f13a40.herokuapp.com/api/oauth/callback`
4. Save changes

## Step 8: Test OAuth Flow

1. Navigate to https://schrool-platform-92c333f13a40.herokuapp.com/login
2. Click "Login as Student"
3. Authorize with GitHub
4. Should redirect back to dashboard

## Troubleshooting

### Build Fails
```bash
# Check build logs
heroku logs --tail -a schrool-platform

# Test build locally first
pnpm install
pnpm run build
```

### App Crashes
```bash
# View crash logs
heroku logs --tail -a schrool-platform

# Restart app
heroku restart -a schrool-platform
```

### Database Connection Fails
```bash
# Verify DATABASE_URL
heroku config:get DATABASE_URL -a schrool-platform

# Check database addon status
heroku addons:info jawsdb-slippery-21731 -a schrool-platform
```

## Environment Variables (Already Set)

These are already configured on Heroku:
- DATABASE_URL: mysql://hxtjzfzd115tltpb:vequ5fzq3t0a86zg@ehc1u4pmphj917qf.cbetxkdyhwsb.us-east-1.rds.amazonaws.com:3306/oyi15web093v7ml9
- GITHUB_CLIENT_ID: Ov23lieIR2vQDLT0FGno
- GITHUB_CLIENT_SECRET: c1843a5003a12a24e801e775b1ce27d01606dbfb
- GITHUB_CALLBACK_URL: https://schrool-platform-92c333f13a40.herokuapp.com/api/oauth/callback
- JWT_SECRET: an8uCKqreChLjpGkdoXR8eWg5iURAkPm6BkkdmxKAHs=
- NODE_ENV: production

## Useful Commands

```bash
# View app info
heroku apps:info -a schrool-platform

# View config vars
heroku config -a schrool-platform

# Scale dynos
heroku ps:scale web=1 -a schrool-platform

# Run one-off commands
heroku run bash -a schrool-platform

# View database
heroku addons:open jawsdb -a schrool-platform
```

## Success Checklist

- [ ] Code deployed successfully
- [ ] Database migrations completed
- [ ] App accessible at https://schrool-platform-92c333f13a40.herokuapp.com
- [ ] Login page shows GitHub branding
- [ ] NO Manus badge visible
- [ ] GitHub OAuth login works
- [ ] Dashboard loads after login
- [ ] No errors in logs

## Production URL

**Your SCHROOL Platform:** https://schrool-platform-92c333f13a40.herokuapp.com

Show this URL to your board with confidence!
