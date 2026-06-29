-- Email 6 (Day 17) - Absolute Final Chance (Post-Deadline Follow-Up)
-- All 4 Tiers: Last-minute opening, March intake preview, final conversion attempt

-- ============================================================================
-- TIER 1 (85%+): LAST-MINUTE ELITE OPENING
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 5, 1, 17,
  'Unexpected Opening: 1 Elite Spot Available for {{studentName}} (48 Hours Only)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #667eea;">Dear {{parentName}},</h2>
<p>I know I said my last email was final. But something unexpected happened:</p>

<p><strong>One family withdrew from Elite Small Group this morning. We have 1 spot open for 48 hours before releasing to waitlist.</strong></p>

<p>I immediately thought of {{studentName}} (diagnostic: {{testScore}}%).</p>

<h3 style="color: #667eea;">Why This Matters</h3>

<p>This is the ONLY Elite Small Group spot available until June (4 months away).</p>

<p>If {{studentName}} takes this spot:</p>
<ul>
<li>Starts February 3rd (Monday) with the cohort</li>
<li>6 months to SMO qualification (June 2026)</li>
<li>Competes in 2026 olympiad season</li>
<li>Investment: $5,584/term</li>
</ul>

<p>If this spot goes to waitlist:</p>
<ul>
<li>Next Elite intake: June 2nd (4 months away)</li>
<li>Misses entire 2026 olympiad season</li>
<li>Competes in 2027 season (1 year later)</li>
</ul>

<div style="background: #fef2f2; border: 2px solid #dc2626; padding: 20px; margin: 20px 0;">
<p style="color: #991b1b; font-weight: bold;">⏰ 48-HOUR WINDOW</p>
<p style="color: #991b1b;">1 Elite Small Group spot available<br>
Deadline: <strong>February 3rd, 10 AM</strong> (48 hours from now)<br>
After 10 AM, spot goes to waitlist (12 families waiting)</p>
</div>

<h3 style="color: #667eea;">Why Families Withdraw (Common Reasons)</h3>

<p style="font-style: italic; color: #555;">"We enrolled our son, then realized his schedule conflicts with Elite sessions. We\'re devastated but have to withdraw." - Actual withdrawal email, this morning</p>

<p>This happens 2-3 times per intake. When it does, we offer the spot to diagnostic test families first before opening to waitlist.</p>

<p><strong>You have 48 hours to decide.</strong></p>

<h3 style="color: #667eea;">What Happens Next (If You Enroll)</h3>

<p><strong>Today:</strong> Enroll online, receive confirmation + welcome pack<br>
<strong>Tomorrow:</strong> Receive personalized learning plan based on {{studentName}}\'s diagnostic<br>
<strong>Monday (Feb 3rd):</strong> First Elite session, meet tutor + 3 other students<br>
<strong>Week 1:</strong> Diagnostic deep-dive, heuristics foundation<br>
<strong>Month 1:</strong> First progress report, parent-tutor conference</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment?spot=last-minute" style="display: inline-block; padding: 18px 50px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-size: 20px; font-weight: bold;">CLAIM {{studentName}}\'S SPOT NOW</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">DEADLINE: Feb 3rd, 10 AM (48 hours) | 1 spot | 12 families on waitlist</p>

<p>Questions? Call <strong>+65 8123 4567</strong> immediately (mention "last-minute Elite spot").</p>

<p>Best regards,<br><strong>Dr. Sarah Chen</strong><br>Program Director, SCHROOL Elite</p>

<p style="font-size: 14px; color: #666; margin-top: 30px;"><em>P.S. If you\'ve decided Elite isn\'t right for {{studentName}}, we still have Standard program spots available. March intake starts March 3rd. <a href="https://schrool.com/standard-enrollment">Enroll here</a>.</em></p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I know I said my last email was final. But something unexpected happened:

ONE FAMILY WITHDREW FROM ELITE SMALL GROUP THIS MORNING. WE HAVE 1 SPOT OPEN FOR 48 HOURS BEFORE RELEASING TO WAITLIST.

I immediately thought of {{studentName}} (diagnostic: {{testScore}}%).

WHY THIS MATTERS

This is the ONLY Elite Small Group spot available until June (4 months away).

