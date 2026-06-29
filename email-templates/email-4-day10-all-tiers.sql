-- Email 4 (Day 10) - Urgency Escalation & Enrollment Deadlines
-- All 4 Tiers: Limited spots, February intake closing, FOMO triggers

-- ============================================================================
-- TIER 1 (85%+): OLYMPIAD SPOTS FILLING FAST
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 3, 1, 10,
  '{{studentName}}\'s Olympiad Spot: Only 2 Elite Groups Left for February',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #667eea;">Dear {{parentName}},</h2>
<p>Quick update: It\'s been 10 days since {{studentName}} scored {{testScore}}% on our diagnostic test.</p>

<p>I need to be direct: <strong>We have only 2 Elite Small Groups (4 students each) available for February intake.</strong></p>

<h3 style="color: #667eea;">Why This Matters for {{studentName}}</h3>
<p>Students scoring 85%+ who join Elite in February typically:</p>
<ul>
<li><strong>Qualify for SMO by June:</strong> 6 months of intensive training</li>
<li><strong>Compete in RIPMWC by August:</strong> Raffles Institution competition</li>
<li><strong>Target NMOS by October:</strong> National Mathematical Olympiad</li>
</ul>

<p>Students who wait until March/April miss the February-June qualification window. They have to wait until next year.</p>

<h3 style="color: #667eea;">Current Enrollment Status (As of Today)</h3>
<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #f8f9ff;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Program</th>
<th style="padding: 10px; border: 1px solid #ddd;">Total Spots</th>
<th style="padding: 10px; border: 1px solid #ddd;">Filled</th>
<th style="padding: 10px; border: 1px solid #ddd;">Remaining</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Elite Small Group (4 students)</td>
<td style="padding: 10px; border: 1px solid #ddd;">16 (4 groups)</td>
<td style="padding: 10px; border: 1px solid #ddd;">8</td>
<td style="padding: 10px; border: 1px solid #ddd;"><strong style="color: #dc2626;">8 (2 groups)</strong></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">Elite 1-on-1</td>
<td style="padding: 10px; border: 1px solid #ddd;">12 slots</td>
<td style="padding: 10px; border: 1px solid #ddd;">9</td>
<td style="padding: 10px; border: 1px solid #ddd;"><strong style="color: #dc2626;">3 slots</strong></td>
</tr>
</table>

<p><strong>Deadline: February 1st (4 days from now)</strong></p>

<div style="background: #fef2f2; border: 2px solid #dc2626; padding: 20px; margin: 20px 0;">
<p style="color: #991b1b; font-weight: bold;">⚠️ What Happens If You Wait</p>
<p style="color: #991b1b;">March intake: Smaller groups (only 2 groups of 4), later start means missing June olympiad season<br>
April intake: No olympiad prep groups (too late for 2026 season), only 1-on-1 available</p>
</div>

<p><strong>For {{studentName}} specifically:</strong></p>
<p>Diagnostic score of {{testScore}}% suggests strong olympiad potential. February start gives them 6 months to prepare for SMO qualification. March start cuts that to 4 months—significantly harder.</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 18px 50px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-size: 20px; font-weight: bold;">SECURE {{studentName}}\'S SPOT NOW</a>
</p>

<p style="text-align: center; font-size: 14px; color: #666;">Investment: Elite Small Group $5,584/term | Elite 1-on-1 $5,994/term</p>

<p>Questions? Call <strong>+65 8123 4567</strong> (mention "February Elite urgency")</p>

<p>Best regards,<br><strong>Dr. Sarah Chen</strong><br>Program Director, SCHROOL Elite</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

Quick update: It\'s been 10 days since {{studentName}} scored {{testScore}}% on our diagnostic test.

I need to be direct: WE HAVE ONLY 2 ELITE SMALL GROUPS (4 students each) AVAILABLE FOR FEBRUARY INTAKE.

