# Email Sequence System - Database Schema Design

**Date:** January 24, 2026  
**Purpose:** 7-email sequence system for diagnostic test follow-ups

---

## Overview

The email sequence system sends 7 personalized emails over 17 days based on diagnostic test performance.

**Performance Tiers:**
- **Tier 1:** 85%+ (Excellent)
- **Tier 2:** 70-84% (Good)
- **Tier 3:** 55-69% (Needs Improvement)
- **Tier 4:** <55% (Critical Support Needed)

**Email Schedule:**
- Initial: Within 72 hours of test completion
- Email 1: Day 1 after initial
- Email 2: Day 3
- Email 3: Day 5
- Email 4: Day 8
- Email 5: Day 11
- Email 6: Day 14 (PDF guide offer - NOT IMPLEMENTED YET)
- Email 7: Day 17 (Course intro - NOT IMPLEMENTED YET)

---

## Database Tables

### 1. emailTemplates

Stores email template content for different performance tiers and sequence positions.

```sql
CREATE TABLE emailTemplates (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email_number INT NOT NULL, -- 0=initial, 1-7=sequence emails
  performance_tier INT NOT NULL, -- 1=85%+, 2=70-84%, 3=55-69%, 4=<55%
  subject VARCHAR(500) NOT NULL,
  body_html TEXT NOT NULL,
  body_text TEXT,
  personalization_fields JSON, -- ["student_name", "parent_name", "score", "weak_topics"]
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_template (email_number, performance_tier)
);
```

**Fields:**
- `name`: Human-readable template name (e.g., "Initial Email - Excellent Performance")
- `email_number`: 0 for initial results email, 1-7 for sequence
- `performance_tier`: 1-4 based on test score
- `subject`: Email subject line with {{variables}}
- `body_html`: HTML email body with {{variables}}
- `body_text`: Plain text fallback
- `personalization_fields`: JSON array of variables used in template

---

### 2. emailSequences

Tracks email sequence progress for each user who completed diagnostic test.

```sql
CREATE TABLE emailSequences (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT, -- NULL for non-registered users
  email VARCHAR(255) NOT NULL,
  student_name VARCHAR(255) NOT NULL,
  parent_name VARCHAR(255) NOT NULL,
  test_score INT NOT NULL, -- 0-100
  performance_tier INT NOT NULL, -- 1-4
  weak_topics JSON, -- ["fractions", "decimals", "word_problems"]
  current_email INT DEFAULT 0, -- 0=initial sent, 1-7=sequence position
  last_sent_at TIMESTAMP NULL,
  next_send_at TIMESTAMP NULL,
  completed BOOLEAN DEFAULT FALSE,
  paused BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_next_send (next_send_at, paused, completed),
  INDEX idx_email (email)
);
```

**Fields:**
- `user_id`: Links to users table if user registers later (NULL for leads)
- `email`: Parent's email address
- `student_name`: For personalization
- `parent_name`: For personalization
- `test_score`: Raw score 0-100
- `performance_tier`: Calculated tier 1-4
- `weak_topics`: JSON array of topics student struggled with
- `current_email`: Last email sent (0-7)
- `last_sent_at`: Timestamp of last email sent
- `next_send_at`: Scheduled time for next email
- `completed`: TRUE when all 7 emails sent
- `paused`: TRUE to stop sequence (user unsubscribed or enrolled)

---

### 3. emailLogs

Tracks all email sends for analytics and debugging.

```sql
CREATE TABLE emailLogs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  sequence_id INT NOT NULL,
  template_id INT NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  delivered_at TIMESTAMP NULL,
  opened_at TIMESTAMP NULL,
  clicked_at TIMESTAMP NULL,
  replied BOOLEAN DEFAULT FALSE,
  bounced BOOLEAN DEFAULT FALSE,
  error_message TEXT NULL,
  FOREIGN KEY (sequence_id) REFERENCES emailSequences(id),
  FOREIGN KEY (template_id) REFERENCES emailTemplates(id),
  INDEX idx_sequence (sequence_id),
  INDEX idx_sent_at (sent_at)
);
```

**Fields:**
- `sequence_id`: Links to emailSequences
- `template_id`: Links to emailTemplates
- `email`: Recipient email
- `subject`: Actual subject sent (after personalization)
- `sent_at`: When email was sent
- `delivered_at`: When email was delivered (from email service)
- `opened_at`: First time email was opened
- `clicked_at`: First time link was clicked
- `replied`: TRUE if parent replied to email
- `bounced`: TRUE if email bounced
- `error_message`: Error details if send failed

---