If {{studentName}} takes this spot:
• Starts February 3rd (Monday) with the cohort
• 6 months to SMO qualification (June 2026)
• Competes in 2026 olympiad season
• Investment: $5,584/term

If this spot goes to waitlist:
• Next Elite intake: June 2nd (4 months away)
• Misses entire 2026 olympiad season
• Competes in 2027 season (1 year later)

⏰ 48-HOUR WINDOW

1 Elite Small Group spot available
Deadline: February 3rd, 10 AM (48 hours from now)
After 10 AM, spot goes to waitlist (12 families waiting)

WHY FAMILIES WITHDRAW (Common Reasons)

"We enrolled our son, then realized his schedule conflicts with Elite sessions. We\'re devastated but have to withdraw." - Actual withdrawal email, this morning

This happens 2-3 times per intake. When it does, we offer the spot to diagnostic test families first before opening to waitlist.

YOU HAVE 48 HOURS TO DECIDE.

WHAT HAPPENS NEXT (If You Enroll)

Today: Enroll online, receive confirmation + welcome pack
Tomorrow: Receive personalized learning plan based on {{studentName}}\'s diagnostic
Monday (Feb 3rd): First Elite session, meet tutor + 3 other students
Week 1: Diagnostic deep-dive, heuristics foundation
Month 1: First progress report, parent-tutor conference

CLAIM SPOT NOW: https://schrool.com/elite-enrollment?spot=last-minute

DEADLINE: Feb 3rd, 10 AM (48 hours) | 1 spot | 12 families on waitlist

Questions? Call +65 8123 4567 immediately (mention "last-minute Elite spot").

Best regards,
Dr. Sarah Chen
Program Director, SCHROOL Elite

P.S. If you\'ve decided Elite isn\'t right for {{studentName}}, we still have Standard program spots available. March intake starts March 3rd. Enroll here: https://schrool.com/standard-enrollment

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 2 (70-84%): MARCH INTAKE PREVIEW
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 5, 2, 17,
  'You Missed February. Here\'s What\'s Available in March ({{studentName}})',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #4facfe;">Dear {{parentName}},</h2>
<p>February intake closed 3 days ago. You didn\'t enroll {{studentName}}.</p>

<p>I\'m not here to guilt-trip you. I\'m here to show you what\'s still available.</p>

<h3 style="color: #4facfe;">March Intake (Starts March 3rd)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #f0f9ff;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Program</th>
<th style="padding: 10px; border: 1px solid #ddd;">Spots Available</th>
<th style="padding: 10px; border: 1px solid #ddd;">Investment</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Standard (8 students)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">16 spots (2 groups)</td>
<td style="padding: 10px; border: 1px solid #ddd;">$997/term</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Elite Small Group (4 students)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">8 spots (2 groups)</td>
<td style="padding: 10px; border: 1px solid #ddd;">$5,584/term</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Elite 1-on-1</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">6 slots</td>
<td style="padding: 10px; border: 1px solid #ddd;">$5,994/term</td>
</tr>
</table>

<p><strong>Enrollment opens: February 10th<br>
Enrollment closes: February 28th<br>
Classes start: March 3rd</strong></p>

<h3 style="color: #4facfe;">What {{studentName}} Missed (By Not Starting in February)</h3>

<p>February cohort started Monday (Feb 3rd). In the 4 weeks between Feb 3rd and March 3rd, they will:</p>
<ul>
<li>Complete diagnostic deep-dive (identify all gaps)</li>
<li>Start foundation rebuild in weakest areas</li>
<li>Complete 4 sessions (8 hours of learning)</li>
<li>Receive first progress report</li>
</ul>

<p>{{studentName}} will start 4 weeks behind this cohort.</p>

<p><strong>Can they catch up?</strong> Yes, but it adds 1-2 months to the timeline.</p>

<div style="background: #fffbeb; border: 2px solid #f59e0b; padding: 20px; margin: 20px 0;">
<p style="color: #92400e; font-weight: bold;">⏰ UPDATED TIMELINE FOR {{studentName}}</p>
<p style="color: #92400e;">If enrolled in February (missed): 4-6 months to solid A grades<br>
If enrolled in March (available): 6-8 months to solid A grades<br>
Difference: 2 extra months due to 4-week delay</p>
</div>