WHY THIS MATTERS FOR {{studentName}}

Students scoring 85%+ who join Elite in February typically:
• Qualify for SMO by June: 6 months of intensive training
• Compete in RIPMWC by August: Raffles Institution competition
• Target NMOS by October: National Mathematical Olympiad

Students who wait until March/April miss the February-June qualification window. They have to wait until next year.

CURRENT ENROLLMENT STATUS (As of Today)

Elite Small Group (4 students):
- Total spots: 16 (4 groups)
- Filled: 8
- REMAINING: 8 (2 groups)

Elite 1-on-1:
- Total slots: 12
- Filled: 9
- REMAINING: 3 slots

DEADLINE: February 1st (4 days from now)

⚠️ WHAT HAPPENS IF YOU WAIT
March intake: Smaller groups (only 2 groups of 4), later start means missing June olympiad season
April intake: No olympiad prep groups (too late for 2026 season), only 1-on-1 available

FOR {{studentName}} SPECIFICALLY:
Diagnostic score of {{testScore}}% suggests strong olympiad potential. February start gives them 6 months to prepare for SMO qualification. March start cuts that to 4 months—significantly harder.

SECURE SPOT NOW: https://schrool.com/elite-enrollment

Investment: Elite Small Group $5,584/term | Elite 1-on-1 $5,994/term

Questions? Call +65 8123 4567 (mention "February Elite urgency")

Best regards,
Dr. Sarah Chen
Program Director, SCHROOL Elite

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 2 (70-84%): FEBRUARY INTAKE CLOSING
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 3, 2, 10,
  'February Intake Update: {{studentName}}\'s Program Options (Closing Soon)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #4facfe;">Dear {{parentName}},</h2>
<p>It\'s been 10 days since {{studentName}}\'s diagnostic test ({{testScore}}%). I wanted to give you an enrollment update.</p>

<h3 style="color: #4facfe;">February Intake Status (Updated Today)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #f0f9ff;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Program</th>
<th style="padding: 10px; border: 1px solid #ddd;">Spots Available</th>
<th style="padding: 10px; border: 1px solid #ddd;">Status</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Standard (8 students)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">12 spots</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #16a34a;">✓ Available</span></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Elite Small Group (4 students)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">8 spots (2 groups)</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #dc2626;">⚠️ Filling Fast</span></td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>Elite 1-on-1</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">3 slots</td>
<td style="padding: 10px; border: 1px solid #ddd;"><span style="color: #dc2626;">⚠️ Almost Full</span></td>
</tr>
</table>

<p><strong>Enrollment deadline: February 1st (4 days from now)</strong></p>

<h3 style="color: #4facfe;">Which Program for {{studentName}}? (Quick Decision Guide)</h3>

<div style="background: #f0f9ff; padding: 20px; border-left: 4px solid #4facfe; margin: 20px 0;">
<p><strong>Choose Standard ($997/term) if:</strong></p>
<ul>
<li>Goal is solid A grades in school exams</li>
<li>{{studentName}} works well in small groups</li>
<li>Budget is a consideration</li>
<li>You want comprehensive foundation building</li>
</ul>
</div>

<div style="background: #f8f9ff; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0;">
<p><strong>Choose Elite ($5,584/term) if:</strong></p>
<ul>
<li>Goal is excellence + competition preparation</li>
<li>{{studentName}} needs more personalized attention</li>
<li>You want accelerated learning pace</li>
<li>Targeting GEP or olympiad qualifications</li>
</ul>
</div>

<h3 style="color: #4facfe;">What Other Parents Are Saying (This Week)</h3>

<p style="font-style: italic; color: #555;">"We enrolled our daughter (diagnostic: 78%) in Standard program last week. The first session was amazing—she finally understood fractions! Wish we\'d started sooner." - Mrs. Tan, Ang Mo Kio</p>

