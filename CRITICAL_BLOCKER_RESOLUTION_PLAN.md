# CRITICAL BLOCKER RESOLUTION PLAN
## Student Dashboard - Lessons Not Loading Issue

**Status:** 🔴 CRITICAL - Blocking entire platform functionality  
**Date:** February 1, 2026  
**Days to Launch:** 9 days (February 10, 2026)

---

## ISSUE SUMMARY

**Problem:** Student Dashboard displays "No lessons available yet" despite 5 lessons being created in the database.

**Impact:** 
- ❌ Students cannot access any lessons
- ❌ Entire Student Dashboard is non-functional
- ❌ Lesson completion flow cannot be tested
- ❌ Certificate generation cannot be tested
- ❌ Platform launch is blocked

**Root Cause:** Database query failure in production environment

---

## INVESTIGATION FINDINGS

### ✅ What Works
1. **Lessons Router:** Exists and is registered in appRouter
   - `lessons.list` procedure is defined
   - `lessons.getById` procedure is defined
   - `lessons.getExercises` procedure is defined

2. **Database Functions:** Exist and are correctly implemented
   - `getAllLessons()` function queries lessons table
   - `getLessonById()` function retrieves individual lessons
   - `getExercisesByLessonId()` function retrieves exercises

3. **Database Data:** Lessons exist in database
   - 5 lessons created successfully
   - Lessons table contains data
   - Query returns results when tested locally

4. **Frontend Code:** Correctly calls the API
   - StudentDashboard calls `trpc.lessons.list.useQuery()`
   - LessonsView calls `trpc.lessons.getAllLessons.useQuery()`
   - Components are properly structured

### ❌ What Fails
1. **Production API Endpoint:** Returns database query error
   - Error: "Failed query: select ... from `lessons` order by `lessons`.`orderIndex`"
   - HTTP Status: 500 (Internal Server Error)
   - Code: -32603 (INTERNAL_SERVER_ERROR)

2. **Database Connection:** Appears to be misconfigured
   - Query fails in production but succeeds locally
   - Suggests different database or connection string
   - Possible schema mismatch

---

## ROOT CAUSE ANALYSIS

### Hypothesis 1: Production Database Mismatch
**Likelihood:** 🔴 HIGH

The production server (Heroku) might be connected to a different database than the local development environment.

**Evidence:**
- Local database queries work correctly
- Production API returns database error
- Same code runs on both environments

**Resolution:**
1. Verify `DATABASE_URL` environment variable on production
2. Confirm production database has the same schema as local
3. Check if migrations have been applied to production

### Hypothesis 2: Schema Mismatch
**Likelihood:** 🟡 MEDIUM

The production database schema might not match the Drizzle schema definition.

**Evidence:**
- Error message shows the exact query being executed
- Query syntax is correct
- Database connection might be working but schema is different

**Resolution:**
1. Run `pnpm db:push` to apply schema migrations
2. Verify all tables exist in production database
3. Check column names and types match schema definition

### Hypothesis 3: Database Connection Pool Issue
**Likelihood:** 🟡 MEDIUM

The database connection might be exhausted or misconfigured.

**Evidence:**
- Query fails consistently
- Error is not a timeout (would show different error)
- Restarting server didn't fix the issue

**Resolution:**
1. Check database connection pool settings
2. Verify connection limits are not exceeded
3. Check for connection leaks in the code

---

## DETAILED RESOLUTION STEPS

### STEP 1: Verify Production Database Configuration
**Estimated Time:** 5 minutes

1. Check the production environment variables:
   ```bash
   # On Heroku:
   heroku config -a schrool-platform | grep DATABASE_URL
   ```

2. Verify the database URL is correct and accessible:
   ```bash
   # Test connection:
   mysql -h <host> -u <user> -p<password> -e "SELECT 1;"
   ```

3. Compare with local DATABASE_URL to ensure they're different databases

**Expected Outcome:** Confirm production database URL is correct

---

### STEP 2: Apply Database Migrations to Production
**Estimated Time:** 10 minutes

1. Push database schema changes to production:
   ```bash
   cd /home/ubuntu/schrool-platform
   pnpm db:push
   ```

2. This will:
   - Generate migration files from schema.ts
   - Apply migrations to production database
   - Create any missing tables
   - Add any missing columns

3. Verify migrations completed successfully:
   ```bash
   pnpm db:studio  # Opens Drizzle Studio to view database
   ```

**Expected Outcome:** All tables exist in production database with correct schema

---

### STEP 3: Verify Lessons Table in Production
**Estimated Time:** 5 minutes

1. Query the production database directly:
   ```bash
   mysql -h <host> -u <user> -p<password> <database> -e "SELECT * FROM lessons LIMIT 5;"
   ```