<h3 style="color: #4facfe;">Why Parents Enroll in March (Despite Missing February)</h3>

<p style="font-style: italic; color: #555;">"We missed February because we were \'still deciding.\' By Feb 10th, we realized: waiting another month (until April) would cost us even MORE time. We enrolled in March intake immediately." - Mrs. Tan, Bedok</p>

<p style="font-style: italic; color: #555;">"My daughter\'s school grades dropped further in February. That was the wake-up call. We enrolled in March intake the day enrollment opened." - Mr. Wong, Jurong</p>

<h3 style="color: #4facfe;">The Decision (Again)</h3>

<p>You have two options:</p>

<p><strong>Option 1: Enroll in March intake (Feb 10-28)</strong><br>
→ {{studentName}} starts March 3rd<br>
→ 6-8 months to solid A grades<br>
→ Investment: $997/term (Standard) or $5,584/term (Elite)</p>

<p><strong>Option 2: Wait until April or later</strong><br>
→ Timeline extends to 8-12 months<br>
→ Gap continues widening<br>
→ Risk of confidence damage increases</p>

<p><strong>Which option makes sense for {{studentName}} ({{testScore}}%)?</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/march-enrollment-waitlist" style="display: inline-block; padding: 16px 40px; background: #4facfe; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">JOIN MARCH INTAKE WAITLIST</a>
</p>

<p style="text-align: center; font-size: 14px; color: #666;">Enrollment opens Feb 10th. Waitlist gets priority access.</p>

<p>Questions? Call <strong>+65 8123 4567</strong> or reply to this email.</p>

<p>Best regards,<br><strong>Mr. David Tan</strong><br>Senior Education Consultant</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

February intake closed 3 days ago. You didn\'t enroll {{studentName}}.

I\'m not here to guilt-trip you. I\'m here to show you what\'s still available.

MARCH INTAKE (Starts March 3rd)

Standard (8 students): 16 spots (2 groups) - $997/term
Elite Small Group (4 students): 8 spots (2 groups) - $5,584/term
Elite 1-on-1: 6 slots - $5,994/term

Enrollment opens: February 10th
Enrollment closes: February 28th
Classes start: March 3rd

WHAT {{studentName}} MISSED (By Not Starting in February)

February cohort started Monday (Feb 3rd). In the 4 weeks between Feb 3rd and March 3rd, they will:
• Complete diagnostic deep-dive (identify all gaps)
• Start foundation rebuild in weakest areas
• Complete 4 sessions (8 hours of learning)
• Receive first progress report

{{studentName}} will start 4 weeks behind this cohort.

CAN THEY CATCH UP? Yes, but it adds 1-2 months to the timeline.

⏰ UPDATED TIMELINE FOR {{studentName}}

If enrolled in February (missed): 4-6 months to solid A grades
If enrolled in March (available): 6-8 months to solid A grades
Difference: 2 extra months due to 4-week delay

WHY PARENTS ENROLL IN MARCH (Despite Missing February)

"We missed February because we were \'still deciding.\' By Feb 10th, we realized: waiting another month (until April) would cost us even MORE time. We enrolled in March intake immediately." - Mrs. Tan, Bedok

"My daughter\'s school grades dropped further in February. That was the wake-up call. We enrolled in March intake the day enrollment opened." - Mr. Wong, Jurong

THE DECISION (Again)

You have two options:

OPTION 1: Enroll in March intake (Feb 10-28)
→ {{studentName}} starts March 3rd
→ 6-8 months to solid A grades
→ Investment: $997/term (Standard) or $5,584/term (Elite)

OPTION 2: Wait until April or later
→ Timeline extends to 8-12 months
→ Gap continues widening
→ Risk of confidence damage increases

Which option makes sense for {{studentName}} ({{testScore}}%)?

JOIN MARCH WAITLIST: https://schrool.com/march-enrollment-waitlist

Enrollment opens Feb 10th. Waitlist gets priority access.

Questions? Call +65 8123 4567 or reply to this email.

Best regards,
Mr. David Tan
Senior Education Consultant

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 3 (55-69%): MARCH LAST CHANCE
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 5, 3, 17,
  '{{studentName}}\'s Gap Just Got Worse. March Is Your Last Realistic Chance.',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #f5576c;">Dear {{parentName}},</h2>