<p style="font-style: italic; color: #555;">"My son (diagnostic: 74%) joined Elite Small Group. The 4-student setup is perfect—he gets individual attention but also learns from peers. Worth every dollar." - Mr. Lim, Bishan</p>

<div style="background: #fffbeb; border: 2px solid #f59e0b; padding: 20px; margin: 20px 0;">
<p style="color: #92400e; font-weight: bold;">⏰ Time-Sensitive Decision</p>
<p style="color: #92400e;">February intake starts Feb 3rd. Enrollment closes Feb 1st (4 days). March intake is smaller and starts 4 weeks later—that\'s 4 weeks of learning {{studentName}} will miss.</p>
</div>

<p><strong>For {{studentName}} ({{testScore}}%):</strong> Both programs work. Standard is comprehensive and affordable. Elite is intensive and accelerated. Not sure? Call us—we\'ll recommend based on your goals.</p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 16px 35px; background: #4facfe; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 10px 10px 0;">Enroll in Standard ($997)</a>
<a href="https://schrool.com/elite-enrollment" style="display: inline-block; padding: 16px 35px; background: #667eea; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 0 0 10px 10px;">Enroll in Elite ($5,584)</a>
</p>

<p>Questions? Call <strong>+65 8123 4567</strong> or reply to this email.</p>

<p>Best regards,<br><strong>Mr. David Tan</strong><br>Senior Education Consultant</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

It\'s been 10 days since {{studentName}}\'s diagnostic test ({{testScore}}%). I wanted to give you an enrollment update.

FEBRUARY INTAKE STATUS (Updated Today)

Standard (8 students): 12 spots - ✓ Available
Elite Small Group (4 students): 8 spots (2 groups) - ⚠️ Filling Fast
Elite 1-on-1: 3 slots - ⚠️ Almost Full

ENROLLMENT DEADLINE: February 1st (4 days from now)

WHICH PROGRAM FOR {{studentName}}? (Quick Decision Guide)

CHOOSE STANDARD ($997/term) IF:
• Goal is solid A grades in school exams
• {{studentName}} works well in small groups
• Budget is a consideration
• You want comprehensive foundation building

CHOOSE ELITE ($5,584/term) IF:
• Goal is excellence + competition preparation
• {{studentName}} needs more personalized attention
• You want accelerated learning pace
• Targeting GEP or olympiad qualifications

WHAT OTHER PARENTS ARE SAYING (This Week)

"We enrolled our daughter (diagnostic: 78%) in Standard program last week. The first session was amazing—she finally understood fractions! Wish we\'d started sooner." - Mrs. Tan, Ang Mo Kio

"My son (diagnostic: 74%) joined Elite Small Group. The 4-student setup is perfect—he gets individual attention but also learns from peers. Worth every dollar." - Mr. Lim, Bishan

⏰ TIME-SENSITIVE DECISION
February intake starts Feb 3rd. Enrollment closes Feb 1st (4 days). March intake is smaller and starts 4 weeks later—that\'s 4 weeks of learning {{studentName}} will miss.

FOR {{studentName}} ({{testScore}}%): Both programs work. Standard is comprehensive and affordable. Elite is intensive and accelerated. Not sure? Call us—we\'ll recommend based on your goals.

ENROLL NOW:
Standard: https://schrool.com/standard-enrollment ($997/term)
Elite: https://schrool.com/elite-enrollment ($5,584/term)

Questions? Call +65 8123 4567 or reply to this email.

Best regards,
Mr. David Tan
Senior Education Consultant

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 3 (55-69%): URGENT ENROLLMENT DEADLINE
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 3, 3, 10,
  'URGENT: {{studentName}}\'s Gap Is Widening Every Day (February Deadline: 4 Days)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #f5576c;">Dear {{parentName}},</h2>
<p>I need to be blunt: It\'s been 10 days since {{studentName}} scored {{testScore}}%, and we haven\'t heard from you.</p>

