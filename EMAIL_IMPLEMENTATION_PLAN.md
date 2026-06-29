# Email Sequence Implementation Plan

**Date:** January 24, 2026  
**Status:** Phase 2 - Building Email Templates  
**Using:** Existing email automation system (emailCampaigns, emailSequences, emailQueue, emailLogs)

---

## System Architecture

**Existing Tables (Already in Database):**
1. `emailCampaigns` - Campaign definitions with trigger events
2. `emailSequences` - Individual emails in a campaign with delay days
3. `emailQueue` - Scheduled emails waiting to be sent
4. `emailLogs` - Sent email tracking

**New Table (Just Added):**
5. `diagnosticTestResults` - Stores test results and triggers email sequences

---

## Implementation Steps

### ✅ Phase 1: Database Schema (COMPLETE)
- [x] Added `diagnosticTestResults` table
- [x] Verified existing email system tables
- [x] Pushed schema to database

### 🔄 Phase 2: Email Templates (IN PROGRESS)

**Create Email Campaign:**
```sql
INSERT INTO emailCampaigns (name, description, triggerEvent, enabled)
VALUES (
  'Diagnostic Test Follow-up',
  '7-email sequence based on test performance',
  'diagnostic_test_completed',
  1
);
```

**Create 7 Email Sequences (4 versions each = 28 total emails):**

**Performance Tiers:**
- Tier 1: 85%+ (Excellent)
- Tier 2: 70-84% (Good)
- Tier 3: 55-69% (Needs Improvement)
- Tier 4: <55% (Critical)

**Email Schedule:**
| Email | Delay Days | Purpose |
|-------|------------|---------|
| 0 (Initial) | 0 | Test results delivery |
| 1 | 1 | Immediate action steps |
| 2 | 3 | Topic-specific guidance |
| 3 | 5 | Free resources & library |
| 4 | 8 | Learning patterns & engagement |
| 5 | 11 | Success stories & social proof |
| 6 | 14 | PDF guide offer (NOT IMPLEMENTED YET) |
| 7 | 17 | Course introduction (NOT IMPLEMENTED YET) |

**For NOW, implement emails 0-5 only (6 emails × 4 tiers = 24 emails)**

---

### Phase 3: Email Scheduling System

**Create Cron Job / Scheduled Task:**
- Runs every hour
- Checks `emailQueue` for emails where `scheduledFor <= NOW()` and `status = 'pending'`
- Sends emails using Manus notification API
- Updates `status` to 'sent' and sets `sentAt`
- Logs to `emailLogs`

**Trigger Logic (when diagnostic test completed):**
1. Insert test result into `diagnosticTestResults`
2. Calculate performance tier
3. Query `emailSequences` for campaign "Diagnostic Test Follow-up"
4. For each email in sequence:
   - Calculate `scheduledFor` = `completedAt` + `delayDays`
   - Insert into `emailQueue`

---

### Phase 4: API Endpoint

**Create `/api/diagnostic-test/submit` endpoint:**

```typescript
// Receives diagnostic test results from test.schrool.net
POST /api/diagnostic-test/submit
{
  email: string,
  studentName: string,
  parentName: string,
  answers: Array<{questionId: number, answer: string, correct: boolean}>,
  score: number, // 0-100
  weakTopics: string[] // ["fractions", "decimals", "word_problems"]
}

// Response:
{
  success: boolean,
  testResultId: number,
  performanceTier: number,
  emailsScheduled: number
}
```

**Endpoint Logic:**
1. Validate input
2. Calculate performance tier
3. Insert into `diagnosticTestResults`
4. Trigger email sequence
5. Return confirmation

---

### Phase 5: Testing

**Test Scenarios:**
1. Submit test with 90% score → Tier 1 emails scheduled
2. Submit test with 75% score → Tier 2 emails scheduled
3. Submit test with 60% score → Tier 3 emails scheduled
4. Submit test with 45% score → Tier 4 emails scheduled
5. Wait 1 hour → Initial email sent
6. Wait 24 hours → Email 1 sent
7. Check `emailLogs` for delivery tracking

---

## Email Template Structure

**Personalization Variables:**
- `{{studentName}}` - Student's first name
- `{{parentName}}` - Parent's first name
- `{{testScore}}` - Numeric score (e.g., 78)
- `{{performanceTier}}` - "Excellent", "Good", "Needs Improvement", "Critical"
- `{{weakTopics}}` - Comma-separated list
- `{{resourceLink}}` - Link to free resources
- `{{courseLink}}` - Link to course enrollment