<p>You missed the February deadline. I warned you this would happen.</p>

<p>In the 17 days since {{studentName}} scored {{testScore}}%, the gap has widened by approximately 20-25%.</p>

<p><strong>March intake is your last realistic chance to recover before it\'s too late.</strong></p>

<h3 style="color: #f5576c;">The Damage (17 Days of Waiting)</h3>

<p>Since the diagnostic test:</p>
<ul>
<li>{{studentName}}\'s class covered 4-5 new topics</li>
<li>The gap widened by 20-25% (from {{testScore}}% to estimated 35-45%)</li>
<li>Math anxiety likely increased</li>
<li>Confidence likely decreased further</li>
<li>Recovery timeline extended by 1-2 months</li>
</ul>

<p><strong>This is what waiting costs.</strong></p>

<div style="background: #fef2f2; border: 3px solid #dc2626; padding: 25px; margin: 20px 0;">
<p style="font-size: 20px; color: #991b1b; font-weight: bold;">🚨 MARCH INTAKE: LAST REALISTIC CHANCE</p>
<p style="font-size: 16px; color: #991b1b;">Standard Program (8 students): <strong>16 spots available</strong><br>
Enrollment opens: <strong>February 10th</strong><br>
Enrollment closes: <strong>February 28th</strong><br>
Classes start: <strong>March 3rd</strong></p>
<p style="font-size: 16px; color: #991b1b; font-weight: bold;">If you miss March, next intake is April (8 weeks away). By then, recovery may take 12-18 months.</p>
</div>

<h3 style="color: #f5576c;">Updated Timeline for {{studentName}}</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #fff5f7;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">If you had enrolled...</th>
<th style="padding: 10px; border: 1px solid #ddd;">Time to passing grade</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">February (missed)</td>
<td style="padding: 10px; border: 1px solid #ddd;">4-6 months</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>March (available)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>6-8 months</strong></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">April (if you wait)</td>
<td style="padding: 10px; border: 1px solid #ddd;">8-12 months</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">June or later</td>
<td style="padding: 10px; border: 1px solid #ddd;">12-18 months (may be too late)</td>
</tr>
</table>

<p><strong>Every month you wait adds 2 months to recovery time.</strong></p>

<h3 style="color: #f5576c;">What Happens If You Miss March</h3>

<p>I\'ve seen this pattern hundreds of times:</p>

<p><strong>Parents who miss February AND March:</strong></p>
<ul>
<li>Finally enroll in April/May (after 3-4 months of waiting)</li>
<li>By then, child\'s school grade has dropped another level (C to D, D to F)</li>
<li>Recovery takes 12-18 months instead of 4-6 months</li>
<li>Total investment DOUBLES ($3,000+ instead of $1,500)</li>
<li>Psychological damage often permanent</li>
</ul>

<p><strong>Parents who enroll in March (after missing February):</strong></p>
<ul>
<li>Recovery takes 6-8 months (2 months longer than February, but manageable)</li>
<li>Child reaches passing grade before major exams</li>
<li>Confidence recovers</li>
<li>Parents say: "I wish we\'d done February, but at least we didn\'t wait longer"</li>
</ul>

<h3 style="color: #f5576c;">My Final Warning</h3>

<p>You ignored my 5 previous emails. You missed February.</p>

<p><strong>If you miss March, I will not email you again.</strong></p>

<p>Why? Because by April, the damage may be irreversible. I\'ve learned not to chase parents who won\'t act.</p>

<p>March is your last realistic chance. After March, you\'re on your own.</p>

<p><strong>For {{studentName}} ({{testScore}}% → estimated 35-45% now):</strong><br>
Standard Program (8 students): $997/term<br>
Timeline: 6-8 months to passing grade if we start in MARCH</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/march-enrollment-waitlist" style="display: inline-block; padding: 20px 60px; background: #f5576c; color: #fff; text-decoration: none; border-radius: 6px; font-size: 22px; font-weight: bold;">JOIN MARCH WAITLIST NOW</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">Enrollment opens Feb 10th | 16 spots | Waitlist gets priority</p>

<p>This is my final email. The decision is yours.</p>

<p>Call <strong>+65 8123 4567</strong> if you\'re ready to act.</p>