<p>In those 10 days, {{studentName}}\'s classmates have moved forward. The gap is widening.</p>

<h3 style="color: #f5576c;">The Math of Waiting (Cold, Hard Numbers)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #fff5f7;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">If you enroll...</th>
<th style="padding: 10px; border: 1px solid #ddd;">Time to passing grade</th>
<th style="padding: 10px; border: 1px solid #ddd;">Sessions needed</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>This week (Feb 1st)</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">4-6 months</td>
<td style="padding: 10px; border: 1px solid #ddd;">16-24 sessions</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">March (4 weeks later)</td>
<td style="padding: 10px; border: 1px solid #ddd;">6-8 months</td>
<td style="padding: 10px; border: 1px solid #ddd;">24-32 sessions</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">April (8 weeks later)</td>
<td style="padding: 10px; border: 1px solid #ddd;">8-12 months</td>
<td style="padding: 10px; border: 1px solid #ddd;">32-48 sessions</td>
</tr>
</table>

<p><strong>Why?</strong> Because gaps compound. Every week without intervention, {{studentName}} falls further behind. Catching up takes exponentially longer.</p>

<div style="background: #fef2f2; border: 3px solid #dc2626; padding: 25px; margin: 20px 0;">
<p style="font-size: 18px; color: #991b1b; font-weight: bold;">🚨 FEBRUARY DEADLINE: 4 DAYS</p>
<p style="color: #991b1b;">Standard program (8 students): 12 spots remaining<br>
Classes start Feb 3rd<br>
Enrollment closes Feb 1st</p>
<p style="color: #991b1b; font-weight: bold;">If you miss this deadline, next intake is March 3rd—4 more weeks of falling behind.</p>
</div>