## Email Personalization Variables

All emails support these variables:

- `{{student_name}}`: Student's first name
- `{{parent_name}}`: Parent's first name
- `{{test_score}}`: Numeric score (e.g., 78)
- `{{performance_tier_name}}`: "Excellent", "Good", "Needs Improvement", "Critical"
- `{{weak_topics}}`: Comma-separated list (e.g., "fractions, decimals, word problems")
- `{{current_date}}`: Today's date
- `{{unsubscribe_link}}`: Link to stop emails

---

## Email Scheduling Logic

**Initial Email (Email 0):**
- Sent within 72 hours of test completion
- Includes test results and performance analysis
- Sets `next_send_at` to Day 1 (24 hours later)

**Sequence Emails (1-7):**
- Sent based on `next_send_at` timestamp
- Each email updates `current_email` and `next_send_at`
- Schedule:
  - Email 1: +1 day from initial
  - Email 2: +3 days from initial
  - Email 3: +5 days from initial
  - Email 4: +8 days from initial
  - Email 5: +11 days from initial
  - Email 6: +14 days from initial (NOT IMPLEMENTED)
  - Email 7: +17 days from initial (NOT IMPLEMENTED)

**Cron Job:**
- Runs every hour
- Queries: `SELECT * FROM emailSequences WHERE next_send_at <= NOW() AND paused = FALSE AND completed = FALSE`
- Sends emails and updates records

---

## Integration with Diagnostic Test

**When diagnostic test is completed:**

1. Calculate `test_score` (0-100)
2. Determine `performance_tier`:
   - score >= 85: tier 1
   - score >= 70: tier 2
   - score >= 55: tier 3
   - score < 55: tier 4
3. Identify `weak_topics` from wrong answers
4. Insert record into `emailSequences`:
   ```sql
   INSERT INTO emailSequences (
     email, student_name, parent_name, test_score, 
     performance_tier, weak_topics, current_email, 
     next_send_at
   ) VALUES (
     'parent@example.com', 'John', 'Sarah', 78,
     2, '["fractions", "decimals"]', 0,
     NOW() + INTERVAL 1 HOUR
   );
   ```
5. Trigger initial email send immediately (or within 1 hour)

---

## Email Delivery Service

**Use Manus Built-in Notification API:**

```typescript
import { notifyOwner } from './server/_core/notification';

// For now, use notifyOwner to send emails
// Later, can integrate proper email service

async function sendEmail(to: string, subject: string, body: string) {
  // Temporary: notify owner about email that should be sent
  await notifyOwner({
    title: `Email to ${to}: ${subject}`,
    content: body
  });
  
  // TODO: Integrate proper email service (SendGrid, AWS SES, etc.)
}
```

**Future: Proper Email Service Integration**
- SendGrid API
- AWS SES
- Mailgun
- Or custom SMTP

---

## Performance Tier Email Content Summary

### Tier 1 (85%+): Excellent Performance
- **Tone:** Celebratory, encouraging
- **Focus:** Challenge them further, introduce advanced concepts
- **CTA:** Enroll in Elite program for competition prep

### Tier 2 (70-84%): Good Performance
- **Tone:** Positive, growth-oriented
- **Focus:** Strengthen weak areas, build confidence
- **CTA:** Enroll in Standard or Elite program

### Tier 3 (55-69%): Needs Improvement
- **Tone:** Supportive, actionable
- **Focus:** Address specific gaps, provide resources
- **CTA:** Enroll in Standard program with tutor support

### Tier 4 (<55%): Critical Support Needed
- **Tone:** Empathetic, urgent but not alarming
- **Focus:** Immediate intervention, foundational work
- **CTA:** Enroll in Elite program for intensive support

---

## Implementation Phases

**Phase 1: Database Setup** ✅ (This document)
- Create tables
- Add indexes
- Test schema

**Phase 2: Email Templates**
- Write 4 versions of initial email (1 per tier)
- Write 4 versions of Email 1 (Day 1)
- Write Email 2 (Day 3) - personalized by weak topics
- Write Email 3 (Day 5) - resources
- Write Email 4 (Day 8) - engagement prompt
- Write Email 5 (Day 11) - success stories

**Phase 3: Scheduling System**
- Create cron job / scheduled task
- Implement email sending logic
- Add error handling and retry logic

**Phase 4: Integration**
- API endpoint to receive diagnostic test results
- Trigger email sequence on test completion
- Test end-to-end flow

**Phase 5: Analytics**
- Track email opens/clicks
- Monitor conversion rates
- A/B testing (future)

---

**End of Schema Design**