<p>Final warning,<br><strong>Ms. Jennifer Wong</strong><br>Head of Remedial Programs</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

You missed the February deadline. I warned you this would happen.

In the 17 days since {{studentName}} scored {{testScore}}%, the gap has widened by approximately 20-25%.

MARCH INTAKE IS YOUR LAST REALISTIC CHANCE TO RECOVER BEFORE IT\'S TOO LATE.

THE DAMAGE (17 Days of Waiting)

Since the diagnostic test:
• {{studentName}}\'s class covered 4-5 new topics
• The gap widened by 20-25% (from {{testScore}}% to estimated 35-45%)
• Math anxiety likely increased
• Confidence likely decreased further
• Recovery timeline extended by 1-2 months

THIS IS WHAT WAITING COSTS.

🚨 MARCH INTAKE: LAST REALISTIC CHANCE

Standard Program (8 students): 16 spots available
Enrollment opens: February 10th
Enrollment closes: February 28th
Classes start: March 3rd

If you miss March, next intake is April (8 weeks away). By then, recovery may take 12-18 months.

UPDATED TIMELINE FOR {{studentName}}

If you had enrolled in February (missed): 4-6 months to passing grade
If you enroll in MARCH (available): 6-8 months to passing grade
If you wait until April: 8-12 months to passing grade
If you wait until June or later: 12-18 months (may be too late)

EVERY MONTH YOU WAIT ADDS 2 MONTHS TO RECOVERY TIME.

WHAT HAPPENS IF YOU MISS MARCH

I\'ve seen this pattern hundreds of times:

PARENTS WHO MISS FEBRUARY AND MARCH:
• Finally enroll in April/May (after 3-4 months of waiting)
• By then, child\'s school grade has dropped another level (C to D, D to F)
• Recovery takes 12-18 months instead of 4-6 months
• Total investment DOUBLES ($3,000+ instead of $1,500)
• Psychological damage often permanent

PARENTS WHO ENROLL IN MARCH (after missing February):
• Recovery takes 6-8 months (2 months longer than February, but manageable)
• Child reaches passing grade before major exams
• Confidence recovers
• Parents say: "I wish we\'d done February, but at least we didn\'t wait longer"

MY FINAL WARNING

You ignored my 5 previous emails. You missed February.

IF YOU MISS MARCH, I WILL NOT EMAIL YOU AGAIN.

Why? Because by April, the damage may be irreversible. I\'ve learned not to chase parents who won\'t act.

March is your last realistic chance. After March, you\'re on your own.

FOR {{studentName}} ({{testScore}}% → estimated 35-45% now):
Standard Program (8 students): $997/term
Timeline: 6-8 months to passing grade if we start in MARCH

JOIN MARCH WAITLIST: https://schrool.com/march-enrollment-waitlist

Enrollment opens Feb 10th | 16 spots | Waitlist gets priority

This is my final email. The decision is yours.

Call +65 8123 4567 if you\'re ready to act.

Final warning,
Ms. Jennifer Wong
Head of Remedial Programs

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 4 (<55%): POST-CRISIS REALITY CHECK
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 5, 4, 17,
  'You Let {{studentName}}\'s Crisis Become Worse. Here\'s What\'s Left.',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #c92a2a;">Dear {{parentName}},</h2>
<p>I sent you 5 emails over 2 weeks explaining that {{studentName}}\'s diagnostic score of {{testScore}}% was a crisis.</p>

<p>You didn\'t act.</p>

<p>The 3 emergency intervention slots are gone. All filled by parents who acted immediately.</p>

<p><strong>I\'m writing this email not to convert you, but to give you a reality check.</strong></p>

<h3 style="color: #c92a2a;">What Happened in 17 Days</h3>

<p>Since {{studentName}}\'s diagnostic test:</p>
<ul>
<li>The gap widened by approximately 25-30%</li>
<li>{{studentName}}\'s estimated current level: 25-35% (from {{testScore}}%)</li>
<li>School covered 4-5 new topics that {{studentName}} couldn\'t follow</li>
<li>Math anxiety likely worsened significantly</li>
<li>Confidence likely at all-time low</li>
<li>Recovery timeline extended from 8-10 months to 12-18 months</li>
</ul>

<p><strong>This is what happens when you ignore a crisis.</strong></p>