<h3 style="color: #f5576c;">What Happens in February Intake (First 4 Weeks)</h3>
<ul>
<li><strong>Week 1:</strong> Diagnostic deep-dive, identify ALL gaps, create personalized plan</li>
<li><strong>Week 2:</strong> Start foundation rebuild in weakest areas{{#if weakTopics}} ({{weakTopics}}){{/if}}</li>
<li><strong>Week 3:</strong> Intensive practice, confidence building, first small wins</li>
<li><strong>Week 4:</strong> Assessment, adjust plan, parents see first progress report</li>
</ul>

<p><strong>By end of February:</strong> {{studentName}} will have closed 20-30% of the gap. Classmates who wait until March will be starting from zero.</p>

<h3 style="color: #f5576c;">Real Parent Question (From This Week)</h3>
<p style="font-style: italic; color: #555;">"My daughter scored 61% on your diagnostic. I wanted to wait until after CNY to decide. But then I calculated: if I wait 2 months, she\'ll need 4 extra months to catch up. That\'s 2 months of waiting costing 4 months of time. We enrolled immediately." - Mrs. Wong, Tampines</p>

<p><strong>Investment: $997/term (Standard program, 8 students)</strong><br>
<strong>Timeline: 4-6 months to passing grade if we start NOW</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/standard-enrollment" style="display: inline-block; padding: 20px 60px; background: #f5576c; color: #fff; text-decoration: none; border-radius: 6px; font-size: 22px; font-weight: bold;">ENROLL {{studentName}} NOW</a>
</p>

<p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">DEADLINE: February 1st (4 days) | 12 spots remaining</p>

<p>This is urgent. Call <strong>+65 8123 4567</strong> NOW.</p>

<p>Urgently,<br><strong>Ms. Jennifer Wong</strong><br>Head of Remedial Programs</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I need to be blunt: It\'s been 10 days since {{studentName}} scored {{testScore}}%, and we haven\'t heard from you.

In those 10 days, {{studentName}}\'s classmates have moved forward. The gap is widening.

THE MATH OF WAITING (Cold, Hard Numbers)

If you enroll THIS WEEK (Feb 1st):
- Time to passing grade: 4-6 months
- Sessions needed: 16-24 sessions

If you enroll in MARCH (4 weeks later):
- Time to passing grade: 6-8 months
- Sessions needed: 24-32 sessions

If you enroll in APRIL (8 weeks later):
- Time to passing grade: 8-12 months
- Sessions needed: 32-48 sessions

WHY? Because gaps compound. Every week without intervention, {{studentName}} falls further behind. Catching up takes exponentially longer.

🚨 FEBRUARY DEADLINE: 4 DAYS

Standard program (8 students): 12 spots remaining
Classes start Feb 3rd
Enrollment closes Feb 1st

If you miss this deadline, next intake is March 3rd—4 more weeks of falling behind.

WHAT HAPPENS IN FEBRUARY INTAKE (First 4 Weeks)

Week 1: Diagnostic deep-dive, identify ALL gaps, create personalized plan
Week 2: Start foundation rebuild in weakest areas{{#if weakTopics}} ({{weakTopics}}){{/if}}
Week 3: Intensive practice, confidence building, first small wins
Week 4: Assessment, adjust plan, parents see first progress report

BY END OF FEBRUARY: {{studentName}} will have closed 20-30% of the gap. Classmates who wait until March will be starting from zero.

REAL PARENT QUESTION (From This Week)

"My daughter scored 61% on your diagnostic. I wanted to wait until after CNY to decide. But then I calculated: if I wait 2 months, she\'ll need 4 extra months to catch up. That\'s 2 months of waiting costing 4 months of time. We enrolled immediately." - Mrs. Wong, Tampines

INVESTMENT: $997/term (Standard program, 8 students)
TIMELINE: 4-6 months to passing grade if we start NOW

ENROLL NOW: https://schrool.com/standard-enrollment

DEADLINE: February 1st (4 days) | 12 spots remaining

This is urgent. Call +65 8123 4567 NOW.

Urgently,
Ms. Jennifer Wong
Head of Remedial Programs

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);

-- ============================================================================
-- TIER 4 (<55%): EMERGENCY INTERVENTION DEADLINE
-- ============================================================================

INSERT INTO emailSequences (campaignId, sequenceOrder, performanceTier, delayDays, subject, bodyHtml, bodyText, enabled) VALUES (
  1, 3, 4, 10,
  'FINAL WARNING: {{studentName}}\'s Academic Crisis (Emergency Slots: 3 Left)',
  '<!DOCTYPE html><html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
<h2 style="color: #c92a2a;">Dear {{parentName}},</h2>
<p>I\'m writing this email with genuine concern: It\'s been 10 days since {{studentName}} scored {{testScore}}%, and I haven\'t heard from you.</p>

<p><strong>This is not a sales email. This is an intervention.</strong></p>

<h3 style="color: #c92a2a;">What\'s Happening Right Now (The Reality)</h3>

<p>In the 10 days since the diagnostic test:</p>
<ul>
<li>{{studentName}}\'s class has covered 2-3 new topics</li>
<li>The gap between {{studentName}} and classmates has widened by approximately 10-15%</li>
<li>Math anxiety (if present) has likely increased</li>
<li>Confidence has likely decreased further</li>
</ul>

<p><strong>Every day without intervention makes recovery harder and longer.</strong></p>

<div style="background: #fef2f2; border: 4px solid #dc2626; padding: 30px; margin: 20px 0;">
<p style="font-size: 20px; color: #991b1b; font-weight: bold;">🚨 EMERGENCY INTERVENTION DEADLINE</p>
<p style="font-size: 16px; color: #991b1b;">Elite 1-on-1 Intensive (3 sessions/week): <strong>3 emergency slots remaining</strong><br>
Deadline: <strong>February 1st (4 days)</strong><br>
Start date: <strong>February 3rd</strong></p>
<p style="font-size: 16px; color: #991b1b; font-weight: bold;">If these 3 slots fill, next availability is April (8 weeks away).</p>
</div>

<h3 style="color: #c92a2a;">The Cost of Waiting (Brutal Honesty)</h3>

<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
<tr style="background: #fff5f5;">
<th style="padding: 10px; border: 1px solid #ddd; text-align: left;">If you start...</th>
<th style="padding: 10px; border: 1px solid #ddd;">Recovery timeline</th>
<th style="padding: 10px; border: 1px solid #ddd;">Total investment</th>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;"><strong>February 3rd</strong></td>
<td style="padding: 10px; border: 1px solid #ddd;">8-10 months to passing</td>
<td style="padding: 10px; border: 1px solid #ddd;">$17,982 (3 terms)</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">April (8 weeks later)</td>
<td style="padding: 10px; border: 1px solid #ddd;">12-15 months to passing</td>
<td style="padding: 10px; border: 1px solid #ddd;">$23,976 (4 terms)</td>
</tr>
<tr>
<td style="padding: 10px; border: 1px solid #ddd;">June (16 weeks later)</td>
<td style="padding: 10px; border: 1px solid #ddd;">15-18 months to passing</td>
<td style="padding: 10px; border: 1px solid #ddd;">$29,970 (5 terms)</td>
</tr>
</table>

<p><strong>Waiting doesn\'t save money. It costs MORE money and MORE time.</strong></p>

<h3 style="color: #c92a2a;">What February Intensive Looks Like (First Month)</h3>

<p><strong>Week 1:</strong> Emergency diagnostic (every topic from P1 to current), psychological assessment, crisis intervention plan</p>

<p><strong>Weeks 2-4:</strong> Foundation rebuild (3 sessions/week, 2 hours each):</p>
<ul>
<li>Monday: Core concepts + guided practice</li>
<li>Wednesday: Application + problem-solving</li>
<li>Friday: Review + confidence building</li>
<li>Daily homework: 30-45 minutes (carefully scaffolded)</li>
<li>Weekly parent updates: Progress, challenges, next steps</li>
</ul>

<p><strong>By end of February:</strong> {{studentName}} will have rebuilt foundational understanding in 2-3 critical areas. Confidence will start returning. Parents will see first signs of hope.</p>

<h3 style="color: #c92a2a;">A Message from Dr. Michael Lim (Crisis Intervention Director)</h3>

<p style="font-style: italic; color: #555; background: #f9fafb; padding: 20px; border-left: 4px solid #c92a2a;">"I\'ve worked with 50+ students scoring below 55%. The ones who started immediately recovered in 8-12 months. The ones who waited 3-6 months? Some never fully recovered. Some had to drop to Foundation level. Some developed permanent math anxiety. Please don\'t let {{studentName}} become a cautionary tale. We can help—but only if you act NOW." - Dr. Michael Lim, Former MOE Master Teacher</p>

<p><strong>Investment: Elite 1-on-1 Intensive (3 sessions/week): $5,994/term</strong><br>
<strong>Duration: 2-3 terms minimum (6-9 months)</strong><br>
<strong>Expected outcome: Passing grade (50%+) within 8-10 months</strong></p>

<p style="text-align: center; margin: 30px 0;">
<a href="https://schrool.com/elite-enrollment?intensive=true" style="display: inline-block; padding: 22px 70px; background: #c92a2a; color: #fff; text-decoration: none; border-radius: 6px; font-size: 24px; font-weight: bold;">ENROLL {{studentName}} IMMEDIATELY</a>
</p>

<p style="text-align: center; font-size: 18px; color: #dc2626; font-weight: bold;">EMERGENCY SLOTS: 3 remaining | DEADLINE: February 1st (4 days)</p>

<p><strong>This is the last email before we release these emergency slots to the waitlist.</strong></p>

<p>Call <strong>+65 8123 4567</strong> NOW. Ask for Dr. Michael Lim. Mention "{{studentName}} emergency intervention."</p>

<p>With urgency and concern,<br><strong>Dr. Michael Lim</strong><br>Director of Crisis Intervention<br>Former MOE Master Teacher</p>

<hr style="border: 1px solid #eee; margin: 30px 0;">
<p style="font-size: 12px; color: #999; text-align: center;">SCHROOL | 123 Education Hub, Singapore | <a href="{{unsubscribeLink}}">Unsubscribe</a></p>
</body></html>',
  'Dear {{parentName}},

I\'m writing this email with genuine concern: It\'s been 10 days since {{studentName}} scored {{testScore}}%, and I haven\'t heard from you.

THIS IS NOT A SALES EMAIL. THIS IS AN INTERVENTION.

WHAT\'S HAPPENING RIGHT NOW (The Reality)

In the 10 days since the diagnostic test:
• {{studentName}}\'s class has covered 2-3 new topics
• The gap between {{studentName}} and classmates has widened by approximately 10-15%
• Math anxiety (if present) has likely increased
• Confidence has likely decreased further

EVERY DAY WITHOUT INTERVENTION MAKES RECOVERY HARDER AND LONGER.

🚨 EMERGENCY INTERVENTION DEADLINE

Elite 1-on-1 Intensive (3 sessions/week): 3 EMERGENCY SLOTS REMAINING
Deadline: February 1st (4 days)
Start date: February 3rd

If these 3 slots fill, next availability is April (8 weeks away).

THE COST OF WAITING (Brutal Honesty)

If you start FEBRUARY 3rd:
- Recovery timeline: 8-10 months to passing
- Total investment: $17,982 (3 terms)

If you start APRIL (8 weeks later):
- Recovery timeline: 12-15 months to passing
- Total investment: $23,976 (4 terms)

If you start JUNE (16 weeks later):
- Recovery timeline: 15-18 months to passing
- Total investment: $29,970 (5 terms)

WAITING DOESN\'T SAVE MONEY. IT COSTS MORE MONEY AND MORE TIME.

WHAT FEBRUARY INTENSIVE LOOKS LIKE (First Month)

Week 1: Emergency diagnostic (every topic from P1 to current), psychological assessment, crisis intervention plan

Weeks 2-4: Foundation rebuild (3 sessions/week, 2 hours each):
• Monday: Core concepts + guided practice
• Wednesday: Application + problem-solving
• Friday: Review + confidence building
• Daily homework: 30-45 minutes (carefully scaffolded)
• Weekly parent updates: Progress, challenges, next steps

BY END OF FEBRUARY: {{studentName}} will have rebuilt foundational understanding in 2-3 critical areas. Confidence will start returning. Parents will see first signs of hope.

A MESSAGE FROM DR. MICHAEL LIM (Crisis Intervention Director)

"I\'ve worked with 50+ students scoring below 55%. The ones who started immediately recovered in 8-12 months. The ones who waited 3-6 months? Some never fully recovered. Some had to drop to Foundation level. Some developed permanent math anxiety. Please don\'t let {{studentName}} become a cautionary tale. We can help—but only if you act NOW." - Dr. Michael Lim, Former MOE Master Teacher

INVESTMENT: Elite 1-on-1 Intensive (3 sessions/week): $5,994/term
DURATION: 2-3 terms minimum (6-9 months)
EXPECTED OUTCOME: Passing grade (50%+) within 8-10 months

ENROLL NOW: https://schrool.com/elite-enrollment?intensive=true

EMERGENCY SLOTS: 3 remaining | DEADLINE: February 1st (4 days)

This is the last email before we release these emergency slots to the waitlist.

Call +65 8123 4567 NOW. Ask for Dr. Michael Lim. Mention "{{studentName}} emergency intervention."

With urgency and concern,
Dr. Michael Lim
Director of Crisis Intervention
Former MOE Master Teacher

---
SCHROOL | 123 Education Hub, Singapore | Unsubscribe: {{unsubscribeLink}}',
  1
);
