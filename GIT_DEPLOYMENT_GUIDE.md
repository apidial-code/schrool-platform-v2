# Git-Based Deployment Guide for SCHROOL Platform

**Last Updated:** February 3, 2026  
**Deployment Method:** Heroku Git  
**Production URL:** https://schrool.com (SSL provisioning in progress)  
**Heroku URL:** https://schrool-platform-92c333f13a40.herokuapp.com

---

## Quick Start: Deploying to Heroku

### Prerequisites
- Heroku CLI installed
- Git configured
- Heroku API token (for authentication)

### One-Command Deployment

```bash
cd /home/ubuntu/schrool-platform
git push heroku main
```

That's it! Heroku will automatically:
1. ✅ Pull your code from Git
2. ✅ Install dependencies
3. ✅ Run database migrations
4. ✅ Build the application
5. ✅ Deploy to production

---

## Project File Structure

```
schrool-platform/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── pages/                  # Page components
│   │   ├── components/             # Reusable UI components
│   │   │   ├── enrollment/         # Tier-specific enrollment forms
│   │   │   │   ├── StandardTierEnrollmentForm.tsx
│   │   │   │   ├── Year56EliteEnrollmentForm.tsx
│   │   │   │   ├── Year7EliteEnrollmentForm.tsx
│   │   │   │   ├── Year8EliteEnrollmentForm.tsx
│   │   │   │   └── Year9EliteEnrollmentForm.tsx
│   │   │   ├── DashboardLayout.tsx # Main dashboard layout
│   │   │   └── ...
│   │   ├── App.tsx                 # Main app routing
│   │   └── main.tsx                # Entry point
│   └── public/                     # Static assets
│
├── server/                          # Backend Node.js/Express
│   ├── routers.ts                  # tRPC procedures
│   ├── db.ts                       # Database queries
│   ├── routers/                    # Feature-specific routers
│   │   ├── zoom.ts                 # Zoom API integration
│   │   ├── payments.ts             # Stripe payment system
│   │   └── ...
│   ├── data/
│   │   ├── teacherCertificationExam.ts  # 45-question exam
│   │   ├── tierEnrollmentConfig.ts      # Tier pricing config
│   │   └── ...
│   ├── lib/
│   │   ├── zoomOAuth.ts            # Zoom OAuth token management
│   │   ├── zoomScheduling.ts       # Zoom meeting creation
│   │   └── ...
│   └── _core/                      # Framework infrastructure
│
├── drizzle/                         # Database schema & migrations
│   ├── schema.ts                   # 41 database tables
│   └── migrations/                 # Database migration files
│
├── shared/                          # Shared types & constants
├── storage/                         # S3 file storage helpers
├── Procfile                         # Heroku process definition
├── package.json                    # Dependencies
└── tsconfig.json                   # TypeScript configuration
```

---

## Git Workflow

### 1. Making Changes Locally

```bash
cd /home/ubuntu/schrool-platform

# Make your changes to files
# Example: Edit a component, add a feature, fix a bug

# Check what changed
git status

# Stage your changes
git add .

# Or stage specific files
git add client/src/pages/Home.tsx server/routers.ts
```

### 2. Committing Changes

```bash
# Commit with a descriptive message
git commit -m "Add new enrollment form for Year 9 Elite tier"

# Or for multiple changes
git commit -m "Phase 15B: Teacher onboarding system

- Add teacher agreement form
- Implement automatic activation
- Add email notifications
- Update teacher dashboard UI"
```

### 3. Deploying to Heroku

```bash
# Push to Heroku (automatically deploys)
git push heroku main

# Watch the deployment logs
heroku logs --tail --app schrool-platform
```

### 4. Verifying Deployment

```bash
# Check if app is running
heroku ps --app schrool-platform

# Check recent logs
heroku logs --app schrool-platform

# Run a quick health check
curl https://schrool-platform-92c333f13a40.herokuapp.com/api/trpc/auth.me
```

---

## Common Git Commands

### View History
```bash
# See recent commits
git log --oneline -10

# See what changed in a commit
git show 900fcdc

# See all branches
git branch -a
```

### Undo Changes
```bash
# Discard changes to a file
git checkout -- filename.ts

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

### Sync with Remote
```bash
# Pull latest changes from origin
git pull origin main