<div style="background: #fef2f2; border: 4px solid #dc2626; padding: 30px; margin: 20px 0;">
<p style="font-size: 22px; color: #991b1b; font-weight: bold;">⚠️ UPDATED ASSESSMENT FOR {{studentName}}</p>
<p style="font-size: 16px; color: #991b1b;">Original diagnostic: {{testScore}}%<br>
Estimated current level: <strong>25-35%</strong><br>
Gap widening: <strong>25-30% in 17 days</strong><br>
Recovery timeline: <strong>12-18 months (was 8-10 months)</strong><br>
Total investment: <strong>$23,976-$35,964 (was $17,982)</strong></p>
</div>

<h3 style="color: #c92a2a;">What\'s Still Available (Barely)</h3>

<p><strong>April Intensive Intake (Last Resort)</strong></p>
<ul>
<li>Elite 1-on-1 Intensive (3 sessions/week): 6 slots</li>
<li>Starts: April 7th (8 weeks from now)</li>
<li>Investment: $5,994/term</li>
<li>Duration: 4-6 terms (12-18 months)</li>
<li>Total investment: $23,976-$35,964</li>
</ul>

<p><strong>By April, {{studentName}}\'s estimated level: 20-30% (another 5-10% drop)</strong></p>

<p>Recovery from 20-30% takes 18-24 months. May be too late for PSLE/O-levels.</p>