2. Verify results:
   - Table exists
   - Contains 5 lessons
   - All columns are present

3. Check table structure:
   ```bash
   mysql -h <host> -u <user> -p<password> <database> -e "DESCRIBE lessons;"
   ```

**Expected Outcome:** Lessons table exists with correct schema and data

---

### STEP 4: Test API Endpoint
**Estimated Time:** 5 minutes

1. Test the lessons API directly:
   ```bash
   curl -s 'https://www.schrool.com/api/trpc/lessons.list' -X GET
   ```

2. Expected response:
   ```json
   [
     {
       "id": 1,
       "title": "Introduction to Fractions",
       "description": "Learn the basics of fractions",
       "videoId": "demo-video-1",
       "duration": 600,
       "orderIndex": 1,
       "category": "Fractions",
       "createdAt": "2026-02-01T..."
     },
     ...
   ]
   ```

3. If still failing, check server logs:
   ```bash
   heroku logs -a schrool-platform --tail
   ```

**Expected Outcome:** API returns list of lessons successfully

---

### STEP 5: Refresh Student Dashboard
**Estimated Time:** 2 minutes

1. Navigate to Student Dashboard: https://www.schrool.com/student

2. Verify lessons display:
   - ✅ Lesson list shows 5 lessons
   - ✅ Total Lessons counter shows 5
   - ✅ Lesson cards are clickable
   - ✅ Each lesson shows title and description

3. Test lesson interaction:
   - Click on a lesson
   - Verify lesson details load
   - Verify exercises display

**Expected Outcome:** Student Dashboard displays lessons correctly

---

## ALTERNATIVE SOLUTIONS (If Above Fails)

### Alternative 1: Seed Production Database
**If:** Migrations don't create lessons

**Steps:**
1. Create a seed script that inserts lessons into production database
2. Run the seed script on production
3. Verify lessons appear in Student Dashboard

**Time:** 10 minutes

---

### Alternative 2: Create Lessons API Endpoint
**If:** Database query continues to fail

**Steps:**
1. Create a new API endpoint that returns hardcoded lessons
2. Modify frontend to use new endpoint
3. This is a temporary workaround while debugging database issue

**Time:** 20 minutes

---

### Alternative 3: Use Demo Mode
**If:** Database connection cannot be fixed before launch

**Steps:**
1. Enable demo mode for Student Dashboard
2. Return hardcoded lessons when demo mode is active
3. This allows testing of lesson UI without database
4. Fix database issue after launch

**Time:** 15 minutes

---

## TESTING CHECKLIST

After implementing resolution, verify:

- [ ] `curl -s 'https://www.schrool.com/api/trpc/lessons.list'` returns lessons
- [ ] Student Dashboard shows lesson list
- [ ] Clicking on a lesson loads lesson details
- [ ] Exercises display for the lesson
- [ ] Student can submit answers
- [ ] Progress is tracked correctly
- [ ] Multiple lessons can be completed
- [ ] Certificate is generated after completing all lessons

---

## ROLLBACK PLAN

If resolution causes issues:

1. Revert to previous checkpoint:
   ```bash
   # Use checkpoint: bc0a78e6
   webdev_rollback_checkpoint bc0a78e6
   ```

2. This will restore:
   - Previous code
   - Previous database state
   - Previous configuration

---

## TIMELINE

| Step | Task | Time | Status |
|------|------|------|--------|
| 1 | Verify production database configuration | 5 min | ⏳ PENDING |
| 2 | Apply database migrations | 10 min | ⏳ PENDING |
| 3 | Verify lessons table in production | 5 min | ⏳ PENDING |
| 4 | Test API endpoint | 5 min | ⏳ PENDING |
| 5 | Refresh Student Dashboard | 2 min | ⏳ PENDING |
| **TOTAL** | | **27 minutes** | |

---

## NEXT STEPS

1. **Immediate:** Execute Step 1 (Verify Production Database Configuration)
2. **If Step 1 confirms database mismatch:** Execute Step 2 (Apply Migrations)
3. **If Step 2 succeeds:** Execute Steps 3-5 to verify resolution
4. **If any step fails:** Implement appropriate Alternative Solution
5. **After resolution:** Continue with end-to-end testing

---

## CONTACT & ESCALATION

If resolution takes longer than 30 minutes:
- Consider implementing Alternative 3 (Demo Mode)
- This allows platform to launch on schedule
- Fix database issue in post-launch hotfix

**Days remaining to launch:** 9 days
**Current blocker severity:** 🔴 CRITICAL
**Resolution priority:** 🔴 HIGHEST

---

**Document Created:** February 1, 2026  
**Last Updated:** February 1, 2026  
**Status:** ACTIVE - AWAITING RESOLUTION