**Email 0: Initial Results (4 versions)**

**Tier 1 (85%+): "Excellent News About [Student Name]'s Math Assessment!"**
```
Subject: Excellent News About {{studentName}}'s Math Assessment!

Hi {{parentName}},

Great news! {{studentName}} scored {{testScore}}% on the diagnostic assessment, 
placing them in the top performance tier.

[Rest of email with celebratory tone, challenge opportunities, Elite program CTA]
```

**Tier 2 (70-84%): "Good Progress for [Student Name] - Here's What's Next"**
```
Subject: Good Progress for {{studentName}} - Here's What's Next

Hi {{parentName}},

{{studentName}} scored {{testScore}}% on the diagnostic assessment, showing 
solid foundational understanding with room to excel.

[Rest of email with positive tone, growth opportunities, Standard/Elite CTA]
```

**Tier 3 (55-69%): "Important Insights About [Student Name]'s Math Skills"**
```
Subject: Important Insights About {{studentName}}'s Math Skills

Hi {{parentName}},

{{studentName}} scored {{testScore}}% on the diagnostic assessment. While there 
are some gaps to address, we've identified specific areas where targeted support 
can make a significant difference.

[Rest of email with supportive tone, actionable steps, Standard program CTA]
```

**Tier 4 (<55%): "Critical Insights - [Student Name] Needs Immediate Support"**
```
Subject: Critical Insights - {{studentName}} Needs Immediate Support

Hi {{parentName}},

{{studentName}} scored {{testScore}}% on the diagnostic assessment, indicating 
significant gaps in foundational concepts. The good news is that with the right 
intervention, we can help them catch up quickly.

[Rest of email with empathetic but urgent tone, immediate action steps, Elite program CTA]
```

---

## Email Content Guidelines

**Tier 1 (85%+):**
- Tone: Celebratory, challenging
- Focus: Advanced concepts, competition prep
- Weak topics: "minor areas to polish"
- CTA: Elite program for gifted students

**Tier 2 (70-84%):**
- Tone: Positive, growth-oriented
- Focus: Strengthen weak areas, build confidence
- Weak topics: "opportunities for improvement"
- CTA: Standard or Elite program

**Tier 3 (55-69%):**
- Tone: Supportive, actionable
- Focus: Address specific gaps, provide resources
- Weak topics: "areas needing attention"
- CTA: Standard program with tutor support

**Tier 4 (<55%):**
- Tone: Empathetic, urgent but not alarming
- Focus: Immediate intervention, foundational work
- Weak topics: "critical gaps to address"
- CTA: Elite program for intensive 1-on-1 support

---

## Implementation Timeline

**Saturday Night (4-6 hours):**
- [x] Phase 1: Database schema ✅
- [ ] Phase 2: Write 24 email templates (6 emails × 4 tiers)
- [ ] Insert campaign and sequences into database

**Sunday Morning (3-4 hours):**
- [ ] Phase 3: Build email scheduling system
- [ ] Create cron job for email sending
- [ ] Test email delivery

**Sunday Afternoon (2-3 hours):**
- [ ] Phase 4: Create API endpoint
- [ ] Connect diagnostic test to API
- [ ] Test end-to-end flow

**Sunday Evening (2-3 hours):**
- [ ] Phase 5: Full testing
- [ ] Fix bugs
- [ ] Document system

---

## Temporary Email Delivery

**For MVP, use Manus notification API:**
```typescript
import { notifyOwner } from './server/_core/notification';

async function sendEmail(to: string, subject: string, body: string) {
  // Notify owner about email that should be sent
  await notifyOwner({
    title: `Email to ${to}: ${subject}`,
    content: body
  });
  
  // Mark as sent in emailQueue
  // Log in emailLogs
}
```

**Future: Integrate proper email service (SendGrid, AWS SES, Mailgun)**

---

## Success Criteria

✅ 24 email templates created (6 emails × 4 tiers)  
✅ Campaign and sequences in database  
✅ Scheduling system running  
✅ API endpoint functional  
✅ End-to-end test successful  
✅ Emails delivered within 1 hour of trigger

---

**Next Step: Write email templates for all 6 emails × 4 tiers = 24 emails**