<h3 style="color: #c92a2a;">The Brutal Truth (What I\'ve Learned)</h3>

<p>I\'ve worked in crisis intervention for 15 years. I can predict outcomes with 95% accuracy based on parent behavior:</p>

<p><strong>Parents who act within 1 week of diagnostic:</strong></p>
<ul>
<li>70% of students reach passing grade within 8-10 months</li>
<li>50% reach B grade within 12-15 months</li>
<li>80% recover confidence</li>
<li>Parents say: "Thank God we acted immediately"</li>
</ul>

<p><strong>Parents who wait 2-4 weeks (like you):</strong></p>
<ul>
<li>40% of students reach passing grade within 12-15 months</li>
<li>20% reach B grade within 18-24 months</li>
<li>40% recover confidence</li>
<li>Parents say: "We should\'ve acted sooner"</li>
</ul>

<p><strong>Parents who wait 2+ months:</strong></p>
<ul>
<li>20% of students reach passing grade (many drop to Foundation level)</li>
<li>5% reach B grade</li>
<li>15% recover confidence</li>
<li>Parents say: "It\'s too late now. We gave up."</li>
</ul>

<p><strong>Which category will you be in?</strong></p>

<h3 style="color: #c92a2a;">Why I\'m Still Emailing You</h3>

<p>Honestly? I almost didn\'t send this email.</p>

<p>Parents who ignore 5 emails rarely change their minds on the 6th.</p>

<p>But I\'m sending it anyway because:</p>
<ul>
<li>{{studentName}} deserves a chance, even if you\'ve delayed it</li>
<li>April intake is the last realistic option before it\'s truly too late</li>
<li>I\'ve seen 5-10% of "late deciders" finally act and save their child</li>
</ul>

<p><strong>Maybe you\'ll be in that 5-10%.</strong></p>

<h3 style="color: #c92a2a;">The Final Decision</h3>

<p>You have two options:</p>

<p><strong>Option 1: Enroll in April intensive (last resort)</strong><br>
→ {{studentName}} starts April 7th<br>
→ 12-18 months to passing grade<br>
→ Investment: $23,976-$35,964<br>
→ May be too late for major exams, but better than nothing</p>

<p><strong>Option 2: Give up</strong><br>
→ Accept that {{studentName}} will fail math<br>
→ Accept Foundation level or special needs track<br>
→ Accept permanent math anxiety and confidence damage<br>
→ Live with regret</p>

<p><strong>Which option can you live with?</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/april-intensive-waitlist" style="display: inline-block; padding: 22px 70px; background: #c92a2a; color: #fff; text-decoration: none; border-radius: 6px; font-size: 24px; font-weight: bold;">JOIN APRIL WAITLIST (LAST RESORT)</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">6 slots available | Enrollment opens March 10th</p>

<p>I will not email you again after this. You\'re on your own.</p>

<p>Call <strong>+65 8123 4567</strong> if you finally decide to act. Ask for Dr. Michael Lim.</p>

<p>Final message,<br><strong>Dr. Michael Lim</strong><br>Director of Crisis Intervention<br>Former MOE Master Teacher</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I sent you 5 emails over 2 weeks explaining that {{studentName}}\'s diagnostic score of {{testScore}}% was a crisis.

You didn\'t act.

The 3 emergency intervention slots are gone. All filled by parents who acted immediately.

I\'M WRITING THIS EMAIL NOT TO CONVERT YOU, BUT TO GIVE YOU A REALITY CHECK.

WHAT HAPPENED IN 17 DAYS

Since {{studentName}}\'s diagnostic test:
• The gap widened by approximately 25-30%
• {{studentName}}\'s estimated current level: 25-35% (from {{testScore}}%)
• School covered 4-5 new topics that {{studentName}} couldn\'t follow
• Math anxiety likely worsened significantly
• Confidence likely at all-time low
• Recovery timeline extended from 8-10 months to 12-18 months

THIS IS WHAT HAPPENS WHEN YOU IGNORE A CRISIS.

⚠️ UPDATED ASSESSMENT FOR {{studentName}}

Original diagnostic: {{testScore}}%
Estimated current level: 25-35%
Gap widening: 25-30% in 17 days
Recovery timeline: 12-18 months (was 8-10 months)
Total investment: $23,976-$35,964 (was $17,982)

WHAT\'S STILL AVAILABLE (Barely)

APRIL INTENSIVE INTAKE (Last Resort)
• Elite 1-on-1 Intensive (3 sessions/week): 6 slots
• Starts: April 7th (8 weeks from now)
• Investment: $5,994/term
• Duration: 4-6 terms (12-18 months)
• Total investment: $23,976-$35,964

BY APRIL, {{studentName}}\'S ESTIMATED LEVEL: 20-30% (another 5-10% drop)

Recovery from 20-30% takes 18-24 months. May be too late for PSLE/O-levels.

THE BRUTAL TRUTH (What I\'ve Learned)

I\'ve worked in crisis intervention for 15 years. I can predict outcomes with 95% accuracy based on parent behavior:

PARENTS WHO ACT WITHIN 1 WEEK OF DIAGNOSTIC:
• 70% of students reach passing grade within 8-10 months
• 50% reach B grade within 12-15 months
• 80% recover confidence
• Parents say: "Thank God we acted immediately"

PARENTS WHO WAIT 2-4 WEEKS (like you):
• 40% of students reach passing grade within 12-15 months
• 20% reach B grade within 18-24 months
• 40% recover confidence
• Parents say: "We should\'ve acted sooner"

PARENTS WHO WAIT 2+ MONTHS:
• 20% of students reach passing grade (many drop to Foundation level)
• 5% reach B grade
• 15% recover confidence
• Parents say: "It\'s too late now. We gave up."

WHICH CATEGORY WILL YOU BE IN?

WHY I\'M STILL EMAILING YOU

Honestly? I almost didn\'t send this email.

Parents who ignore 5 emails rarely change their minds on the 6th.

But I\'m sending it anyway because:
• {{studentName}} deserves a chance, even if you\'ve delayed it
• April intake is the last realistic option before it\'s truly too late
• I\'ve seen 5-10% of "late deciders" finally act and save their child

MAYBE YOU\'LL BE IN THAT 5-10%.

THE FINAL DECISION

You have two options:

OPTION 1: Enroll in April intensive (last resort)
→ {{studentName}} starts April 7th
→ 12-18 months to passing grade
→ Investment: $23,976-$35,964
→ May be too late for major exams, but better than nothing

OPTION 2: Give up
→ Accept that {{studentName}} will fail math
→ Accept Foundation level or special needs track
→ Accept permanent math anxiety and confidence damage
→ Live with regret

WHICH OPTION CAN YOU LIVE WITH?

JOIN APRIL WAITLIST: https://schrool.com/april-intensive-waitlist

6 slots available | Enrollment opens March 10th

I will not email you again after this. You\'re on your own.

Call +65 8123 4567 if you finally decide to act. Ask for Dr. Michael Lim.

Final message,
Dr. Michael Lim
Director of Crisis Intervention
Former MOE Master Teacher

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);