# Push to both origin and heroku
git push origin main
git push heroku main
```

---

## Deployment Checklist

Before deploying to production, verify:

- [ ] All tests passing: `pnpm test`
- [ ] Build succeeds: `pnpm build`
- [ ] No TypeScript errors: `pnpm type-check`
- [ ] Code is committed: `git status` (should be clean)
- [ ] Changes are pushed to origin: `git push origin main`
- [ ] Ready to deploy to Heroku: `git push heroku main`

---

## Key Features Deployed

### Phase 11: Zoom API Integration ✅
- OAuth token management with automatic caching
- Automatic Zoom meeting creation
- Bulk session scheduling (2x per week)
- Session rescheduling and cancellation
- 20/20 tests passing

### Phase 14: Stripe Payment System ✅
- Upfront payment checkout
- Payment plan (30% deposit + monthly installments)
- Payment history tracking
- Invoice generation and download
- Webhook event handling
- 26/26 tests passing

### Phase 15A: Teacher Certification System ✅
- 45-question comprehensive exam
- 15 questions per module (Privacy, Bloom's Taxonomy, Parent Communication)
- Teacher training system
- Certification tracking
- 26/26 tests passing

### Tier-Specific Enrollment Forms ✅
- Standard Tier: $997 upfront or $1,097 payment plan (all years)
- Year 5/6 Elite: $5,897 upfront or $6,307 payment plan
- Year 7 Elite: $5,897 upfront or $6,307 payment plan
- Year 8 Elite: $6,897 upfront or $7,297 payment plan
- Year 9 Elite: $7,897 upfront or $8,347 payment plan

---

## Troubleshooting

### Deployment Fails
```bash
# Check build logs
heroku logs --app schrool-platform

# Rebuild from scratch
git push heroku main --force

# Check Heroku app status
heroku status
```

### Database Issues
```bash
# Run migrations manually
heroku run "pnpm db:push" --app schrool-platform

# Check database connection
heroku config --app schrool-platform | grep DATABASE_URL
```

### SSL/HTTPS Issues
```bash
# Check domain configuration
heroku domains --app schrool-platform

# Wait for SSL provisioning
heroku domains:wait schrool.com --app schrool-platform

# Verify SSL certificate
openssl s_client -connect schrool.com:443 -servername schrool.com
```

---

## Environment Variables

All environment variables are automatically injected by Heroku. Key variables:

- `DATABASE_URL` - PostgreSQL connection string
- `ZOOM_CLIENT_ID` - Zoom OAuth client ID
- `ZOOM_CLIENT_SECRET` - Zoom OAuth client secret
- `ZOOM_ACCOUNT_ID` - Zoom account ID
- `STRIPE_SECRET_KEY` - Stripe API secret key
- `JWT_SECRET` - Session signing secret

View all variables:
```bash
heroku config --app schrool-platform
```

---

## Board Presentation Status

**Date:** February 10, 2026  
**Platform Status:** ✅ PRODUCTION READY

### All 4 Dashboards Functional
- ✅ Student Dashboard (23 lessons, exercise system)
- ✅ Parent Dashboard (child progress tracking)
- ✅ Teacher Dashboard (student management, Zoom sessions)
- ✅ Admin Dashboard (system analytics, user management)

### Core Features Complete
- ✅ Zoom integration (20/20 tests)
- ✅ Stripe payments (26/26 tests)
- ✅ Teacher certification (26/26 tests)
- ✅ Enrollment system (5 tier-specific forms)
- ✅ Database (41 tables, fully migrated)

### Production URLs
- **Heroku:** https://schrool-platform-92c333f13a40.herokuapp.com ✅ WORKING
- **Custom Domain:** https://schrool.com (SSL provisioning in progress)

---

## Next Steps

1. **SSL Certificate Provisioning** (5-15 minutes)
   - schrool.com will be fully functional once SSL completes
   - Monitor: `heroku domains --app schrool-platform`

2. **Board Presentation** (February 10, 2026)
   - Use Heroku URL for live demo
   - All features tested and ready

3. **Post-Board Tasks** (Deferred)
   - Fix badge/certificate/leaderboard features
   - Complete teacher recruitment workflow
   - Advanced payment reporting

---

## Support

For deployment issues:
1. Check Heroku logs: `heroku logs --tail --app schrool-platform`
2. Verify Git status: `git status`
3. Check environment: `heroku config --app schrool-platform`
4. Review Procfile: `cat Procfile`

---

**Last Deployment:** February 3, 2026  
**Deployment Method:** Git Push to Heroku  
**Status:** ✅ READY FOR BOARD PRESENTATION
